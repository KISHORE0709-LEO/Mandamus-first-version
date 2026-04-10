import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-left">
          <div className="hero-tag">JUDICIAL AI PLATFORM</div>
          <h1 className="hero-headline">
            Justice Delayed<br />
            Is Justice Denied.
          </h1>
          <p className="hero-subheadline">
            55.8 million cases. 324 years to clear the backlog.<br />
            Mandamus gives judges the tools to change that &mdash; today.
          </p>
          <div className="hero-cta-group">
            <button className="btn-primary">Explore the Platform</button>
            <button className="btn-transparent">See How It Works</button>
          </div>
          <div className="hero-stats">
            <div className="stat-pill">
              <span className="stat-number">55.8M</span>
              <span className="stat-label">Pending Cases</span>
            </div>
            <div className="stat-pill">
              <span className="stat-number">324</span>
              <span className="stat-label">Years Backlog</span>
            </div>
            <div className="stat-pill">
              <span className="stat-number">76%</span>
              <span className="stat-label">Undertrial Prisoners</span>
            </div>
          </div>
        </div>
        <div className="hero-right">
          <div className="hero-visual">
            <div className="pulse-ring ring-1"></div>
            <div className="pulse-ring ring-2"></div>
            <div className="pulse-ring ring-3"></div>
            <div className="scales-container">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="scales-svg">
                <path d="M12 2L12 22M12 2L4 6M12 2L20 6M4 6V10C4 12.2091 5.79086 14 8 14C10.2091 14 12 12.2091 12 10V6M20 6V10C20 12.2091 18.2091 14 16 14C13.7909 14 12 12.2091 12 10V6M4 14H20M12 22H6M12 22H18" stroke="var(--primary-red)" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
