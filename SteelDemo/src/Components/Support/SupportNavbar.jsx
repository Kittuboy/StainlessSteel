import { useNavigate } from "react-router-dom";
import React, { useEffect, useState } from "react"
import axios from "axios";
import './SupportNavbar.css';

const SupportNavbar = () => {
    const navigate = useNavigate();

    const handleClick = async () => {
    const token = localStorage.getItem("authToken");

    if (!token) {
      alert("Please login first.");
      return;
    }

    try {
      const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/check-admin`, {
        headers: { Authorization: `Bearer ${token}`}
      });

      //  if (res.data.isAdmin === true) {
      //   showPopup("Admin access granted ✅", "success");
      //   setTimeout(() => {
      //     navigate("/admin");
      //   }, 1500);
      // } else {
      //   showPopup("Access Denied ❌", "error");
      // }


      if (res.data.isAdmin === true) {
        // navigate("/admin");
         showPopup("Admin access granted ✅", "success");
        setTimeout(() => {
          navigate("/admin");
        }, 1500);
      } else {
        showPopup(" Access Denied! You are not an admin.","error");
      }
    } catch (error) {
      console.error("Error checking admin:", error);
      showPopup();
    }
  };

  const showPopup = (message, type) => {
    const popup = document.getElementById("popup");
    popup.textContent = message;
    popup.className = type === "success" ? "popup success" : "popup error";
    popup.style.display = "block";

    setTimeout(() => {
      popup.style.display = "none";
    }, 3000);
  };

  return (
    <div className="support-navbar">
      <div className="support-title">Customer Support</div>
      <button className="admin-btn" onClick={handleClick}>AdminDashboard</button>
      <div className="popup" id="popup">
        Access Denied! You are not an admin.
      </div>
    </div>
  );
};

export default SupportNavbar;
