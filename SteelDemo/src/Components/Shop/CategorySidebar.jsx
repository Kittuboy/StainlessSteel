import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./CategorySidebar.css";

const categories = [
  { label: "All Products", path: "/shop/all" },
  { label: "Railing", path: "/shop/railing" },
  { label: "Tea Table", path: "/shop/tea-table" },
  { label: "Dining Table", path: "/shop/dining-table" },
  { label: "Chair", path: "/shop/chair" },
  { label: "Golden Furniture", path: "/shop/golden-furniture" },
  { label: "Bed/Cot", path: "/shop/bed" },
  { label: "Glass Railing", path: "/shop/glass-railing" },
  { label: "Steel Gate", path: "/shop/steel-gate" },
  { label: "Steel Window", path: "/shop/steel-window" },
  { label: "Acrylic Design", path: "/shop/acrylic-design" },
  { label: "CNC Design", path: "/shop/cnc-design" },
  { label: "CNC Frame", path: "/shop/cnc-frame" },
  { label: "Pani Puri Counter", path: "/shop/pani-puri-counter" },
  { label: "Idli Dosa Counter", path: "/shop/idli-dosa-counter" },
  { label: "Steel DJ Sound Vehicle", path: "/shop/steel-dj-sound-vehicle" },
  { label: "Lakshmi Mata Decorative Pavilion", path: "/shop/lakshmi-mata-decorative-pavilion" },
  { label: "Sliding Window", path: "/shop/sliding-window" },
  { label: "Chemical Door", path: "/shop/chemical-door" },
  { label: "SS Design Maker", path: "/shop/ss-design-maker" }
];

const CategorySidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [showAll, setShowAll] = useState(false);

  const visibleCategories = showAll ? categories : categories.slice(0, 7);

  return (
    <>
      <h1 className="steel-heading">
        Find the <span className="highlight">stainless steel</span> product that's right for you
      </h1>

      <div className="product-tabs-container">
        <div className="product-tabs">
          {visibleCategories.map((cat, index) => (
            <button
              key={index}
              onClick={() => navigate(cat.path)}
              className={`tab-btn ${location.pathname === cat.path ||
                (cat.path === "/shop/all" && location.pathname === "/shop")
                ? "active" : ""
              }`}
            >
              {cat.label}
            </button>
          ))}

          {/* More/Less Button */}
          <button
            onClick={() => setShowAll(!showAll)}
            className="tab-btn more-btn"
          >
            {showAll ? "Less" : "More"}
          </button>
        </div>
      </div>
    </>
  );
};

export default CategorySidebar;
