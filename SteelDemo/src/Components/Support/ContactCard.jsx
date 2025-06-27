import React from "react";
import "./ContactCard.css";
import {
  FaWhatsapp,
  FaComments,
  FaEnvelope,
  FaFacebookMessenger,
} from "react-icons/fa";
import { Helmet } from "react-helmet-async";

const ContactCard = () => {
  return (
    <>
      <Helmet>
        <title>Contact Us | Shinde Stainless Steel</title>
        <meta name="description" content="Get in touch with Shinde Stainless Steel through WhatsApp, Email, or Messenger. Support is available from 8 AM to 8 PM." />
        <meta name="keywords" content="Contact Shinde Steel, WhatsApp support, email support, customer service, stainless steel manufacturer" />
        <meta name="author" content="Vikas Ranjave" />
        <meta name="owner" content="Shivraj Shinde" />
        <link rel="canonical" href="https://www.yourdomain.com/contact" />

        {/* Open Graph (Facebook etc.) */}
        <meta property="og:title" content="Contact Shinde Stainless Steel" />
        <meta property="og:description" content="Reach out via WhatsApp, Messenger or Email for inquiries or support. Our team is ready to help!" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.yourdomain.com/contact" />
        <meta property="og:image" content="https://www.yourdomain.com/assets/logo.jpg" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Contact Shinde Stainless Steel" />
        <meta name="twitter:description" content="Fast customer support via WhatsApp, email and Facebook Messenger." />
        <meta name="twitter:image" content="https://www.yourdomain.com/assets/logo.jpg" />
      </Helmet>

      <h2>Contact</h2>
      <div className="contact-card-container">
        <ul className="contact-list">
          <li onClick={() => window.open("https://wa.me/918767191120", "_blank")}>
            <FaWhatsapp /> <strong>WhatsApp</strong> <span>8AM - 8PM (Human assistance)</span>
          </li>

          <li className="disabled">
            <FaComments /> <strong>Live Chat</strong> <span>Currently Unavailable</span>
          </li>

          <li onClick={() => window.location.href = "mailto:shivrajshinde394@gmail.com"}>
            <FaEnvelope /> <strong>Email</strong> <span>shivrajshinde394@gmail.com</span>
          </li>

          <li onClick={() => window.open("https://m.me/Vikas432101234", "_blank")}>
            <FaFacebookMessenger /> <strong>Messenger</strong> <span>Facebook Chat</span>
          </li>
        </ul>
      </div>
    </>
  );
};

export default ContactCard;
