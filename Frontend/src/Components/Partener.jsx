
import React from 'react';
import '../index.css';
import './Partener.css';

import skill from '../assets/skill.png';
import killdev from '../assets/killdev.png';
import mssds from '../assets/mssds.png';
import logo from '../assets/nimjai-logo-final.png';
import vishwakarma from "../assets/vishwakarma.png";

const partners = [
  { src: skill, alt: 'Skill' },
  { src: mssds, alt: 'MSSDS' },
  { src: logo, alt: 'Nimjai' },
  { src: vishwakarma, alt: 'Vishwakarma' },
  { src: killdev, alt: 'Killdev' }, // just to add variety
];

const Partener = () => {
  return (
    <div className="partners">
      <div className="partner-wrapper">
        <div className="partner-track">
          {[...partners, ...partners].map((partner, index) => (
            <div className="partner-item" key={index}>
              <img src={partner.src} alt={partner.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Partener;
