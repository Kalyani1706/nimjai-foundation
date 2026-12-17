import React, { useState } from 'react';

import '../index.css'; // Adjust path based on your project
import { Link } from 'react-router-dom';
import './Img.css';
import  Nimjai from '../assets/nimjai.jpg'; 

const Img = () => {
  return (
    <div className="hero" aria-label="Hero banner">
      <div className="hero-overlay" aria-hidden="true"></div>
      <div className="hero-content">
        {/* You can add any content here, like a heading or image */}
      </div>
    </div>
  );
};

export default Img;
