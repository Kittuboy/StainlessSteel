import React, { useEffect } from "react";
import "./SteelFeatureCards.css";
import chair from "../../assets/Chair.jpg";
import kitchen from "../../assets/Kitchen.jpg";
import Kitchenroom from "../../assets/Kitchenroom.jpg";
import room from "../../assets/room.jpg";

const features = [
  {
    img: chair,
    title: "Stainless Steel 304",
    details: [
      "Excellent corrosion resistance",
      "Used in kitchen & food processing",
      "Non-magnetic, easy to clean"
    ]
  },
  {
    img: kitchen,
    title: "Stainless Steel 316",
    details: [
      "Best for marine & chemical environments",
      "Contains molybdenum for extra corrosion resistance",
      "Highly durable and hygienic"
    ]
  },
  {
    img: Kitchenroom,
    title: "Stainless Steel 202",
    details: [
      "Economical alternative to 304",
      "Suitable for indoor furniture",
      "Moderate corrosion resistance"
    ]
  },
  {
    img: room,
    title: "Stainless Steel 430",
    details: [
      "Ferritic, magnetic grade",
      "Good formability & oxidation resistance",
      "Used in decorative applications"
    ]
  }
];

const SteelFeatureCards = () => {
  useEffect(() => {
    const cards = document.querySelectorAll(".steel-card");
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("slide-in");
          }
        });
      },
      { threshold: 0.3 }
    );
    cards.forEach(card => observer.observe(card));
  }, []);

  return (
    <div className="steel-card-container">
      {features.map((item, index) => (
        <div className="steel-card" key={index}>
          <img src={item.img} alt={item.title} />
          <div className="overlay">
            <h3>{item.title}</h3>
            <ul>
              {item.details.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SteelFeatureCards;
