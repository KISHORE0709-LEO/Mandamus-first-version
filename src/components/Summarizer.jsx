import React, { useState } from 'react';
import { 
  FileUp, 
  Cpu, 
  ShieldCheck, 
  CheckCircle2, 
  Search, 
  FileText, 
  ExternalLink,
  ChevronRight,
  Download,
  Share2
} from 'lucide-react';
import './Summarizer.css';

const Summarizer = () => {
  const [isScanning, setIsScanning] = useState(false);
  const [showResults, setShowResults] = useState(true); // Default true to show the design

  return (
    <div className="summarizer-wrapper">
      {/* Header Section */}
      <div className="neural-header">
        <div className="header-left">
          <h1 className="neural-title">NEURAL_INGEST</h1>
          <p className="neural-subtitle">ASYNCHRONOUS DEEP-PARSING PROTOCOL V4.02 — UPLOAD CASE FILES FOR MULTI-LAYERED ANALYSIS.</p>
        </div>
        <div className="header-right">
          <div className="brain-icon-wrapper">
            <Cpu size={32} className="neural-icon-main" />
          </div>
        </div>
      </div>

      {/* Ingest Control Area */}
      <div className="ingest-grid">
        <div className="dropzone-card">
          <div className="dropzone-content">
            <FileUp size={40} className="drop-icon" />
            <p>DROP PDF OR TEXT STREAM</p>
          </div>
        </div>
        
        <div className="metrics-column">
          <div className="metric-card">
            <span className="metric-label">CURRENT_BATCH_SIZE</span>
            <div className="metric-value">0.00 KB</div>
          </div>
          <button className="initialize-btn" onClick={() => setIsScanning(true)}>
            INITIALIZE SCAN
          </button>
        </div>
      </div>

      {/* Analysis Results (The core of the design) */}
      <div className="analysis-layout">
        <div className="main-report">
          {/* Case Header */}
          <div className="case-header">
            <div className="tag-row">
              <span className="case-tag red">CRIMINAL_PETITION</span>
              <span className="case-tag outline">UNDERTRIAL_PRIORITY</span>
            </div>
            <h2 className="case-title">STATE VS. MALHOTRA</h2>
            <div className="case-meta">
              <span>CASE_ID: ND-2024-991A</span>
              <span>JURISDICTION: DELHI HIGH COURT</span>
              <span>FILING: 12-OCT-2021</span>
            </div>
            <div className="pending-status">
              PENDING_DURATION: 3 YEARS
            </div>
          </div>

          <div className="party-grid">
            <div className="party-card">
              <span className="party-label">PETITIONER (THE STATE)</span>
              <h4 className="party-name">Adv. General Rajesh Shirodkar</h4>
              <p className="party-detail">DEPT OF HOME AFFAIRS</p>
            </div>
            <div className="party-card">
              <span className="party-label">RESPONDENT (ACCUSED)</span>
              <h4 className="party-name">Anish Malhotra s/o V.K. Malhotra</h4>
              <p className="party-detail">COUNSEL: S. CHATTERJEE & ASSOCIATES</p>
            </div>
          </div>

          <section className="analysis-section">
            <h3 className="section-title">KEY FACTS ANALYSIS</h3>
            <div className="fact-item">
              <span className="fact-num">01</span>
              <p>Incident occurred on 14th August at 23:45 IST. Primary allegation involves unauthorized data egress from a restricted judicial server node.</p>
            </div>
            <div className="fact-item">
              <span className="fact-num">02</span>
              <p>Defendant was apprehended at Terminal 3 (IGI) with two hardware tokens matching the decryption signature of the State Archives.</p>
            </div>
            <div className="fact-item">
              <span className="fact-num">03</span>
              <p>Interrogation reports suggest a third-party financier, currently tagged as "UNIDENTIFIED_ENTITY_B".</p>
            </div>
          </section>

          <section className="analysis-section">
            <h3 className="section-title">CORE LEGAL QUESTIONS</h3>
            <ul className="legal-list">
              <li>Does the possession of encrypted hardware constitute 'Theft' under IPC Section 378?</li>
              <li>Applicability of Section 66 of IT Act in cases of 'Intent to Disclose' without actual data transmission.</li>
              <li>Validity of digital warrants issued post-apprehension under CrPC 165.</li>
            </ul>
          </section>

          <section className="analysis-section">
            <h3 className="section-title">FLAGGED STATUTES (IPC/CRPC)</h3>
            <div className="statute-grid">
              <div className="statute-card">
                <span className="stat-code">IPC SECTION 378</span>
                <p>Theft - Dishonest intention to take any movable property out of the possession of any person.</p>
              </div>
              <div className="statute-card">
                <span className="stat-code">IPC SECTION 403</span>
                <p>Dishonest misappropriation of property - Converting property to own use.</p>
              </div>
              <div className="statute-card">
                <span className="stat-code">CrPC SECTION 165</span>
                <p>Search by police officer - Grounds for warrantless searches under urgent necessity.</p>
              </div>
              <div className="statute-card">
                <span className="stat-code">IT ACT 66E</span>
                <p>Punishment for violation of privacy - Transmitting or publishing private area images.</p>
              </div>
            </div>
          </section>

          <button className="precedent-cta">
            <Search size={18} />
            <div className="cta-content">
              <span className="cta-main">SEND TO PRECEDENT FINDER</span>
              <span className="cta-sub">EXECUTE NEURAL DEEP-SEARCH FOR SIMILAR LEGAL PRECEDENTS</span>
            </div>
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="side-panel">
          <div className="panel-card confidence-box">
            <span className="panel-label">CONFIDENCE SCORE</span>
            <div className="radial-progress">
              <div className="inner-circle">
                <span className="score-num">92%</span>
                <span className="score-sub">VERIFIED</span>
              </div>
            </div>
            <p className="panel-desc">NEURAL SUMMARY ACCURACY BASED ON CROSS-REFERENCED PRECEDENT CLUSTERS.</p>
          </div>

          <div className="panel-card evidence-box">
            <span className="panel-label">EVIDENCE METADATA</span>
            <div className="evidence-list">
              <div className="evidence-item">
                <div className="ev-info">
                  <span className="ev-name">CCTV_FOOTAGE_T3</span>
                  <span className="ev-hash">SHA-256: 8e158a41888177dad4f7b4a8</span>
                </div>
                <CheckCircle2 size={14} className="ev-status" />
              </div>
              <div className="evidence-item">
                <div className="ev-info">
                  <span className="ev-name">LOG_EXTRACT_S1</span>
                  <span className="ev-hash">SHA-256: b887825f3f3aa89bcb61f1f1</span>
                </div>
                <CheckCircle2 size={14} className="ev-status" />
              </div>
              <div className="evidence-item">
                <div className="ev-info">
                  <span className="ev-name">TOKEN_PHYSICAL_IMG</span>
                  <span className="ev-hash">SHA-256: 93888543d888f7dad5b9983</span>
                </div>
                <CheckCircle2 size={14} className="ev-status" />
              </div>
            </div>
          </div>

          <div className="panel-actions">
            <button className="panel-btn secondary">
              <Download size={16} /> DOWNLOAD CASE ABSTRACT (PDF)
            </button>
            <button className="panel-btn outline">
              SHARE WITH LEGAL TEAM
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Summarizer;
