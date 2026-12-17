
import React, { useEffect, useState } from 'react';
import './Us.css';
import '../index.css';

import shital from '../assets/shital.png';
import nimjai from '../assets/nimjai.jpg';
import bhushan from '../assets/bhushan.png';

const Us = () => {
  // State to track the numbers in the impact status section
  const [students, setStudents] = useState(0);
  const [courses, setCourses] = useState(0);
  const [centers, setCenters] = useState(0);
  const [volunteers, setVolunteers] = useState(0);

  // Impact counters data
  const stats = {
    students: 1350,
    courses: 15,
    centers: 5,
    volunteers: 47,
  };

  // Function to animate counters
  const animateCounter = (target, setter) => {
    let current = 0;
    const increment = Math.ceil(target / 50);
    const timer = setInterval(() => {
      if (current >= target) {
        setter(target);
        clearInterval(timer);
      } else {
        current += increment;
        if (current > target) current = target;
        setter(current);
      }
    }, 35);
  };

  // UseEffect to trigger the counter animations when the component is loaded
  useEffect(() => {
    animateCounter(stats.students, setStudents);
    animateCounter(stats.courses, setCourses);
    animateCounter(stats.centers, setCenters);
    animateCounter(stats.volunteers, setVolunteers);
  }, []);

  return (
    <div id="main-content">
      <div className="subhero">
        <img src={nimjai} aria-label="Hero banner" id="img" />
        <div className="subhero-overlay" aria-hidden="true"></div>
        <div className="subhero-content">
          <br />
        </div>
        <br/><br/>
      </div>
      <div className="card" aria-label="Our journey">
        <h2>Our Journey</h2>
        <p className="text">
          Founded in 2015, the Nimjai Foundation began with a small group of passionate individuals committed to uplifting underprivileged girls through education and skill training. Starting from a single classroom in Maharashtra, we have now expanded into a network of training centers offering diverse vocational courses to hundreds of women across multiple regions. Our goal remains simple: build a self-sustained community where women are empowered, confident, and financially independent.
        </p>
      </div>

      <div className="card" aria-label="Founder's message">
        <h2>Secretary of Nimjai Foundation</h2>


        <div className="founder-block">
          <div className="founder-photo">
            <img src={bhushan} alt="photo of bhushan bakshe" />
          </div>
          <div className="founder-text">
            <strong>Mr.Bhushan Bakshe</strong>
            <em>Managing Director</em>
            <div className="quote">
              “Every girl deserves an opportunity to shine. At Nimjai Foundation, we believe in empowering through education, nurturing talent, and building confidence in every woman we touch.”
            </div>
          </div>
        </div>

        <br/><br/>

        <div className="founder-block">
          <div className="founder-photo">
            <img src={shital} alt="Photo of Mrs. Shital Bakshe" /> {/* Correct image usage */}
          </div>
          <div className="founder-text">
            <strong>Mrs. Shital Bakshe</strong>
            <em>Deputy Managing Director</em>
            <div className="quote">
              "Every course we offer is not just about training — it is about instilling self-belief, nurturing creativity, and opening doors to independence. We have seen young women who once doubted their abilities now running their own businesses, securing employment, and becoming role models for others in their communities."
            </div>
          </div>
        </div>
      </div>

      <div className="card" aria-label="Awards and recognition">
        <h2>Awards &amp; Recognition</h2>
        <ul className="list">
          <li>State Women Empowerment Award – 2019</li>
          <li>Best NGO in Skill Development – 2021</li>
          <li>Partnered with Maharashtra Vocational Education Board – 2022</li>
          <li>Recognized by Local Municipal Corporation for Outstanding Social Service</li>
        </ul>
      </div>

      <div className="card" aria-label="Impact status">
        <h2>Impact Status</h2>
        <div className="stats">
          <div className="box">
            <h3 id="students">{students}</h3>
            <p>Students Trained</p>
          </div>
          <div className="box">
            <h3 id="courses">{courses}</h3>
            <p>Courses Offered</p>
          </div>
          <div className="box">
            <h3 id="centers">{centers}</h3>
            <p>Centers Established</p>
          </div>
          <div className="box">
            <h3 id="volunteers">{volunteers}</h3>
            <p>Active Volunteers</p>
          </div>
        </div>
      </div>

    </div>
  );
};

export default Us;

