import React from 'react';
import './HowItWorks.css';
import RevealOnScroll from './RevealOnScroll';

const HowItWorks = () => {
  return (
    <section className="how-it-works-section" id="how-it-works">
      <div className="section-padding">
        <RevealOnScroll className="fade-in">
          <div className="hiw-header">
            <div className="section-label">A FRIENDLY GUIDE</div>
            <h2 className="hiw-headline">How Your Day Changes with Mandamus</h2>
            <p className="hiw-subtitle">
              Imagine having a legal expert friend who works 24/7, reads thousands of pages in seconds, 
              and prepares everything for you before you even step into court.
            </p>
          </div>
        </RevealOnScroll>

        <div className="guide-container">
          <RevealOnScroll className="fade-in" delay={100}>
            <div className="guide-step">
              <div className="guide-visual">
                <div className="guide-icon-wrapper">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M13.8 12H3"/>
                  </svg>
                </div>
                <div className="guide-connector"></div>
              </div>
              <div className="guide-content">
                <h3 className="guide-title">1. Log In to Your Command Center</h3>
                <p className="guide-text">
                  Once you sign in, you're not just looking at a dashboard; you're looking at your 
                  entire caseload, neatly organized. No more digging through physical files or 
                  messy folders. Everything is right where you need it.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="fade-in" delay={200}>
            <div className="guide-step">
              <div className="guide-visual">
                <div className="guide-icon-wrapper secondary">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>
                  </svg>
                </div>
                <div className="guide-connector"></div>
              </div>
              <div className="guide-content">
                <h3 className="guide-title">2. Meet Your "Summariser"</h3>
                <p className="guide-text">
                  Got a 500-page case file? Just click "Summarise". In seconds, your AI friend 
                  gives you a 1-page brief. It highlights the parties involved, the key facts, 
                  and the legal questions you need to answer. It's like having the "CliffNotes" 
                  for every case.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="fade-in" delay={300}>
            <div className="guide-step">
              <div className="guide-visual">
                <div className="guide-icon-wrapper accent">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"/>
                    <line x1="21" y1="21" x2="16.65" y2="16.65"/>
                  </svg>
                </div>
                <div className="guide-connector"></div>
              </div>
              <div className="guide-content">
                <h3 className="guide-title">3. Find The Perfect Match</h3>
                <p className="guide-text">
                  Need to find similar past cases? Our "Precedent Finder" searches through 
                  millions of judgments. It doesn't just look for words; it understands the 
                  *logic* of your case and finds the most relevant examples to help you decide.
                </p>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll className="fade-in" delay={400}>
            <div className="guide-step">
              <div className="guide-visual">
                <div className="guide-icon-wrapper success">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M12 20h9"/>
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"/>
                  </svg>
                </div>
              </div>
              <div className="guide-content">
                <h3 className="guide-title">4. Drafting Made Easy</h3>
                <p className="guide-text">
                  Finally, the "Draft Generator" takes everything—the facts, the precedents, 
                  and the laws—and creates a structured judgment draft for you. You aren't 
                  starting from a blank page anymore. You review it, make your changes, 
                  and sign off. You stay the judge; we just give you the head start.
                </p>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
