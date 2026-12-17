import React, { useState } from 'react';
import '../index.css';
import './Testimonials.css';

import Pooja from "../assets/Pooja.jpg";
import Chetna from "../assets/Chetna.jpg";
import photoone from "../assets/anshu.jpeg";
import Divya from "../assets/Divya.jpg";

const testimonials = [
  {
    name: "Laxmi Kolte",
    image: photoone,
    quote: "Joining the Fashion Designing course gave me confidence and now I run my own boutique. Thank you Nimjai Foundation!"
  },
  {
    name: "Divya Patil",
    image: Divya,
    quote: "The parlour training helped me start working independently. The trainers were really supportive and skilled."
  },
  {
    name: "Pooja Sharma",
    image: Pooja,
    quote: "From learning graphics design to freelancing online, this foundation changed my life and career path."
  },
  {
    name: "Chetna Patil",
    image: Chetna,
    quote: "I never thought I could learn animation. Nimjai made it easy, fun and now I’m working in a studio!"
  }
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true); // for fade animation

  const t = testimonials[index];

  function change(step) {
    setAnimate(false); // trigger fade-out
    setTimeout(() => {
      setIndex(prev => {
        let nxt = prev + step;
        if (nxt >= testimonials.length) nxt = 0;
        if (nxt < 0) nxt = testimonials.length - 1;
        return nxt;
      });
      setAnimate(true); // trigger fade-in
    }, 250); // duration of fade-out
  }

  return (
    <section id="testimonials" className="container">
      <h2>What Our Students Say</h2>
      <div className="testimonial-container">
        <div className="nav-controls">
          <button className="prev" aria-label="Previous testimonial" onClick={() => change(-1)}>❮</button>
        </div>
        <div
          className={`testimonial ${animate ? 'fade-in' : 'fade-out'}`}
          aria-live="polite"
        >
          <img src={t.image} alt={`Photo of ${t.name}`} loading="lazy" />
          <h4>{t.name}</h4>
          <p>"{t.quote}"</p>
        </div>
        <div className="nav-controls">
          <button className="next" aria-label="Next testimonial" onClick={() => change(1)}>❯</button>
        </div>
      </div>
    </section>
  );
}
