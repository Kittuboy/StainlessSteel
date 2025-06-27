// src/Components/Support/CommunityImage.jsx
import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./CommunityForm.css";

const CommunityImage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { title, description } = location.state || {};
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleNext = () => {
    if (!image) return alert("Please select an image");

    navigate("/community/preview", {
      state: { title, description, image },
    });
  };

  return (
    <div className="community-form-container">
      <h2>Upload Community Image</h2>
      <input type="file" accept="image/*" onChange={handleImageChange} />
      {preview && <img src={preview} alt="Preview" style={{ width: "100%", marginTop: "15px", borderRadius: "10px" }} />}
      <button onClick={handleNext}>Next ➡️</button>
    </div>
  );
};

export default CommunityImage;
