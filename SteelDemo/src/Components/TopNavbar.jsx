import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaSearch, FaCartPlus } from "react-icons/fa";
import axios from "axios";
import "./TopNavbar.css";

const TopNavbar = () => {
  const navigate = useNavigate();
  const [cartCount, setCartCount] = useState(0);

 const fetchCartCount = async () => {
  try {
    const token = localStorage.getItem("authToken");
    if (!token) return;

    const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/cart`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    const cartItems = response.data || [];

    const totalQty = Array.isArray(cartItems)
      ? cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0)
      : 0;

    setCartCount(totalQty); // setCartCount is your state setter
  } catch (error) {
    console.error("Cart fetch error:", error);
  }
};


  useEffect(() => {
    fetchCartCount();
  }, []);

  const Search = () => navigate("/search");
  const Cart = () => navigate("/cart");

  return (
    <header className="top-navbar">
      <div className="logo">
        <h1>Shinde<span>Steel</span></h1>
      </div>

      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/shop/all">Products</Link>
        <Link to="/community">Community</Link>
        <Link to="/support">Support</Link>
      </nav>

      <div className="nav-icons">
        <FaSearch className="icon" title="Search" onClick={Search} />
        <div className="cart-icon-wrapper" onClick={Cart}>
          <FaCartPlus className="icon" title="Cart" />
          {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
        </div>
      </div>
    </header>
  );
};

export default TopNavbar;
