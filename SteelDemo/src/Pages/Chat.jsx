// src/pages/Chat.jsx
import React, { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';
import './Chat.css';
import { Helmet } from 'react-helmet-async';


const Chat = () => {
  const authToken = localStorage.getItem('authToken');
  const user = JSON.parse(localStorage.getItem('user'));
  const userId = user?.id || 'guest_user';
  const adminId = 'admin';

  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([]);
  const socketRef = useRef(null);

  useEffect(() => {
    if (!authToken) return;

    // 1) Initialize socket
    socketRef.current = io(`${import.meta.env.VITE_BASE_URL}`, {
      transports: ['websocket'],
    });
    const socket = socketRef.current;

    // 2) Join as this user
    socket.emit('join', userId);

    // 3) Load history
    axios.get(`${import.meta.env.VITE_BASE_URL}/messages/${userId}`, {
      headers: { Authorization: `Bearer ${authToken}` }
    }).then(res => setChat(res.data.map(m => ({ from: m.from, message: m.message }))));

    // 4) Listen for all incoming messages
    socket.on('receive_message', data => {
      // append every incoming message
      setChat(prev => [...prev, { from: data.from, message: data.message }]);
    });

    return () => {
      socket.off('receive_message');
      socket.off('connect_error');
      // do not disconnect()
    };
  }, [authToken, userId]);

  const sendMessage = () => {
    if (!socketRef.current || !message.trim()) return;
    socketRef.current.emit('send_message', {
      from: userId,
      to: adminId,
      message
    });
    // optimistic UI
    setChat(prev => [...prev, { from: userId, message }]);
    setMessage('');
  };

  return (
    <div className="chat-box">
      <Helmet>
        <title>Chat with Admin – Shinde Stainless Steel</title>
        <meta name="description" content="Secure live chat support system for Shinde Stainless Steel customers. Connect directly with our admin for inquiries and updates." />
        <meta name="keywords" content="live chat, customer support, stainless steel inquiries, Shinde Stainless Steel, admin chat" />
        <meta name="author" content="Vikas Ranjave" />
        <meta name="owner" content="Shivraj Shinde" />
        <meta property="og:title" content="Chat with Admin – Shinde Stainless Steel" />
        <meta property="og:description" content="Live chat system to interact with admin support at Shinde Stainless Steel." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/chat" />
      </Helmet>

      <h2>Chat with Admin</h2>
      <div className="messages">
        {chat.map((msg, i) => (
          <p key={i} style={{ textAlign: msg.from === userId ? 'right' : 'left' }}>
            <b>{msg.from === userId ? 'You' : 'Admin'}:</b> {msg.message}
          </p>
        ))}
      </div>
      <input
        value={message}
        onChange={e => setMessage(e.target.value)}
        placeholder="Type a message..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
};

export default Chat;
