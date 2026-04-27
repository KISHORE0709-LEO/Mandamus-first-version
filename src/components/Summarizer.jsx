import React, { useState, useEffect, useRef } from 'react';
import { FileUp, CheckCircle2, Search, ChevronRight, Download, Edit3, ThumbsUp, RotateCcw, FileText, Save, ArrowRight, X } from 'lucide-react';
import './Summarizer.css';

/* ─── PROCESSING STAGES ─── */
const STAGES = [
  { id: 'upload',    label: 'UPLOADING FILE',        sub: 'Streaming document to neural buffer…' },
  { id: 'ocr',       label: 'OCR PROCESSING',        sub: 'Extracting text layers via optical scan…' },
  { id: 'nlp',       label: 'NLP SUMMARISATION',     sub: 'Deep-parsing semantic entities…' },
  { id: 'structure',  label: 'STRUCTURING OUTPUT',   sub: 'Compiling structured case abstract…' },
  { id: 'done',      label: 'COMPLETED',             sub: 'Analysis pipeline complete.' },
];

/* ─── CONFIDENCE RING ─── */
const ConfidenceRing = ({ percent = 92 }) => {
  const r = 60;
  const circ = 2 * Math.PI * r;
  const fill = (percent / 100) * circ;
  return (
    <div className="sr-ring-wrap">
      <svg viewBox="0 0 160 160" className="sr-ring-svg">
        <circle cx="80" cy="80" r={r} className="sr-ring-track" />
        <circle cx="80" cy="80" r={r} className="sr-ring-fill"
          strokeDasharray={`${fill} ${circ}`} />
      </svg>
      <div className="sr-ring-center">
        <span className="sr-ring-pct">{percent}%</span>
        <span className="sr-ring-lbl">VERIFIED</span>
      </div>
    </div>
  );
};

/* ─── PROCESSING OVERLAY ─── */
const ProcessingOverlay = ({ currentStage, onComplete }) => {
  const stageIdx = STAGES.findIndex(s => s.id === currentStage);

  return (
    <div className="sr-process-overlay">
      <div className="sr-process-card">
        {/* Scanline effect */}
        <div className="sr-scanline" />

        <div className="sr-process-header">
          <div className="sr-process-icon-wrap">
            <div className="sr-pulse-ring" />
            <div className="sr-pulse-ring sr-pulse-ring-2" />
            <div className="sr-process-icon">
              {currentStage === 'done' ? <CheckCircle2 size={28} /> : <div className="sr-spinner" />}
            </div>
          </div>
          <h2 className="sr-process-title">
            {currentStage === 'done' ? 'ANALYSIS COMPLETE' : 'NEURAL PROCESSING'}
          </h2>
          <p className="sr-process-sub">
            {STAGES[stageIdx]?.sub || ''}
          </p>
        </div>

        {/* Stage pipeline */}
        <div className="sr-pipeline">
          {STAGES.map((stage, i) => {
            const isActive = i === stageIdx;
            const isDone = i < stageIdx;
            const isPending = i > stageIdx;
            return (
              <React.Fragment key={stage.id}>
                <div className={`sr-stage ${isDone ? 'sr-stage-done' : ''} ${isActive ? 'sr-stage-active' : ''} ${isPending ? 'sr-stage-pending' : ''}`}>
                  <div className="sr-stage-dot">
                    {isDone ? <CheckCircle2 size={14} /> : <span className="sr-stage-num">{String(i + 1).padStart(2, '0')}</span>}
                  </div>
                  <span className="sr-stage-label">{stage.label}</span>
                </div>
                {i < STAGES.length - 1 && (
                  <div className={`sr-stage-connector ${isDone ? 'sr-connector-done' : ''}`} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="sr-progress-track">
          <div
            className="sr-progress-fill"
            style={{ width: `${((stageIdx + 1) / STAGES.length) * 100}%` }}
          />
        </div>

        {currentStage === 'done' && (
          <button className="sr-process-proceed" onClick={onComplete}>
            VIEW RESULTS <ArrowRight size={16} />
          </button>
        )}
      </div>
    </div>
  );
};

/* ─── MAIN SUMMARIZER ─── */
export default function Summarizer() {
  const [phase, setPhase] = useState('idle'); // idle | processing | results
  const [currentStage, setCurrentStage] = useState('upload');
  const [editMode, setEditMode] = useState(false);
  const [approved, setApproved] = useState(false);
  const timerRef = useRef(null);

  /* Editable summary data */
  const [summaryData, setSummaryData] = useState({
    caseName: 'STATE VS. MALHOTRA',
    caseId: 'ND-2024-991A',
    jurisdiction: 'DELHI HIGH COURT',
    filing: '12-OCT-2021',
    pendingDuration: '3 YEARS',
    facts: [
      'Incident occurred on 14th August at 23:45 IST. Primary allegation involves unauthorized data egress from a restricted judicial server node.',
      'Defendant was apprehended at Terminal 3 (IGI) with two hardware tokens matching the decryption signature of the State Archives.',
      'Interrogation reports suggest a third-party financier, currently tagged as "UNIDENTIFIED_ENTITY_B".',
    ],
    legalQuestions: [
      'Does the possession of encrypted hardware constitute \'Theft\' under IPC Section 378?',
      'Applicability of Section 66 of IT Act in cases of \'Intent to Disclose\' without actual data transmission.',
      'Validity of digital warrants issued post-apprehension under CrPC 165.',
    ],
  });

  /* Processing simulation */
  const startProcessing = () => {
    setPhase('processing');
    setCurrentStage('upload');
    setApproved(false);
    setEditMode(false);
    const stages = ['upload', 'ocr', 'nlp', 'structure', 'done'];
    let idx = 0;
    timerRef.current = setInterval(() => {
      idx++;
      if (idx < stages.length) {
        setCurrentStage(stages[idx]);
      } else {
        clearInterval(timerRef.current);
      }
    }, 2000);
  };

  useEffect(() => {
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const handleRegenerate = () => {
    setApproved(false);
    setEditMode(false);
    startProcessing();
  };

  /* ─── IDLE STATE ─── */
  if (phase === 'idle') {
    return (
      <div className="sr-page">
        <div className="sr-header">
          <div>
            <h1 className="sr-title">NEURAL_INGEST</h1>
            <p className="sr-sub">ASYNCHRONOUS DEEP-PARSING PROTOCOL V4.02 — UPLOAD CASE FILES FOR MULTI-LAYERED ANALYSIS.</p>
          </div>
          <svg className="sr-brain" viewBox="0 0 64 64" fill="none">
            <circle cx="29" cy="21" r="14" fill="#e02020"/>
            <path d="M11 58c0-9.94 8.06-18 18-18s18 8.06 18 18" fill="#e02020"/>
            <circle cx="48" cy="17" r="9" fill="#0d0d0d"/>
            <path d="M48 10v2M48 22v2M41 17h2M53 17h2M43.1 12.1l1.4 1.4M51.5 20.5l1.4 1.4M43.1 21.9l1.4-1.4M51.5 13.5l1.4-1.4"
              stroke="#e02020" strokeWidth="1.4" strokeLinecap="round"/>
            <circle cx="48" cy="17" r="3.2" fill="#e02020"/>
          </svg>
        </div>

        <div className="sr-ingest">
          <div className="sr-drop" onClick={() => {}}>
            <FileUp size={38} className="sr-drop-icon" />
            <span>DROP PDF OR TEXT STREAM</span>
          </div>
          <div className="sr-ingest-col">
            <div className="sr-metric">
              <span className="sr-metric-lbl">CURRENT_BATCH_SIZE</span>
              <span className="sr-metric-val">0.00 KB</span>
            </div>
            <button className="sr-scan-btn" onClick={startProcessing}>INITIALIZE SCAN</button>
          </div>
        </div>
      </div>
    );
  }

  /* ─── PROCESSING STATE ─── */
  if (phase === 'processing') {
    return (
      <div className="sr-page">
        <div className="sr-header">
          <div>
            <h1 className="sr-title">NEURAL_INGEST</h1>
            <p className="sr-sub">ASYNCHRONOUS DEEP-PARSING PROTOCOL V4.02 — PROCESSING IN PROGRESS.</p>
          </div>
          <svg className="sr-brain" viewBox="0 0 64 64" fill="none">
            <circle cx="29" cy="21" r="14" fill="#e02020"/>
            <path d="M11 58c0-9.94 8.06-18 18-18s18 8.06 18 18" fill="#e02020"/>
            <circle cx="48" cy="17" r="9" fill="#0d0d0d"/>
            <path d="M48 10v2M48 22v2M41 17h2M53 17h2M43.1 12.1l1.4 1.4M51.5 20.5l1.4 1.4M43.1 21.9l1.4-1.4M51.5 13.5l1.4-1.4"
              stroke="#e02020" strokeWidth="1.4" strokeLinecap="round"/>
            <circle cx="48" cy="17" r="3.2" fill="#e02020"/>
          </svg>
        </div>
        <ProcessingOverlay currentStage={currentStage} onComplete={() => setPhase('results')} />
      </div>
    );
  }

  /* ─── RESULTS STATE ─── */
  return (
    <div className="sr-page">

      {/* ── HEADER ── */}
      <div className="sr-header">
        <div>
          <h1 className="sr-title">NEURAL_INGEST</h1>
          <p className="sr-sub">ASYNCHRONOUS DEEP-PARSING PROTOCOL V4.02 — ANALYSIS COMPLETE.</p>
        </div>
        <svg className="sr-brain" viewBox="0 0 64 64" fill="none">
          <circle cx="29" cy="21" r="14" fill="#e02020"/>
          <path d="M11 58c0-9.94 8.06-18 18-18s18 8.06 18 18" fill="#e02020"/>
          <circle cx="48" cy="17" r="9" fill="#0d0d0d"/>
          <path d="M48 10v2M48 22v2M41 17h2M53 17h2M43.1 12.1l1.4 1.4M51.5 20.5l1.4 1.4M43.1 21.9l1.4-1.4M51.5 13.5l1.4-1.4"
            stroke="#e02020" strokeWidth="1.4" strokeLinecap="round"/>
          <circle cx="48" cy="17" r="3.2" fill="#e02020"/>
        </svg>
      </div>

      {/* ── HUMAN-IN-THE-LOOP CONTROLS ── */}
      <div className="sr-hitl-bar">
        <div className="sr-hitl-status">
          {approved ? (
            <span className="sr-hitl-badge sr-hitl-approved"><CheckCircle2 size={13} /> APPROVED BY HUMAN</span>
          ) : (
            <span className="sr-hitl-badge sr-hitl-pending">⚠ AWAITING HUMAN REVIEW</span>
          )}
          <span className="sr-hitl-note">AI-generated output requires human verification before use.</span>
        </div>
        <div className="sr-hitl-actions">
          <button
            className={`sr-hitl-btn sr-hitl-edit ${editMode ? 'sr-hitl-btn-active' : ''}`}
            onClick={() => setEditMode(!editMode)}
          >
            {editMode ? <><X size={14} /> EXIT EDIT</> : <><Edit3 size={14} /> EDIT SUMMARY</>}
          </button>
          <button
            className={`sr-hitl-btn sr-hitl-approve ${approved ? 'sr-hitl-btn-active' : ''}`}
            onClick={() => setApproved(!approved)}
          >
            <ThumbsUp size={14} /> {approved ? 'REVOKE APPROVAL' : 'APPROVE AI OUTPUT'}
          </button>
          <button className="sr-hitl-btn sr-hitl-reject" onClick={handleRegenerate}>
            <RotateCcw size={14} /> REJECT & REGENERATE
          </button>
        </div>
      </div>

      {/* ── RESULTS BODY ── */}
      <div className="sr-body">

        {/* LEFT */}
        <div className="sr-left">

          <div className="sr-case-top">
            <div className="sr-tags">
              <span className="sr-tag sr-tag-solid">CRIMINAL_PETITION</span>
              <span className="sr-tag sr-tag-outline">! UNDERTRIAL_PRIORITY</span>
            </div>

            {editMode ? (
              <input
                className="sr-edit-input sr-edit-case-name"
                value={summaryData.caseName}
                onChange={e => setSummaryData({ ...summaryData, caseName: e.target.value })}
              />
            ) : (
              <h2 className="sr-case-name">{summaryData.caseName}</h2>
            )}

            <div className="sr-case-meta">
              {editMode ? (
                <>
                  <input className="sr-edit-input sr-edit-inline" value={summaryData.caseId}
                    onChange={e => setSummaryData({ ...summaryData, caseId: e.target.value })} />
                  <input className="sr-edit-input sr-edit-inline" value={summaryData.jurisdiction}
                    onChange={e => setSummaryData({ ...summaryData, jurisdiction: e.target.value })} />
                  <input className="sr-edit-input sr-edit-inline" value={summaryData.filing}
                    onChange={e => setSummaryData({ ...summaryData, filing: e.target.value })} />
                </>
              ) : (
                <>
                  <span>CASE_ID: {summaryData.caseId}</span>
                  <span>JURISDICTION: {summaryData.jurisdiction}</span>
                  <span>📅 FILING: {summaryData.filing}</span>
                </>
              )}
            </div>
            <div className="sr-pending">⚠ PENDING_DURATION: {summaryData.pendingDuration}</div>
          </div>

          <div className="sr-parties">
            <div className="sr-party">
              <span className="sr-party-role">PETITIONER (THE STATE)</span>
              <div className="sr-party-name">Adv. General Rajesh Shirodkar</div>
              <div className="sr-party-dept">DEPT OF HOME AFFAIRS</div>
            </div>
            <div className="sr-party">
              <span className="sr-party-role">RESPONDENT (ACCUSED)</span>
              <div className="sr-party-name">Anish Malhotra s/o V.K. Malhotra</div>
              <div className="sr-party-dept">COUNSEL: S. CHATTERJEE &amp; ASSOCIATES</div>
            </div>
          </div>

          <div className="sr-section">
            <div className="sr-sec-title">KEY FACTS ANALYSIS</div>
            {summaryData.facts.map((txt, i) => (
              <div className="sr-fact" key={i}>
                <span className="sr-fact-n">0{i + 1}</span>
                {editMode ? (
                  <textarea
                    className="sr-edit-textarea"
                    value={txt}
                    onChange={e => {
                      const f = [...summaryData.facts];
                      f[i] = e.target.value;
                      setSummaryData({ ...summaryData, facts: f });
                    }}
                  />
                ) : (
                  <p>{txt}</p>
                )}
              </div>
            ))}
          </div>

          <div className="sr-section">
            <div className="sr-sec-title">CORE LEGAL QUESTIONS</div>
            <ul className="sr-bullets">
              {summaryData.legalQuestions.map((q, i) => (
                <li key={i}>
                  {editMode ? (
                    <textarea
                      className="sr-edit-textarea sr-edit-textarea-sm"
                      value={q}
                      onChange={e => {
                        const lq = [...summaryData.legalQuestions];
                        lq[i] = e.target.value;
                        setSummaryData({ ...summaryData, legalQuestions: lq });
                      }}
                    />
                  ) : q}
                </li>
              ))}
            </ul>
          </div>

          <div className="sr-section">
            <div className="sr-sec-title">FLAGGED STATUTES (IPC/CRPC)</div>
            <div className="sr-statutes">
              {[
                ['IPC SECTION 378', 'Theft - Dishonest intention to take any movable property out of the possession of any person.'],
                ['IPC SECTION 403', 'Dishonest misappropriation of property - Converting property to own use.'],
                ['CrPC SECTION 165', 'Search by police officer - Grounds for warrantless searches under urgent necessity.'],
                ['IT ACT 66E', 'Punishment for violation of privacy - Transmitting or publishing private area images.'],
              ].map(([code, desc]) => (
                <div className="sr-statute" key={code}>
                  <span className="sr-stat-code">{code}</span>
                  <p>{desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* ── STRONG ACTION FLOW (CTAs) ── */}
          <div className="sr-cta-group">
            <button className="sr-cta sr-cta-primary">
              <Search size={18} />
              <div className="sr-cta-txt">
                <span className="sr-cta-main">SEND TO PRECEDENT FINDER</span>
                <span className="sr-cta-sub">EXECUTE NEURAL DEEP-SEARCH FOR SIMILAR LEGAL PRECEDENTS</span>
              </div>
              <ChevronRight size={20} />
            </button>
            <div className="sr-cta-row">
              <button className="sr-cta sr-cta-secondary">
                <FileText size={16} />
                <div className="sr-cta-txt">
                  <span className="sr-cta-main">GENERATE DRAFT</span>
                  <span className="sr-cta-sub">AUTO-COMPOSE LEGAL PETITION DRAFT</span>
                </div>
                <ChevronRight size={18} />
              </button>
              <button className="sr-cta sr-cta-tertiary">
                <Save size={16} />
                <div className="sr-cta-txt">
                  <span className="sr-cta-main">SAVE CASE</span>
                  <span className="sr-cta-sub">STORE IN CASE REPOSITORY</span>
                </div>
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="sr-right">
          <div className="sr-card sr-card-dashed">
            <span className="sr-card-lbl">CONFIDENCE SCORE</span>
            <ConfidenceRing percent={92} />
            <p className="sr-card-desc">NEURAL SUMMARY ACCURACY BASED ON CROSS-REFERENCED PRECEDENT CLUSTERS.</p>
          </div>

          <div className="sr-card">
            <span className="sr-card-lbl">EVIDENCE METADATA</span>
            {[
              ['CCTV_FOOTAGE_T3', '8e33ab0a1d00e7d1dfb4a8'],
              ['LOG_EXTRACT_S1', 'bb8725af67aab9bcb1a7cf'],
              ['TOKEN_PHYSICAL_IMG', '93b00641809e70ad5690b3'],
            ].map(([name, hash]) => (
              <div className="sr-ev" key={name}>
                <div>
                  <div className="sr-ev-name">{name}</div>
                  <div className="sr-ev-hash">SHA-256 · {hash}</div>
                </div>
                <CheckCircle2 size={13} className="sr-ev-icon" />
              </div>
            ))}
          </div>

          <button className="sr-dl-btn"><Download size={13} /> DOWNLOAD CASE ABSTRACT (PDF)</button>
          <button className="sr-share-btn">SHARE WITH LEGAL TEAM</button>
        </div>
      </div>
    </div>
  );
}
