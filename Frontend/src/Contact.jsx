
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import "./index.css";  // Correct path from src/Pages/Homepage.jsx to src/index.css
  
import Nav from './Components/Nav';
import Head from './Components/Head';
import Address from './Components/Address';
import Footerall from './Components/Footerall';

function Contact() {
  return (
    <div>
      <Nav/>
      <Head/>
      <Address/>
      <Footerall/>
    </div>
  );
}
export default Contact;
