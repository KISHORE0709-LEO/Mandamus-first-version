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
        <svg className="logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2L12 22M12 2L4 6M12 2L20 6M4 6V10C4 12.2091 5.79086 14 8 14C10.2091 14 12 12.2091 12 10V6M20 6V10C20 12.2091 18.2091 14 16 14C13.7909 14 12 12.2091 12 10V6M4 14H20M12 22H6M12 22H18" stroke="var(--primary-red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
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
