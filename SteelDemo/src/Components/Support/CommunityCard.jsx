import React from "react";
import "./CommunityCard.css";
import { FaPlus } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";

const CommunityCard = () => {
  const navigate = useNavigate();

  const handleCreateClick = () => {
    navigate("/create-community");
  };
  const token = localStorage.getItem("authToken");
  return (
    <>
      <Helmet>
        <title>Community Panel | Shinde Steel</title>
        <meta name="description" content="Create and manage community posts." />
        <meta name="author" content="Vikas Ranjave" />
        <meta name="owner" content="Shivraj Shinde" />
      </Helmet>
      {token ?
        (
          <div className="community-action-card">
            <h2>Community Control Panel</h2>
            <div className="action-buttons">
              <button onClick={handleCreateClick}>
                <FaPlus /> Create Community
              </button>
            </div>
          </div>
        ) : (
          <></>
        )};
    </>
  );
};

export default CommunityCard;
