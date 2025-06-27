import React from "react";
import "./HeroSlider.css";
import Hero from "../../assets/Heros.png"; // Sirf ek image

const HeroSlider = () => {
  return (
    <div className="hero-banner-container">
      <img src={Hero} alt="hero-banner" className="hero-banner-image" />
    </div>
  );
};

export default HeroSlider;
