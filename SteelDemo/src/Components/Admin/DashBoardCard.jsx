import React from "react";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";

const DashboardCard = ({ title, value, icon ,route}) => {
    const navigate = useNavigate();

    const handleClick = () => {
        if (route) navigate(route);
    };
    return (
        <div className="card" onClick={handleClick} style={{ cursor: route ? "pointer" : "default" }}>
            <div className="card-left">
                <div className="card-title">{title}</div>
                <div className="card-value">{value}</div>
            </div>
            <div className="card-right">{icon}</div>
        </div>
    );
};

export default DashboardCard;
