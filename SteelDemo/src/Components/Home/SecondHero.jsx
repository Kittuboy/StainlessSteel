import React, { useEffect, useState } from 'react';
import './SecondHero.css';
import Hero from "../../assets/SecondHero.png"

const SecondHero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const img = document.querySelector('.single-image');
      if (!img) return;
      const rect = img.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        setIsVisible(true);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
    <div className="image-container">
      <img
        src={Hero}
        alt="Stainless Steel Product"
        className={`single-image ${isVisible ? 'slide-in' : ''}`}
      />
       <h2 className={`discover-text ${isVisible ? 'fade-in' : ''}`}>Discover</h2>
    </div>
   
    </>
  );
};

export default SecondHero;
