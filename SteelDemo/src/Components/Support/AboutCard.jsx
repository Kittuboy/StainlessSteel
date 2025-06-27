import React from "react";
import "./AboutCard.css";
import { Link } from "react-router-dom";
import { FaUserTie, FaCode, FaShieldAlt, FaFileContract, FaEnvelope } from "react-icons/fa";
import { Helmet } from "react-helmet-async";

const AboutCard = () => {
    return (
        <div className="about-card">
            <Helmet>
                <title>About Us | Shinde Steel</title>
                <meta
                    name="description"
                    content="Learn about the team behind Shinde Steel, including owner Shivraj Shinde and developer Vikas Ranjave."
                />
                <meta name="author" content="Vikas Ranjave" />
                <meta name="owner" content="Shivraj Shinde" />
            </Helmet>
            <div className="about-header"> About This Platform</div>

            <div className="about-item">
                <FaUserTie className="icon" />
                <span><strong>Owner:</strong> Shivraj Shinde</span>
            </div>

            <div className="about-item">
                <FaCode className="icon" />
                <span><strong>Built by:</strong> Vikas Ranjave</span>
            </div>

            {/* <div className="about-item">
                <FaEnvelope className="icon" />
                <span><strong>Email:</strong> shivrajshinde394@gmail.com</span>
            </div> */}

            <div className="about-links">
                <Link to="/privacy-policy">Privacy Policy & Terms</Link>

            </div>
        </div>
    );
};

export default AboutCard;
