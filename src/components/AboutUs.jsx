import React from 'react';
import './AboutUs.css';
import RevealOnScroll from './RevealOnScroll';

const AboutUs = () => {
  return (
    <section className="about-us-section" id="about-us">
      <div className="section-padding">
        <RevealOnScroll className="fade-in">
          <div className="about-header">
            <div className="section-label">OUR MISSION</div>
            <h2 className="about-headline">Justice for 1.4 Billion People</h2>
            <p className="about-subtitle">
              Mandamus was born out of a simple realization: technology can't replace judges, 
              but it can liberate them from the administrative burden that slows down the wheels of justice.
            </p>
          </div>
        </RevealOnScroll>

        <div className="about-grid">
          <RevealOnScroll className="slide-left" delay={100}>
            <div className="about-card">
              <div className="about-card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <h3 className="card-title">Ethical AI</h3>
              <p className="card-text">
                Every AI suggestion is anchored in verifiable case law. Our "Human-in-the-loop" 
                architecture ensures no decision is ever made without judicial oversight.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="slide-up" delay={200}>
            <div className="about-card highlighted">
              <div className="about-card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="8" x2="12" y2="16"/>
                  <line x1="8" y1="12" x2="16" y2="12"/>
                </svg>
              </div>
              <h3 className="card-title">Courtroom Ready</h3>
              <p className="card-text">
                Built to handle the complexity of the Indian legal system, from multi-lingual 
                FIRs to complex civil litigation precedents.
              </p>
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="slide-right" delay={300}>
            <div className="about-card">
              <div className="about-card-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
                  <circle cx="9" cy="7" r="4"/>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <h3 className="card-title">Team Kalki</h3>
              <p className="card-text">
                A multidisciplinary team of engineers and legal experts from MIT, dedicated 
                to solving the world's largest judicial backlog.
              </p>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
