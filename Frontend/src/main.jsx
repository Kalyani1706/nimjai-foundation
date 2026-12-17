
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import "./index.css";  // Correct path from src/Pages/Homepage.jsx to src/index.css
import CourseRegistration from './Components/CourseRegistration.jsx';
import Volunteering from './Components/Volunteering.jsx';
import Dash from './Dash.jsx';


ReactDOM.createRoot(document.getElementById('root')).render(
  <Router>
    <Routes>
      <Route path="*" element={<App />} />
      <Route path="/App" element={<App />} />
      <Route path="CourseRegistration" element={<CourseRegistration />} />
      <Route path="Volunteering"element={<Volunteering/>} />
      <Route path="dashboard" element={<Dash/>}  />

    </Routes>
  </Router>

);
