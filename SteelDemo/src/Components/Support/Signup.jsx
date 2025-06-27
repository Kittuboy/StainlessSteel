import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './Signup.css';
import { FaGithub } from 'react-icons/fa'; // ✅ GitHub Icon
import { Helmet } from 'react-helmet-async';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/signup`, formData);
      setSuccess('Signup successful!');

      setTimeout(() => {
        navigate('/support');
      }, 1000);

      setError('');
      setFormData({ name: '', email: '', password: '' });
    } catch (err) {
      setError('Signup failed. Try again!');
      setSuccess('');
    }
  };

  const handleGitHubLogin = () => {
    window.location.href = `${import.meta.env.VITE_BASE_URL}/auth/github`; // ✅ Backend GitHub login route
  };

  return (
    <div className="signup-container">
      <Helmet>
        <title>Create Account | Shinde Stainless Steel</title>
        <meta
          name="description"
          content="Sign up for Shinde Stainless Steel to explore premium steel products and manage your orders efficiently."
        />
        <meta name="keywords" content="signup, stainless steel products, create account, register, Shinde Steel" />
        <meta name="author" content="Vikas Ranjave" />
        <meta name="owner" content="Shivraj Shinde" />
        <link rel="canonical" href="https://www.yourdomain.com/support/signup" />

        <meta property="og:title" content="Sign Up | Shinde Stainless Steel" />
        <meta property="og:description" content="Create your account to access a wide range of stainless steel products." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.yourdomain.com/support/signup" />
        <meta property="og:image" content="https://www.yourdomain.com/assets/logo.jpg" />

        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Sign Up - Shinde Stainless Steel" />
        <meta name="twitter:description" content="Register to shop premium quality stainless steel products." />
        <meta name="twitter:image" content="https://www.yourdomain.com/assets/logo.jpg" />
      </Helmet>
      <form className="signup-form animated-slide" onSubmit={handleSubmit}>
        <h2>Create Account</h2>

        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          required
        />

        <div className="password-wrapper">
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          <span
            className="toggle-password"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? '🙈' : '👁️'}
          </span>
        </div>

        <button type="submit" className="signup-button">
          Sign Up
        </button>
        <span className='or'>OR</span>
        {/* ✅ GitHub Sign Up Button */}
        <button
          type="button"
          className="signup-button github"
          onClick={handleGitHubLogin}
        >
          <FaGithub style={{ marginRight: '8px' }} />
          Sign up with GitHub
        </button>

        <p className="signin-text">
          Already have an account?{" "}
          <span className="signin-link" onClick={() => navigate("/support/api/auth/login")}>
            Sign in
          </span>
        </p>

        {success && <p className="success">{success}</p>}
        {error && <p className="error">{error}</p>}
      </form>
    </div>
  );
};

export default Signup;
