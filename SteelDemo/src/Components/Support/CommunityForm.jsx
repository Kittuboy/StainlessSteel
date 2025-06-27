import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CommunityForm.css"; // Make sure this file is imported
import { Helmet } from "react-helmet-async";

const CommunityForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ title: "", description: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleNext = () => {
    if (!formData.title || !formData.description) {
      alert("Please fill all fields");
      return;
    }
    navigate("/community/preview", { state: formData });
  };

  return (
    <div className="community-form-container">
      <Helmet>
        <title>Create Community | Shinde Steel</title>
        <meta
          name="description"
          content="Start a new community post by providing a title and description. Continue to image upload on the next step."
        />
        <meta
          name="keywords"
          content="create community, community post, community upload, new community form, stainless community"
        />
        <meta name="author" content="Vikas Ranjave" />
        <meta name="owner" content="Shivraj Shinde" />
        <link rel="canonical" href="https://yourdomain.com/community/create" />
      </Helmet>

      <h2>Create New Community</h2>
      <input
        type="text"
        name="title"
        placeholder="Community Title"
        value={formData.title}
        onChange={handleChange}
      />
      <textarea
        name="description"
        placeholder="Description"
        value={formData.description}
        onChange={handleChange}
        rows="4"
      />
      <button onClick={handleNext}>Next ➡️</button>
    </div>
  );
};

export default CommunityForm;
