import React, { useEffect, useState } from "react";
import axios from "axios";
import "./CartPage.css";
import { toast } from "react-toastify";
import { Helmet } from "react-helmet-async";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);

  const fetchCart = async () => {
    const token = localStorage.getItem("authToken");
    try {
      const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/cart`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setCartItems(res.data);
    } catch (err) {
      console.error("Cart fetch failed", err);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (productId, type) => {
    const token = localStorage.getItem("authToken");
    try {
      await axios.put(
        `${import.meta.env.VITE_BASE_URL}/api/cart/update`,
        { productId, type }, // type = 'inc' or 'dec'
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      fetchCart();
    } catch (err) {
      console.error("Update quantity error", err);
    }
  };

  const removeFromCart = async (productId) => {
    const token = localStorage.getItem("authToken");
    try {
      await axios.delete(`${import.meta.env.VITE_BASE_URL}/api/cart/remove/${productId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchCart();
      toast.success("Cart Remove Successfully");
    } catch (err) {
      console.error("Remove failed", err);
    }
  };

  return (
    <div className="cart-container">
      <Helmet>
        <title>Cart - Shinde Stainless Steel</title>
        <meta name="description" content="View and manage items in your cart. Checkout premium stainless steel products from Shinde Stainless Steel." />
        <meta name="author" content="Vikas Ranjave" />
        <meta name="owner" content="Shivraj Shinde" />
        <meta name="keywords" content="cart, checkout, stainless steel products, shinde stainless steel" />

        <meta property="og:title" content="Your Cart - Shinde Stainless Steel" />
        <meta property="og:description" content="Secure your stainless steel items before they're gone. Review and update your cart now." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/cart" />
        <meta property="og:image" content="https://yourdomain.com/preview-cart.jpg" /> {/* Optional image URL */}
      </Helmet>

      <h2>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        cartItems.map((item, i) => (
          <div className="cart-card" key={i}>
            <img src={item.productId.imageUrl} alt={item.productId.title} />
            <div className="cart-info">
              <h3>{item.productId.title}</h3>
              <p>{item.productId.description}</p>
              <p>Price: ₹{item.productId.price}</p>

              <div className="quantity-control">
                <button onClick={() => updateQuantity(item.productId._id, "dec")}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.productId._id, "inc")}>＋</button>
              </div>

              <p>Total: ₹{item.productId.price * item.quantity}</p>
              <button className="remove-btn" onClick={() => removeFromCart(item.productId._id)}>
                Remove
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default CartPage;
