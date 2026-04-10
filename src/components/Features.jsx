import React from 'react';
import './Features.css';

const Features = () => {
  return (
    <section className="features-section" id="features">
      <div className="features-header">
        <div className="section-label">PLATFORM FEATURES</div>
        <h2 className="features-headline">Five Systems. One Mission.</h2>
        <p className="features-subtitle">Every feature is built to reduce judge workload while keeping the judge fully in control.</p>
      </div>

      {/* Feature 1: Smart Case Summariser */}
      <div className="feature-block">
        <div className="feature-content">
          <div className="feature-tag">FEATURE 01</div>
          <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            <path d="M11 8v2"></path>
            <path d="M10 10h2"></path>
          </svg>
          <h3 className="feature-title">Smart Case Summariser</h3>
          <p className="feature-desc">
            500 pages of case documents &mdash; charge sheets, FIRs, witness statements &mdash; condensed into a clean 1-page brief in under 60 seconds. Powered by OCR + BART/Pegasus NLP models. Judges arrive at hearings fully prepared.
          </p>
        </div>
        <div className="feature-visual auto-right">
          <div className="mockup-card">
            <div className="mockup-header">
              <span className="case-id">Case #2024-CR-4871</span>
              <span className="badge-green">Summary Ready</span>
            </div>
            <div className="mockup-progress">
              <span className="progress-text">Summarising...</span>
              <div className="progress-bar">
                <div className="progress-fill" style={{width: '87%'}}></div>
              </div>
            </div>
            <div className="mockup-fields">
              <div className="field-group">
                <div className="field-label">Parties:</div>
                <div className="field-placeholder short"></div>
              </div>
              <div className="field-group">
                <div className="field-label">Key Facts:</div>
                <div className="field-placeholder long"></div>
                <div className="field-placeholder medium"></div>
              </div>
              <div className="field-group">
                <div className="field-label">Legal Questions:</div>
                <div className="field-placeholder medium"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature 2: Intelligent Precedent Finder */}
      <div className="feature-block reverse">
        <div className="feature-content">
          <div className="feature-tag">FEATURE 02</div>
          <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="18" cy="5" r="3"></circle>
            <circle cx="6" cy="12" r="3"></circle>
            <circle cx="18" cy="19" r="3"></circle>
            <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"></line>
            <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"></line>
          </svg>
          <h3 className="feature-title">Intelligent Precedent Finder</h3>
          <p className="feature-desc">
            Semantic vector search across lakhs of Indian judgements using Sentence Transformers. Surfaces the top 5 most relevant past cases in under 15 seconds &mdash; with similarity scores and outcome summaries.
          </p>
        </div>
        <div className="feature-visual">
           <div className="mockup-list">
             <div className="mockup-list-item">
               <div className="mockup-list-left">
                 <span className="case-name">State vs. Sharma (2018)</span>
                 <span className="similarity-score">94% match</span>
               </div>
               <span className="pill-convicted">Convicted</span>
             </div>
             <div className="mockup-list-item">
               <div className="mockup-list-left">
                 <span className="case-name">Rao vs. Union of India (2012)</span>
                 <span className="similarity-score">89% match</span>
               </div>
               <span className="pill-acquitted">Acquitted</span>
             </div>
             <div className="mockup-list-item">
               <div className="mockup-list-left">
                 <span className="case-name">Gupta Properties C.A. (2021)</span>
                 <span className="similarity-score">82% match</span>
               </div>
               <span className="pill-convicted">Convicted</span>
             </div>
           </div>
        </div>
      </div>

      {/* Feature 3: Judgement Draft Generator */}
      <div className="feature-block">
        <div className="feature-content">
          <div className="feature-tag">FEATURE 03</div>
          <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20h9"></path>
            <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
          </svg>
          <h3 className="feature-title">Judgement Draft Generator</h3>
          <p className="feature-desc">
            RAG pipeline combines the case summary, retrieved precedents, and IPC/CrPC sections to generate a fully structured judgement draft. Facts &rarr; Arguments &rarr; Legal Analysis &rarr; Order. Drafting time reduced by 80%. Every AI reasoning step is logged and visible.
          </p>
        </div>
        <div className="feature-visual auto-right">
          <div className="mockup-editor">
            <div className="editor-banner">AI Draft &mdash; Pending Judge Review</div>
            <div className="editor-content">
                <div className="editor-section">I. FACTS OF THE CASE</div>
                <div className="editor-lines">
                   <div className="editor-line"></div>
                   <div className="editor-line short"></div>
                </div>
                <div className="editor-section">II. ARGUMENTS</div>
                <div className="editor-lines">
                   <div className="editor-line"></div>
                </div>
                <div className="editor-section">III. LEGAL ANALYSIS</div>
                <div className="editor-lines">
                   <div className="editor-line"></div>
                </div>
                <div className="editor-section">IV. ORDER</div>
                <div className="editor-lines">
                   <div className="editor-line medium"></div>
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature 4: Smart Hearing Scheduler */}
      <div className="feature-block reverse">
        <div className="feature-content">
          <div className="feature-tag">FEATURE 04</div>
          <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
          <h3 className="feature-title">Smart Hearing Scheduler</h3>
          <p className="feature-desc">
            Analyses case readiness using NJDG data. Checks document completeness, party notifications, and pending requirements. Schedules hearings only when a case is 100% ready. Eliminates unnecessary adjournments automatically.
          </p>
        </div>
        <div className="feature-visual">
          <div className="mockup-calendar">
            <div className="calendar-dates">
              <div className="calendar-date not-ready">
                <span className="c-date">12 Oct</span>
                <span className="c-status">NOT READY</span>
              </div>
              <div className="calendar-date ready">
                <span className="c-date">21 Nov</span>
                <span className="c-status">SCHEDULED ✓</span>
              </div>
            </div>
            <div className="calendar-checklist">
               <div className="checklist-item checked">✓ Documents filed</div>
               <div className="checklist-item checked">✓ Parties notified</div>
               <div className="checklist-item pending">✗ Advocate confirmation pending</div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature 5: Secure Virtual Hearing */}
      <div className="feature-block">
        <div className="feature-content">
          <div className="feature-tag">FEATURE 05</div>
          <svg className="feature-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          </svg>
          <h3 className="feature-title">Secure Virtual Hearing + Biometric Verification</h3>
          <p className="feature-desc">
            Full virtual courtroom with facial recognition and voice biometric verification before entry. AI liveness detection prevents spoofing. WebRTC-powered secure video. All session logs stored immutably in Delta Lake.
          </p>
        </div>
        <div className="feature-visual auto-right">
          <div className="mockup-video-grid">
            <div className="video-tiles">
               <div className="video-tile">
                 <div className="video-placeholder">Judge</div>
               </div>
               <div className="video-tile">
                 <div className="video-badge verified">VERIFIED ✓</div>
                 <div className="video-placeholder">Counsel A</div>
               </div>
               <div className="video-tile">
                 <div className="video-badge verifying">
                    <span className="spinner"></span> Verifying...
                 </div>
                 <div className="video-placeholder">Counsel B</div>
               </div>
               <div className="video-tile">
                 <div className="video-placeholder">Witness</div>
               </div>
            </div>
            <div className="video-footer">Session Secured · AES-256 Encrypted</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;
