import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import "./ProductDetails.css";
import { toast } from "react-toastify";
import { FaStar } from "react-icons/fa";
import ProductCard from "./ProductCard";
import { Helmet } from "react-helmet-async";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedRating, setSelectedRating] = useState(null);
  const [hoverRating, setHoverRating] = useState(null);
  const token = localStorage.getItem("authToken");
  const navigate = useNavigate();

  const handleRatingClick = async (rate) => {
    // if (!token) {
    //   toast.error("Please login to rate");
    //   return;
    // }

    try {
      await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/product/${id}/rate`,
        { rating: rate },
        // { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Thanks for rating!");
      setSelectedRating(rate);
      setProduct({ ...product, rating: rate });
    } catch (err) {
      toast.error("Failed to submit rating");
    }
  };

  const addToCart = async (e) => {
    e.stopPropagation();
    if (!token) return toast.error("Please login to add to cart");

    try {
      await axios.post(
        `${import.meta.env.VITE_BASE_URL}/api/cart/add`,
        { productId: product._id },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Added to cart!");
    } catch (error) {
      toast.error("Error adding to cart");
    }
  };

  const handleBuyNow = () => {
    if (!token) {
      toast.error("Please login to buy");
      return;
    }
    const confirmBuy = window.confirm("Are you sure you want to proceed to buy this product?");
    if (confirmBuy) {
      navigate(`/buy/${product._id}`);
    }
  };

  // 👇 Fetch product details and then related products
  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/product/${id}`, {
          // headers: {
          //   Authorization: `Bearer ${token}`,
          // },
        });
        setProduct(res.data);

        // ✅ Fetch related products using type
        const relatedRes = await axios.get(`${import.meta.env.VITE_BASE_URL}/api/product`, {
          // headers: {
          //   Authorization: `Bearer ${token}`,
          // },
        });

        const filtered = relatedRes.data.filter(
          (p) => p._id !== res.data._id && p.type === res.data.type
        );

        setRelatedProducts(filtered.slice(0, 4)); // Only show max 4 related products
      } catch (err) {
        console.error("❌ Error:", err);
      }
    };

    fetch();
  }, [id]);

  if (!product) return <p className="loading">Loading product...</p>;

  return (
    <>
      <Helmet>
        <title>{product.title} | Shinde Steel</title>
        <meta name="description" content={product.description?.slice(0, 150)} />
        <meta name="keywords" content={`steel, ${product.type}, ${product.title}, stainless`} />
        <meta name="author" content="Vikas Ranjave" />
        <meta name="owner" content="Shivraj Shinde" />
        <link rel="canonical" href={`https://shindesteel.com/product/${id}`} />
      </Helmet>

      <div className="product-details-container">
        <div className="product-image-section">
          <img src={product.imageUrl} alt={product.title} className="main-image" />
          <span className="offer-badge">🔥 {product.offer}% OFF</span>
        </div>

        <div className="product-info-section">
          <h2>{product.title}</h2>
          <p className="price">₹{product.price}</p>

          <div className="ratings">
            {[...Array(5)].map((_, i) => {
              const ratingValue = i + 1;
              return (
                <FaStar
                  key={i}
                  size={22}
                  color={
                    (hoverRating || selectedRating || product.rating) >= ratingValue
                      ? "#ffc107"
                      : "#e4e5e9"
                  }
                  onClick={() => handleRatingClick(ratingValue)}
                  onMouseEnter={() => setHoverRating(ratingValue)}
                  onMouseLeave={() => setHoverRating(null)}
                  style={{ cursor: "pointer", transition: "color 200ms" }}
                />
              );
            })}
          </div>

          <p className="desc">{product.description}</p>

          <div className="specs">
            <h4>🔧 Specifications:</h4>
            <ul>
              <li>Material: {product.specs?.material}</li>
              <li>Grade: {product.specs?.grade}</li>
              <li>Thickness: {product.specs?.thickness}</li>
              <li>Finish: {product.specs?.finish}</li>
            </ul>
          </div>

          <div className="buttons">
            <button className="btn-inquiry" onClick={addToCart}>Add to Cart</button>
            <button className="btn-buy-now" onClick={handleBuyNow} disabled>🛒 Buy Now</button>
            <button className="btn-wishlist" disabled>❤️ Wishlist</button>
          </div>
        </div>
      </div>

      {/* 👇 Related Products */}
      {relatedProducts.length > 0 && (
        <div className="related-products-section">
          <h3 className="related-title">Related {product.type}s</h3>
          <div className="related-grid">
            {relatedProducts.map((item) => (
              <ProductCard key={item._id} product={item} />
            ))}
          </div>
        </div>
      )}
    </>
  );
};

export default ProductDetails;
