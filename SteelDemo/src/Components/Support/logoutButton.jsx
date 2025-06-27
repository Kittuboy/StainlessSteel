import React, { useState, useEffect } from 'react';
import './LogoutButton.css';
import { useNavigate } from 'react-router-dom';

const LogoutButton = () => {
  const [showModal, setShowModal] = useState(false);
  const [tokenExists, setTokenExists] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    setTokenExists(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setShowModal(false);
    navigate('/support/api/auth/login');
  };

  if (!tokenExists) return null; // Agar token nahi hai to kuch bhi mat dikhayo

  return (
    <div className="logout-container">
      <button className="logout-btn" onClick={() => setShowModal(true)}>
        Logout
      </button>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-box animated-fade">
            <h3>Are you sure you want to logout?</h3>
            <div className="modal-actions">
              <button className="confirm" onClick={handleLogout}>Yes</button>
              <button className="cancel" onClick={() => setShowModal(false)}>Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogoutButton;
