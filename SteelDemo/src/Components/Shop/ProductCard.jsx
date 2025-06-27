import React from "react";
import "./ProductCard.css";
import { useNavigate } from "react-router-dom";
import { FaRupeeSign, FaHeart, FaShoppingCart } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

const ProductCard = ({ product }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/product/${product._id}`);
  };

  const addToCart = async (e) => {
    e.stopPropagation(); // Prevent card click

    const token = localStorage.getItem("authToken");
    if (!token) {
      toast.error("Please login to add to cart");
      return;
    }

    try {
      await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/cart/add`,
        { productId: product._id },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      toast.success("Added to cart!");
    } catch (error) {
      toast.error("Error adding to cart");
    }
  };

  return (
    <>
      <div className="ss-pro-card" onClick={handleClick}>
        <img src={product.imageUrl} alt={product.title} className="ss-pro-img" />

        <div className="wishlist-icon"><FaHeart /></div>

        <div className="ss-pro-overlay">
          <h3 className="ss-pro-title">{product.title}</h3>
          <p className="ss-pro-description">{product.description}</p>


          <div className="ss-pro-price">
            <FaRupeeSign /> {product.price}
          </div>

          {/* Add to Cart */}
          <button className="add-to-cart-btn" onClick={addToCart}>
            <FaShoppingCart /> Add to Cart
          </button>
        </div>

      </div>
   
    </>
  );
};

export default ProductCard;
