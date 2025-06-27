import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import './AuthButtons.css';
import { FaCamera } from "react-icons/fa";
import axios from 'axios';
import { Helmet } from "react-helmet-async";

const AuthButtons = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userImage, setUserImage] = useState("https://cdn-icons-png.flaticon.com/512/149/149071.png");
  const [userName, setUserName] = useState("Guest");
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);

  const token = localStorage.getItem("authToken");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/user/profile`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.data.profileImage) setUserImage(res.data.profileImage);
        if (res.data.name) setUserName(res.data.name);
        setFollowersCount(res.data.followers?.length || 0);
        setFollowingCount(res.data.following?.length || 0);
      } catch (err) {
        console.error("Error loading profile image", err);
      }
    };

    if (token) {
      setIsLoggedIn(true);
      fetchProfile();
    }
  }, [token]);

  const handleCameraClick = () => {
    fileInputRef.current.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/api/upload/profile-image`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setUserImage(res.data.imageUrl);
    } catch (err) {
      console.error("Upload failed:", err);
    }
  };

  return (
    <>
      <Helmet>
        <title>User Auth Panel | Shinde Steel</title>
        <meta name="description" content="Access your profile, login, or sign up for Shinde Steel to explore premium steel products." />
        <meta name="author" content="Vikas Ranjave" />
        <meta name="owner" content="Shivraj Shinde" />
      </Helmet>
      <div className="auth-buttons-container">
        {isLoggedIn ? (
          <div className="user-profile">
            <div className="profile-image-wrapper" onClick={handleCameraClick}>
              <img src={userImage} alt="User" className="profile-icon" />
              <div className="camera-icon">
                <FaCamera />
              </div>
              <input
                type="file"
                ref={fileInputRef}
                accept="image/*"
                style={{ display: 'none' }}
                onChange={handleFileChange}
              />
            </div>
            <h4 className="profile-name">{userName}</h4>
            <div className="follow-stats">
              <span>{followersCount} Followers</span> | <span>{followingCount} Following</span>
            </div>
          </div>
        ) : (
          <>
            <button className="auth-button login" onClick={() => navigate('/support/api/auth/login')}>Login</button>
            <button className="auth-button signup" onClick={() => navigate('/support/api/auth/signup')}>Signup</button>
          </>
        )}
      </div>
      </>
      );
};

      export default AuthButtons;
