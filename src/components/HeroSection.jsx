import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="dynamic-bg">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        <div className="grid-overlay"></div>
      </div>
      
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-tag">JUDICIAL AI PLATFORM</div>
          <h1 className="hero-headline">
            Justice Delayed<br />
            Is Justice Denied.
          </h1>
          <p className="hero-subheadline">
            Mandamus gives judges the tools to change that &mdash; today.
          </p>
          <div className="hero-cta-group">
            <button className="btn-primary" style={{ borderRadius: '24px' }}>Explore the Platform</button>
            <button className="btn-transparent" style={{ borderRadius: '24px' }}>See How It Works</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
