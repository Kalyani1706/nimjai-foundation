import React from 'react';
import { Routes, Route } from 'react-router-dom';
import "./index.css";  // Correct path from src/Pages/Homepage.jsx to src/index.css

import Nav from './Components/Nav';
import Footer from './Components/Footer';
import Partener from './Components/Partener';
import Hero from './Components/Hero';
import Courses from './Components/Courses';
import Testimonials from './Components/Testimonials';


function Homepage() {
  return (
    <div>
      
      <Nav/>
      <Partener/>
      <Hero/>
      <Courses/>
      <Testimonials/>
      <Footer/>
    </div>
  );
}
export default Homepage;
