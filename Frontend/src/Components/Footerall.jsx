import React from 'react';
import './Footerall.css';

const Footerall = () => {
  return (
    <div className="footerall" aria-label="Site footer">
      <p>
        <strong>Nimjai Foundation</strong> &copy; 2025 | All Rights Reserved
      </p>
      
      <p>
        Contact: <a href="mailto:nimjaifoundation@gmail.com">nimjaifoundation@gmail.com</a> | 📞 +91-9876543210
      </p>
      <div className="social">
        <span>Follow us on</span>
        <a href="https://instagram.com/nimjai_foundation" aria-label="Instagram">
          Instagram
        </a> |
        <a href="https://facebook.com/Nimjaifoundation" aria-label="Facebook">
          Facebook
        </a>
      </div>
    </div>
  );
};

export default Footerall;
