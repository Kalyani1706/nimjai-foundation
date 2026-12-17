import React from 'react';
import { Routes, Route } from 'react-router-dom';
import "./index.css";  // Correct path from src/Pages/Homepage.jsx to src/index.css
  
import Login from './Components/Login';

function LoginSignup() {
  return (
    <div>
        <Login/>
    </div>
  );
}
export default LoginSignup;
