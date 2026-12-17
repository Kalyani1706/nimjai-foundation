import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

import '../index.css';
import './Nav.css';
import logo from '../assets/nimjai-logo-final.png';

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('auth');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        // ✅ Adjust for backend login response { token, email }
        if (parsed.email) {
          setUser({
            email: parsed.email,
            name: parsed.name || parsed.email.split('@')[0], // fallback to email username
          });
        }
      } catch (err) {
        console.error('Error parsing auth data:', err);
      }
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('auth');
    setUser(null);
    window.location.href = '/';
  };

  const toggleNav = () => setIsOpen(o => !o);

  return (
    <div className="navbar" aria-label="Main navigation">
      <div className="logo">
        <img src={logo} alt="Logo" />
        <span>Nimjai Foundation</span>
      </div>

      <div
        className="menu-toggle"
        aria-label="Menu toggle"
        aria-expanded={isOpen}
        role="button"
        tabIndex={0}
        onClick={toggleNav}
        onKeyDown={(e) => e.key === 'Enter' && toggleNav()}
      >
        <span></span>
        <span></span>
        <span></span>
      </div>

      <nav className={`nav-links ${isOpen ? 'active' : ''}`} aria-label="Site links">
        <Link to="/">Home</Link>
        <Link to="/About">About Us</Link>
        <Link to="/Contact">Contact</Link>
        <Link to="/Gallery">Gallery</Link>

        {user ? (
          <div className="user-badge">
            {/* Circle avatar with initial */}
            <div className="avatar">
              {user.name ? user.name[0].toUpperCase() : user.email[0].toUpperCase()}
            </div>
            <div className="user-info">
              <div className="email">{user.email}</div>
              <div
                className="small-logout"
                onClick={logout}
                style={{ cursor: 'pointer', fontSize: '0.7rem' }}
              >
                Logout
              </div>
            </div>
          </div>
        ) : (
          <Link to="/LoginSignup">Login</Link>
        )}
      </nav>
    </div>
  );
};

export default Nav;
