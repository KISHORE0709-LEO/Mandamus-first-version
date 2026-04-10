import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-left">
            <div className="footer-logo">
              <svg className="footer-logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L12 22M12 2L4 6M12 2L20 6M4 6V10C4 12.2091 5.79086 14 8 14C10.2091 14 12 12.2091 12 10V6M20 6V10C20 12.2091 18.2091 14 16 14C13.7909 14 12 12.2091 12 10V6M4 14H20M12 22H6M12 22H18" stroke="var(--primary-red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="footer-logo-text">MANDAMUS</span>
            </div>
            <p className="footer-tagline">Justice, Accelerated.</p>
          </div>
          
          <div className="footer-center">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#tech-stack">Tech Stack</a>
            <a href="#about">About</a>
          </div>
          
          <div className="footer-right">
            Built for HackBricks 2026<br/>
            Team Kalki<br/>
            Manipal Institute of Technology
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>Mandamus is a decision-support tool. All judgements require mandatory human judicial review and approval.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
