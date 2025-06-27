import React from 'react';
import './SteelPressCard.css';
import press1 from '../../assets/room.jpg'; // ✅ apna image path use karo
import { Helmet } from 'react-helmet-async';

const SteelPressCard = () => {
  return (
    <div className="steel-press-wrapper">
      <Helmet>
        <title>Press & Media | Shivraj Steel</title>
        <meta
          name="description"
          content="Explore the latest press releases, product launches, and industry updates from Shivraj Steel."
        />
        <meta name="keywords" content="Shivraj Steel, Press Releases, Stainless Steel News, B2B steel, India Steel Industry" />
        <meta name="author" content="Vikas Ranjave" />
        <meta name="owner" content="Shivraj Shinde" />
        <link rel="canonical" href="https://shindesteel.com/press" />
      </Helmet>
      <h3 className="press-title">Press</h3>

      <div className="steel-press-card">
        <img src={press1} alt="News" className="press-main-image" />

        <div className="press-details">
          <h4>New Stainless Product Range Launched</h4>
          <p className="press-meta">Hingoli, June 23, 2025</p>
        </div>

        <ul className="press-articles">
          <li>
            <p className="press-text">Shivraj Steel expands into Western India region with new warehousing facilities.</p>
            {/* <span className="press-date">Pune, May 10, 2025</span> */}
          </li>
          <li>
            <p className="press-text">Automated pipe manufacturing unit launched for bulk B2B orders.</p>
            {/* <span className="press-date">Nashik, April 21, 2025</span> */}
          </li>
          {/* <li>
            <p className="press-text">Steel sales hit record high in Q1 2025, reports Shivraj Steel.</p>
            <span className="press-date">Mumbai, March 15, 2025</span>
          </li> */}
        </ul>

        {/* 👇 Modern owner and built-by footer */}
        <div className="press-footer-info">
          <span>👑 Owner: <strong>Shivraj Shinde</strong></span>
          <span>💻 Built by: <a href="https://www.linkedin.com/in/vikas-ranjave-27a9a628a/" target="_blank" rel="noreferrer">Vikas Ranjave</a></span>
        </div>
      </div>
    </div>
  );
};

export default SteelPressCard;
