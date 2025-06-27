import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaUsers, FaStore, FaHeadset } from "react-icons/fa";
import './Navbar.css';

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { path: "/", icon: <FaHome />, label: "Home" },
    { path: "/shop/all", icon: <FaUsers />, label: "Shop" },
    { path: "/community/", icon: <FaStore />, label: "Community" },
    { path: "/support/", icon: <FaHeadset />, label: "Support" },
  ];

  return (
    <nav className="sidebar">
      {navItems.map((item, index) => (
        <Link
          key={index}
          to={item.path}
          title={item.label}
          className={location.pathname === item.path ? "active" : ""}
        >
          {item.icon}
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
};

export default Sidebar;
