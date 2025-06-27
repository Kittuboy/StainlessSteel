// src/Components/Community/OurCommunityCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import "./OurCommunityCard.css";

const OurCommunityCard = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate("/community/all");
  };
  const token = localStorage.getItem("authToken");

  return (
    <>
    { token ? (
    <div className="our-community-card">
      <h2>🌐 Join Our Growing Community</h2>
      <p>
        {/* Connect, share, and grow with like-minded people passionate about stainless steel innovation. */}
      </p>
      <button className="btn" onClick={handleClick}>Our Community</button>
    </div>
    ):(
        <></>
    )
}; 
    </>
  );
};

export default OurCommunityCard;
