import React, { useState } from 'react';
import axios from 'axios';
import './ForgotPassword.css';
// same styling use kar sakte ho
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const ForgotPassword = () => {
    const [step, setStep] = useState(1); // 1: Email check, 2: New Password
    const [email, setEmail] = useState('');
    const [userId, setUserId] = useState(null);
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const handleEmailSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post(`${import.meta.env.VITE_BASE_URL}/forgot-password/verify-email`, { email });
            setMessage('');
            setUserId(res.data.userId); // save userId to use in reset
            setStep(2);
        } catch (err) {
            setMessage('Email not found.');
        }
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();

        if (newPassword !== confirmPassword) {
            return setMessage("Passwords don't match!");
        }
        console.log("userId:", userId, "newPassword:", newPassword);

        try {
            await axios.put(`${import.meta.env.VITE_BASE_URL}/forgot-password/reset`, {
                userId,
                newPassword,
            });

            setMessage('Password reset successful!');
            setTimeout(() => {
                navigate('/support/api/auth/login');
            }, 1500);
        } catch (err) {
            setMessage('Something went wrong.');
        }
    };


    return (
        <div className="login-container">
            <Helmet>
                <title>Forgot Password | Shinde Stainless Steel</title>
                <meta name="description" content="Reset your Shinde Stainless Steel account password securely using your registered email." />
                <meta name="keywords" content="forgot password, reset password, stainless steel account, Shinde Steel support" />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <link rel="canonical" href="https://www.yourdomain.com/support/forgot-password" />

                <meta property="og:title" content="Forgot Password - Shinde Stainless Steel" />
                <meta property="og:description" content="Easily reset your password and access your stainless steel product dashboard." />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://www.yourdomain.com/support/forgot-password" />
                <meta property="og:image" content="https://www.yourdomain.com/assets/logo.jpg" />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content="Forgot Password - Shinde Stainless Steel" />
                <meta name="twitter:description" content="Reset your account password and continue exploring stainless steel excellence." />
                <meta name="twitter:image" content="https://www.yourdomain.com/assets/logo.jpg" />
            </Helmet>

            <form className="login-form animated-slide" onSubmit={step === 1 ? handleEmailSubmit : handlePasswordSubmit}>
                <h2>{step === 1 ? 'Verify Email' : 'Reset Password'}</h2>

                {step === 1 ? (
                    <>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                        <button type="submit" className="login-button">Verify</button>
                    </>
                ) : (
                    <>
                        <input
                            type="password"
                            placeholder="New Password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            required
                        />
                        <input
                            type="password"
                            placeholder="Confirm Password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                        />
                        <button type="submit" className="login-button">Reset Password</button>
                    </>
                )}

                {message && <p className="error">{message}</p>}
            </form>
        </div>
    );
};

export default ForgotPassword;
