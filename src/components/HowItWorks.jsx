import React from 'react';
import './HowItWorks.css';

const HowItWorks = () => {
  return (
    <section className="how-it-works-section" id="how-it-works">
      <div className="section-padding">
        <div className="hiw-header">
          <h2 className="hiw-headline">How Mandamus Works</h2>
          <p className="hiw-subtitle">Four stages. From raw case data to judge-approved output.</p>
        </div>
        
        <div className="hiw-flow">
          <div className="hiw-line"></div>
          
          <div className="hiw-step">
            <div className="step-circle">1</div>
            <h4 className="step-title">Ingest</h4>
            <p className="step-desc">Case files ingested via Auto Loader into Delta Lake. OCR converts scanned PDFs.</p>
          </div>
          
          <div className="hiw-step">
            <div className="step-circle">2</div>
            <h4 className="step-title">Analyse</h4>
            <p className="step-desc">NLP summarises documents. Vector embeddings retrieve similar precedents.</p>
          </div>
          
          <div className="hiw-step">
            <div className="step-circle">3</div>
            <h4 className="step-title">Generate</h4>
            <p className="step-desc">RAG pipeline produces structured draft with confidence score and citations.</p>
          </div>
          
          <div className="hiw-step">
            <div className="step-circle">4</div>
            <h4 className="step-title">Review</h4>
            <p className="step-desc">Judge reviews, edits, approves. Immutable audit trail logged. Nothing approved without human sign-off.</p>
          </div>
        </div>

        <div className="hiw-disclaimer">
          Mandamus is not an AI judge. Every output is a starting point.<br/> The judge remains fully in control.
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
