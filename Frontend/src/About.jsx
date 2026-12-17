
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import "./index.css";  // Correct path from src/Pages/Homepage.jsx to src/index.css
  
import Nav from './Components/Nav';
import Us from './Components/us';
import Footerall from './Components/Footerall';

function About() {
  return (
    <div>
      <Nav/>
      <Us/>
      <Footerall/>
    </div>
  );
}
export default About;

