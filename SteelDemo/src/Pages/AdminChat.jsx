// src/pages/AdminChat.jsx
import React, { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import axios from 'axios';
import './AdminChat.css';
import { Helmet } from 'react-helmet-async';

const AdminChat = () => {
  const token = localStorage.getItem('authToken');
  const adminId = 'admin';
  const socketRef = useRef(null);

  const [users, setUsers] = useState([]); // [{id,name},…]
  const [activeUser, setActiveUser] = useState(null);
  const [allChats, setAllChats] = useState({});
  const [msg, setMsg] = useState('');

  // init socket & load users
  useEffect(() => {
    if (!token) return;

    const socket = io(`${import.meta.env.VITE_BASE_URL}`, {
      transports: ['websocket'],
      reconnectionAttempts: 5,
      timeout: 10000
    });
    socketRef.current = socket;

    // +   socket.on('connect', () => {
    // +     console.log('Admin socket connected:', socket.id);
    // +   });
    // +
    // +   socket.on('disconnect', (reason) => {
    // +     console.warn('Admin socket disconnected:', reason);
    // +   });

    socket.emit('join', adminId);

    const handleReceive = data => {
      setAllChats(prev => {
        const arr = prev[data.from] || [];
        return { ...prev, [data.from]: [...arr, { from: data.from, message: data.message }] };
      });
    };
    socket.on('receive_message', handleReceive);

    socket.on('connect_error', err => {
      console.error('Admin socket error:', err.message);
    });

    // fetch user list
    axios.get(`${import.meta.env.VITE_BASE_URL}/messages/users`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      setUsers(res.data);
      if (res.data.length) setActiveUser(res.data[0].id);
    }).catch(console.error);

    // cleanup: only remove listeners, do NOT disconnect()
    return () => {
      socket.off('receive_message', handleReceive);
      socket.off('connect_error');
      +     socket.off('connect');
      +     socket.off('disconnect');
    };
  }, [token]);

  // load chat history on user change
  useEffect(() => {
    if (!activeUser || !token) return;

    axios.get(`${import.meta.env.VITE_BASE_URL}/messages/${activeUser}`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => {
      setAllChats(prev => ({
        ...prev,
        [activeUser]: res.data.map(m => ({ from: m.from, message: m.message }))
      }));
    }).catch(console.error);
  }, [activeUser, token]);

  const sendMessage = () => {
    +   console.log('Sending message… socketRef.current:', socketRef.current);
    +   console.log('Active user:', activeUser, 'Message:', msg);

    if (!msg.trim() || !activeUser) return;

    +   // Fire the event
      socketRef.current.emit('send_message', {
        from: adminId,
        to: activeUser,
        message: msg
      });

    +   // Confirm it was emitted
      +   console.log('emit "send_message" done');

    setAllChats(prev => {
      const arr = prev[activeUser] || [];
      return { ...prev, [activeUser]: [...arr, { from: adminId, message: msg }] };
    });
    setMsg('');
  };

  const chat = allChats[activeUser] || [];

  return (
    <div className="admin-chat-box">
      <Helmet>
        <title>Admin Chat Panel | Shinde Stainless Steel</title>
        <meta
          name="description"
          content="Admin support chat system to communicate with users directly - powered by Shinde Stainless Steel."
        />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <h2>Admin Chat Panel</h2>
      <div className="admin-controls">
        <label>
          Select User:
          <select
            value={activeUser || ''}
            onChange={e => setActiveUser(e.target.value)}>
            {users.map(u => (
              <option key={u.id} value={u.id}>{u.name}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="messages">
        {chat.map((m, i) => (
          <p key={i} className={m.from === adminId ? 'msg-out' : 'msg-in'}>
            <b>{m.from === adminId ? 'You' : users.find(u => u.id === m.from)?.name}:</b> {m.message}
          </p>
        ))}
      </div>

      <div className="input-area">
        <input
          value={msg}
          onChange={e => setMsg(e.target.value)}
          placeholder="Type reply..."
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
};

export default AdminChat;
