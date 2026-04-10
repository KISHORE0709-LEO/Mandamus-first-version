import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer-section">
      <div className="footer-container">
        
        <div className="footer-grid">
          
          <div className="footer-brand-col">
            <div className="footer-logo">
              <svg className="footer-logo-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L12 22M12 2L4 6M12 2L20 6M4 6V10C4 12.2091 5.79086 14 8 14C10.2091 14 12 12.2091 12 10V6M20 6V10C20 12.2091 18.2091 14 16 14C13.7909 14 12 12.2091 12 10V6M4 14H20M12 22H6M12 22H18" stroke="var(--primary-red)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <span className="footer-logo-text">MANDAMUS</span>
            </div>
            <p className="footer-desc">
              AI-powered judicial assistance platform solving the court backlog crisis. Enhancing the rule of law through technology.
            </p>
            <div className="footer-hackathon-credits">
              <span className="credit-badge">Built for HackBricks 2026</span>
              <span className="credit-team">Team Kalki &middot; MIT</span>
            </div>
          </div>
          
          <div className="footer-links-col">
            <h4 className="footer-heading">Platform</h4>
            <a href="#features">Smart Summariser</a>
            <a href="#features">Precedent Finder</a>
            <a href="#features">Draft Generator</a>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-heading">Systems</h4>
            <a href="#how-it-works">How It Works</a>
            <a href="#features">Hearing Scheduler</a>
            <a href="#features">Virtual Courtroom</a>
          </div>

          <div className="footer-links-col">
            <h4 className="footer-heading">Legal</h4>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#ethics">AI Ethics Framework</a>
          </div>

        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Mandamus. Mandamus is a decision-support tool. All judgements require mandatory human judicial review and approval. AI assists &mdash; judges decide.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
