import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css'; // Optional, if you have styles

const HeroSection = () => {
  return (
    <div id="main">
      <section className="realhero">
        <h1>Empowering Womens Through Skill-Based Education</h1>
        <br/>
        <p className="typing-text">
          At Nimjai Foundation, we transform lives with training that gives real jobs and confidence.<br></br>
          Girls and youth learn skills that help them earn and grow.
        </p>
        <div className="cta-buttons">
          <Link to="/CourseRegistration">
            <button className="btn-home">Join a Course</button>
          </Link>
          <Link to="/Volunteering">
            <button className="btn-home">Volunteer Us</button>
          </Link>
          
        </div>
      </section>
    </div>
  );
};

export default HeroSection;
