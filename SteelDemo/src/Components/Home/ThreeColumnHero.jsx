import React, { useEffect, useState } from 'react';
import './ThreeColumnHero.css';
import discover1 from "../../assets/BarBathroom.jpg";
import discover2 from "../../assets/BarBed.jpg";
import discover3 from "../../assets/BarKitchen.jpg";
import discover4 from "../../assets/BarInterior.jpg";
import discover5 from "../../assets/BarSKitchen.jpg";

const ThreeColumnHero = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const section = document.querySelector('.three-col-container');
      if (!section) return;
      const rect = section.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        setVisible(true);
      }
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="three-col-container">
      {/* First Column with 2 images */}
      <div className="column column-stack">
        <img
          src={discover1}
          alt="Image 1"
          className={`gallery-img ${visible ? 'slide-in' : ''}`}
        />
        <img
          src={discover2}
          alt="Image 2"
          className={`gallery-img ${visible ? 'slide-in' : ''}`}
        />
      </div>

      {/* Second Column with 1 image */}
      <div className="column">
        <img
          src={discover3}
          alt="Image 3"
          className={`gallery-img ${visible ? 'slide-in' : ''}`}
        />
      </div>

      {/* Third Column with 2 images */}
      <div className="column column-stack">
        <img
          src={discover4}
          alt="Image 4"
          className={`gallery-img ${visible ? 'slide-in' : ''}`}
        />
        <img
          src={discover5}
          alt="Image 5"
          className={`gallery-img ${visible ? 'slide-in' : ''}`}
        />
      </div>
    </div>
  );
};

export default ThreeColumnHero;
