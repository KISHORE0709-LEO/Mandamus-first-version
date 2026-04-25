import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = ({ onLoginClick, isLoggedIn }) => {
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
          {isLoggedIn ? (
            <>
              <a href="#summariser">Summariser</a>
              <a href="#precedents">Precedent Finder</a>
              <a href="#draft">Draft Generator</a>
              <a href="#scheduler">Scheduler</a>
              <a href="#virtual">Virtual Hearing</a>
            </>
          ) : (
            <>
              <a href="#home">Home</a>
              <a href="#how-it-works">How it works</a>
              <a href="#about-us">About us</a>
            </>
          )}
        </div>
      </div>

      <div className="nav-actions">
        {isLoggedIn ? (
          <div className="user-profile">
            <div className="user-avatar">J</div>
            <span className="user-name">Justice Rao</span>
          </div>
        ) : (
          <button className="btn-primary" style={{ borderRadius: '24px' }} onClick={onLoginClick}>Sign In</button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
