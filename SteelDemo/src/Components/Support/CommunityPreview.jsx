// src/pages/CommunityPreview.jsx
import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./CommunityPreview.css";
import { Helmet } from "react-helmet-async";

const CommunityPreview = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const { title, description } = location.state || {};
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleSubmit = async () => {
        if (!title || !description || !image) {
            toast.error("Please fill all fields and choose an image");
            return;
        }

        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("image", image);

        try {
            const res = await axios.post(
                `${import.meta.env.VITE_BASE_URL}/api/community/submit`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${localStorage.getItem("authToken")}`,
                        "Content-Type": "multipart/form-data",
                    },
                }
            );

            toast.success("🎉 Community submitted successfully!");
            setTimeout(() => navigate("/community"), 2000);
        } catch (err) {
            toast.error("❌ Submission failed");
            console.error(err);
        }
    };

    return (
        <div className="community-preview-container">
            <Helmet>
                <title>Preview Community Submission | Shinde Steel</title>
                <meta name="description" content="Preview and confirm your community post before submission. Upload a cover image and review your content." />
                <meta name="keywords" content="community preview, community post, upload image, verify post, Shinde Stainless Steel" />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
                <link rel="canonical" href="https://yourdomain.com/community-preview" />
            </Helmet>

            <h2>📋 Community Preview</h2>
            <div className="preview-card">
                <p><strong>Title:</strong> {title}</p>
                <p><strong>Description:</strong> {description}</p>

                <div className="image-upload">
                    <label>📷 Choose Cover Image:</label>
                    <input type="file" accept="image/*" onChange={handleImageChange} />
                    {preview && <img src={preview} alt="Preview" />}
                </div>

                <button className="submit-btn" onClick={handleSubmit} disabled={loading}>
                    {loading ? "Uploading..." : "submit Community"}
                </button>

            </div>

            <ToastContainer position="top-right" autoClose={3000} />
        </div>
    );
};

export default CommunityPreview;
