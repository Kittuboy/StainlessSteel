import React from 'react';
import './SteelFooter.css';
import { FaFacebookF, FaInstagram, FaYoutube, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

const SteelFooter = () => {
    return (
        <footer className="steel-footer">
            <div className="footer-columns">
                <div className="footer-col">
                    <h4>Products</h4>
                    <ul>
                        <li>Stainless Steel Sheets</li>
                        <li>Pipes & Tubes</li>
                        <li>Flanges</li>
                        <li>Rods & Bars</li>
                        <li>Plates & Coils</li>
                        <li>Custom Fabrication</li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>Support</h4>
                    <ul>
                        <li>Contact Support</li>
                        <li>Shipping & Returns</li>
                        <li>Privacy Policy</li>
                        <li>Payment Terms</li>
                        <li>Warranty Info</li>
                        <li>Certifications</li>
                    </ul>
                </div>

                <div className="footer-col">
                    <h4>About Us</h4>
                    <ul>
                        <li>About Shivraj Shinde</li>
                        <li>Our Mission</li>
                        <li>Gallery</li>
                        <li>Factory Tour</li>
                        <li>Reviews</li>
                        <li>FAQs</li>
                    </ul>
                </div>

                <div className="footer-contact">
                    <h4>Contact Us</h4>
                    <p><strong>Phone:</strong> +91-8767191120</p>
                    <p><strong>Email:</strong> <a href="mailto:shivrajshinde394@gmail.com">shivrajshinde394@gmail.com</a></p>
                    <p><strong>Location:</strong> GaneshWadi, Hingoli, Maharashtra - 431513 , India</p>

                    <h4>Follow Us</h4>
                    <div className="footer-socials">
                        <a href="#"><FaFacebookF /></a>
                        <a href="#"><FaInstagram /></a>
                        <a href="#"><FaYoutube /></a>
                        <a href="#"><FaTwitter /></a>
                        <a href="#"><FaLinkedinIn /></a>
                    </div>
                </div>
            </div>

            <div className="footer-bottom">
                <p>© 2025 Shivraj Steel. All rights reserved.</p>
                <p>
                    Designed & Developed by{' '}
                    <a
                        href="https://www.linkedin.com/in/vikas-ranjave-27a9a628a/" // 🔁 Change to your real profile URL
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{ color: '#2d85f0', textDecoration: 'underline' }}
                    >
                        Vikas Ranjave
                    </a>
                </p>

            </div>
        </footer>
    );
};

export default SteelFooter;
