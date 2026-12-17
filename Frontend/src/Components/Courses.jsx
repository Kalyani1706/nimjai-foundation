import React, { useState, useEffect } from 'react';
import '../index.css';
import './Courses.css';
import axios from 'axios';

// Images
import agriculture from '../assets/agriculture.jpg';
import parlour from '../assets/parlour basic-diploma.jpg';
import animationtwo from '../assets/animation 2D.jpg';
import animationthree from '../assets/animation 3D.jpg';
import beauty from '../assets/beautyproducts.jpg';
import cake from '../assets/cakemaking.jpg';
import cookingandbaking from '../assets/cooking and baking.jpg';
import fashion from '../assets/fashion designing.jpg';
import graphics from '../assets/graphics desgining.jpg';
import green from '../assets/greenjob.jpg';
import icecream from '../assets/icecream.jpg';
import interior from '../assets/iterior designing.jpg';
import panchakarma from '../assets/panchakrma.jpg';
import pickle from '../assets/pickle making.jpg';
import softtoys from '../assets/soft toys.jpg';
import spice from '../assets/spice making.jpg';
import ai from '../assets/ai courses.jpg';
import diploma from '../assets/animation diploma.jpg';

// Map filenames from backend → imported assets
const imageMap = {
  'agriculture.jpg': agriculture,
  'parlour basic-diploma.jpg': parlour,
  'animation 2D.jpg': animationtwo,
  'animation 3D.jpg': animationthree,
  'beautyproducts.jpg': beauty,
  'cakemaking.jpg': cake,
  'cooking and baking.jpg': cookingandbaking,
  'fashion designing.jpg': fashion,
  'graphics desgining.jpg': graphics,
  'greenjob.jpg': green,
  'icecream.jpg': icecream,
  'iterior designing.jpg': interior,
  'panchakrma.jpg': panchakarma,
  'pickle making.jpg': pickle,
  'soft toys.jpg': softtoys,
  'spice making.jpg': spice,
  'ai courses.jpg': ai,
  'animation diploma.jpg': diploma
};

// Fallback image if no match found
const fallbackImage = agriculture; // you can change to any default

function Courses() {
  const [filter, setFilter] = useState('all');
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://localhost:5000/api/courses')
      .then(res => {
        if (Array.isArray(res.data) && res.data.length > 0) {
          setCourses(res.data);
        } else {
          console.warn("No courses found from API");
        }
      })
      .catch(err => {
        console.error("Error fetching courses:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  const filteredCourses = courses.filter(course =>
    filter === 'all' || (Array.isArray(course.category) && course.category.includes(filter))
  );

  if (loading) return <div className="loading">Loading courses...</div>;

  return (
    <section className="course-wrapper">
      <header>
        <br/>
        <h1 className="head">Featured Courses</h1>
        <h3 className="sub-head">Practical and job-ready training for Women</h3>
      </header>
      <br/>

      <nav className="filter-buttons">
        {['all', 'tech', 'women', 'culinary', 'farm', 'health'].map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={filter === cat ? 'active' : ''}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}
          </button>
        ))}
      </nav>

      <div className="course-grid">
        {filteredCourses.map((course, idx) => (
          <article key={idx} className="course-card">
            <div className="thumb">
              <img 
                src={imageMap[course.image] || fallbackImage} 
                alt={course.title || "Course"} 
                loading="lazy" 
              />
            </div>
            <h3>{course.title}</h3>
            <p><strong>Duration:</strong> {course.duration}</p>
            {course.eligibility && <p><strong>Eligibility:</strong> {course.eligibility}</p>}
            <p><strong>Highlights:</strong> {course.highlights}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Courses;
