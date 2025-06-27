import React, { useState } from "react";
import { FaPlus, FaTimes, FaUserPlus, FaBox, FaUsers, FaEnvelope } from "react-icons/fa";
import { MdAddBox } from "react-icons/md";
import { Link } from "react-router-dom";
import './AdminCircleMenu.css';

const AdminCircleMenu = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={`admin-circle-container ${expanded ? "expanded" : ""}`}>
      <div className="circle-toggle" onClick={() => setExpanded(!expanded)}>
        {expanded ? <FaTimes /> : <FaPlus />}
      </div>

      {expanded && (
        <div className="admin-nav-links">
          <Link to="/admin/add-product"><MdAddBox/> <span>Add Product</span></Link>
          <Link to="/admin/all-products"><FaBox /> <span>All Products</span></Link>
          <Link to="/admin/users"><FaUsers /> <span>Registered Users</span></Link>
          <Link to="/admin/inquiries"><FaEnvelope /> <span>Inquiries</span></Link>
          <Link to="/admin/register-admin"><FaUserPlus /> <span>Register Admin</span></Link>
        </div>
      )}
    </div>
  );
};

export default AdminCircleMenu;
