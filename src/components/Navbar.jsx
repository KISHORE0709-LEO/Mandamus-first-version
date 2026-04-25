import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ onLoginClick }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar-wrapper ${scrolled ? 'navbar-scrolled' : ''}`}>
      <div className="logo-container">
        <img src="/Logo.png" alt="Mandamus Logo" className="logo-icon" />
        <span className="logo-text">MANDAMUS</span>
      </div>

      <div className="nav-capsule">
        <div className="nav-links">
          <a href="#features">Summariser</a>
          <a href="#features">Precedent Finder</a>
          <a href="#features">Draft Generator</a>
          <a href="#features">Scheduler</a>
          <a href="#features">Virtual Hearing</a>
        </div>
      </div>

      <div className="nav-actions">
        <button className="btn-primary" style={{ borderRadius: '24px' }} onClick={onLoginClick}>Sign In</button>
      </div>
    </nav>
  );
};

export default Navbar;
