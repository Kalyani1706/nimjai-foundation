import React from 'react';
import { Routes, Route } from 'react-router-dom';
import '../index.css';

import Nav from './Components/Nav';
import CourseRegistration from './Components/CourseRegistration';


function Registration() {
  return (
    <div>
      <Nav />
      <CourseRegistration/>
     
    </div>
  );
}

export default Registration;
