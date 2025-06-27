// src/Pages/Login.jsx
import React, { useState } from 'react';
import axios from 'axios';
import './Login.css';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";
import { FaGithub } from "react-icons/fa"; // ✅ for GitHub Icon
import { Helmet } from 'react-helmet-async';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showPassword, setShowPassword] = useState(false);


    const handleGitHubLogin = () => {
        window.location.href = `${import.meta.env.VITE_BASE_URL}/auth/github`; // ✅ Redirect to backend GitHub login
    }

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/login`, formData);
            setSuccess('Login successful!');
            setError('');

            const token = res.data.token;
            const user = res.data.user;
            const id = res.data.userId;

            if (token) {
                localStorage.setItem('authToken', token); // 👈 Store token
            }

            if (user) {
                localStorage.setItem("userName", user.name);
                localStorage.setItem('userID', user.id);
                localStorage.setItem('password', user.password);
            }


            setTimeout(() => {
                navigate('/'); // ya jahan le jana ho
            }, 1000);


        } catch (err) {
            setError('Login failed. Please try again.');
            setSuccess('');
        }
    };

    return (
        <div className="login-container">
            <Helmet>
                <title>Login | Shinde Stainless Steel</title>
                <meta name="description" content="Login to your Shinde Stainless Steel account and manage your orders, wishlist, and cart with ease." />
                <meta name="keywords" content="login, stainless steel, customer login, Shinde Steel" />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <link rel="canonical" href="https://www.yourdomain.com/support/login" />

                <meta property="og:title" content="Login | Shinde Stainless Steel" />
                <meta property="og:description" content="Access your Shinde Stainless Steel account to manage orders, view products, and get personalized support." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.yourdomain.com/support/login" />
                <meta property="og:image" content="https://www.yourdomain.com/assets/logo.jpg" />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Login - Shinde Stainless Steel" />
                <meta name="twitter:description" content="Sign in to explore and manage premium stainless steel products." />
                <meta name="twitter:image" content="https://www.yourdomain.com/assets/logo.jpg" />
            </Helmet>
            <form className="login-form animated-slide" onSubmit={handleSubmit}>
                <h2>Welcome Back</h2>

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
                    <span className="toggle-password" onClick={() => setShowPassword(!showPassword)}>
                        {showPassword ? '🙈' : '👁️'}
                    </span>
                </div>

                <button type="submit" className="login-button">Login</button>
                <p className="forgot-password" onClick={() => navigate('/support/forgot-password')}>
                    Forgot Password?
                </p>

                <span className='or'>OR</span>
                {/* ✅ GitHub Login Button */}
                <button
                    type="button"
                    className="login-button github"
                    onClick={handleGitHubLogin}
                    style={{ backgroundColor: '#333', color: '#fff', marginTop: '10px' }}
                >
                    <FaGithub style={{ marginRight: '8px' }} />
                    Sign in with GitHub
                </button>

                {success && <p className="success">{success}</p>}
                {error && <p className="error">{error}</p>}
                <p className="create-account-text">
                    Don’t have an account?{" "}
                    <span className="create-account-link" onClick={() => navigate("/support/api/auth/signup")}>
                        Create Account
                    </span>
                </p>
            </form>
        </div>
    );
};

export default Login;
