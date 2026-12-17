import React from 'react';
import '../index.css'; // Adjust path based on your project
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
  return (
    <>
    <div className="footer">
      <div className="footer-container">
        <div className="footer-col">
          <h3>Nimjai Foundation</h3>
          <p>
            Nimjai Foundation is a Jalgaon-based NGO working to give education and skills to underprivileged girls and youth. We focus on training that helps them earn and be independent.
          </p>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <p><strong>Phone:</strong> +91 97303 48227 / 83083 81172</p>
          <p><strong>Email:</strong> bakshebhushan1@gmail.com</p>
          <p>
            <strong>Address:</strong><br />
            63, Trambak Nagar,<br />
            Mahabal Road, Jalgaon,<br />
            Maharashtra 425001
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="Homepage">Home</Link></li>
            <li><Link to="About">About</Link></li>
            <li><Link to="#">Programs</Link></li>
            <li><Link to="Gallery">Gallery</Link></li>
            <li><Link to="Contact">Contact</Link></li>
            <li><Link to="LoginSignup">Login</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a
              href="https://instagram.com/nimjai_foundation"
              target="_blank"
              rel="noopener noreferrer"
              title="Instagram"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/2111/2111463.png"
                alt="Instagram icon"
                loading="lazy"
              />
            </a>
            <a
              href="https://facebook.com/Nimjaifoundation"
              target="_blank"
              rel="noopener noreferrer"
              title="Facebook"
            >
              <img
                src="https://cdn-icons-png.flaticon.com/512/733/733547.png"
                alt="Facebook icon"
                loading="lazy"
              />
            </a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        &copy; 2015–2025 Nimjai Foundation. All Rights Reserved. | Designed by @kalyani_mohan_chaudhari
      </div>
      </div>
    </>
  );
};

export default Footer;