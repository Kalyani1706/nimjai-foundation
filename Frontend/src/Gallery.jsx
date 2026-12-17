import React from 'react';
import { Routes, Route } from 'react-router-dom';
import "./index.css";  


import Nav from './Components/Nav';
import Photo from './Components/Photo';

import Footerall from './Components/Footerall';

function Gallery() {
  return (
    <div>
      <Nav/>
      <Photo/>
  
    </div>
  );
}
export default Gallery;
