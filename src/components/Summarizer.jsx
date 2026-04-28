import React, { useState, useEffect, useRef } from 'react';
import { FileUp, CheckCircle2, Search, ChevronRight, Download, Edit3, ThumbsUp, RotateCcw, FileText, Save, ArrowRight, X } from 'lucide-react';
import { useMandamus } from '../context/MandamusContext';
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
export default function Summarizer({ onTabChange }) {
  const { state, updateState, reinitialize } = useMandamus();
  const phase = state.summariser_status; 
  const summaryData = state.summariser_output || {};

  const [currentStage, setCurrentStage] = useState('upload');
  const [editMode, setEditMode] = useState(false);
  const [approved, setApproved] = useState(false);
  const [errorMsg, setErrorMsg] = useState(null);
  
  const fileInputRef = useRef(null);
  const [selectedFile, setSelectedFile] = useState(null);

  const handleUpdateSummary = (updates) => {
    updateState({ summariser_output: { ...summaryData, ...updates } });
  };

  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.name.toLowerCase().endsWith('.pdf')) {
      setErrorMsg("Please upload a PDF file.");
      return;
    }
    setErrorMsg(null);
    setSelectedFile(file);
  };

  const startProcessing = async () => {
    if (!selectedFile) {
      setErrorMsg("Please select a file first.");
      return;
    }
    
    updateState({ summariser_status: 'processing' });
    setCurrentStage('upload');
    setApproved(false);
    setEditMode(false);
    setErrorMsg(null);
    
    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await fetch('http://localhost:8000/summarise', {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder("utf-8");
      
      let done = false;
      let buffer = "";

      while (!done) {
        const { value, done: readerDone } = await reader.read();
        done = readerDone;
        if (value) {
          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split('\n');
          buffer = lines.pop(); // keep incomplete part
          
          for (const line of lines) {
            if (line.trim()) {
              try {
                const data = JSON.parse(line);
                if (data.processing_status === 'failed') {
                   throw new Error(data.error);
                } else if (data.processing_status === 'complete') {
                   const parsedData = {
                     caseName: data.case_id || 'UNKNOWN CASE',
                     caseId: data.case_id || 'UNKNOWN ID',
                     jurisdiction: data.court_name || 'UNKNOWN JURISDICTION',
                     filing: data.filing_date || 'N/A',
                     pendingDuration: data.pending_duration || 'N/A',
                     petitioner: data.petitioner || 'UNKNOWN',
                     petitionerCounsel: data.petitioner_counsel || 'UNKNOWN',
                     respondent: data.respondent || 'UNKNOWN',
                     respondentCounsel: data.respondent_counsel || 'UNKNOWN',
                     facts: data.key_facts || [],
                     legalQuestions: data.core_legal_questions || [],
                     ipcSections: data.ipc_sections || [],
                     evidence: data.evidence || [],
                     caseType: data.case_type || 'UNKNOWN',
                     isUndertrial: data.is_undertrial || false,
                     confidenceScore: data.confidence_score || 0,
                     processingTime: data.processing_time || 0,
                     extractionMethod: data.extraction_method || ''
                   };
                   updateState({ summariser_output: parsedData, case_id: parsedData.caseId });
                   setCurrentStage('done');
                   setTimeout(() => updateState({ summariser_status: 'complete' }), 1500);
                } else {
                   const stageMap = {
                     uploading: 'upload',
                     extracting: 'ocr',
                     summarising: 'nlp',
                     structuring: 'structure'
                   };
                   if (stageMap[data.processing_status]) {
                     setCurrentStage(stageMap[data.processing_status]);
                   }
                }
              } catch (err) {
                 if (err.message && !err.message.includes("JSON")) {
                   throw err;
                 }
              }
            }
          }
        }
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err.message || "An error occurred during processing.");
      updateState({ summariser_status: 'idle' });
    }
  };

  useEffect(() => {
    // cleanup not needed for fetch stream directly since it auto-cancels when unmounted, 
    // but preserving hook structure
  }, []);

  const handleRegenerate = () => {
    setApproved(false);
    setEditMode(false);
    startProcessing();
  };

  const handleReinitialize = () => {
    if (window.confirm("This will clear all case data including precedents, draft and schedule. Are you sure?")) {
      reinitialize();
    }
  };

  const handleDownload = () => {
    const textContent = `CASE ABSTRACT: ${summaryData.caseName}
ID: ${summaryData.caseId} | JURISDICTION: ${summaryData.jurisdiction}
--------------------------------------------------
PETITIONER: ${summaryData.petitioner} (Counsel: ${summaryData.petitionerCounsel})
RESPONDENT: ${summaryData.respondent} (Counsel: ${summaryData.respondentCounsel})
--------------------------------------------------
FACTS:
${summaryData.facts.map((f, i) => `${i + 1}. ${f}`).join('\n')}
--------------------------------------------------
LEGAL QUESTIONS:
${summaryData.legalQuestions.map((q, i) => `- ${q}`).join('\n')}
--------------------------------------------------
STATUTES:
${(summaryData.ipcSections || []).map(s => `${s.section}: ${s.description}`).join('\n')}
--------------------------------------------------
CONFIDENCE: ${summaryData.confidenceScore}%`;
    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${summaryData.caseId || 'case'}_Abstract.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFeatureNotReady = (feature) => {
    alert(`[SYSTEM_NOTICE]: The ${feature} module is currently offline or requires further integration.`);
  };

  const handleSendToPrecedent = () => {
    if (onTabChange) onTabChange('precedent');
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
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileSelect} 
            accept="application/pdf" 
            style={{ display: 'none' }} 
          />
          <div className="sr-drop" onClick={() => fileInputRef.current?.click()}>
            <FileUp size={38} className="sr-drop-icon" />
            <span>{selectedFile ? selectedFile.name : 'CLICK OR DROP PDF TO UPLOAD'}</span>
          </div>
          <div className="sr-ingest-col">
            <div className="sr-metric">
              <span className="sr-metric-lbl">CURRENT_BATCH_SIZE</span>
              <span className="sr-metric-val">{selectedFile ? (selectedFile.size / 1024).toFixed(2) + ' KB' : '0.00 KB'}</span>
            </div>
            <button className="sr-scan-btn" onClick={startProcessing}>INITIALIZE SCAN</button>
          </div>
        </div>
        {errorMsg && <div style={{ color: '#ff2a2a', marginTop: '10px', textAlign: 'center', fontFamily: 'monospace' }}>[ERROR] {errorMsg}</div>}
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
        <ProcessingOverlay currentStage={currentStage} onComplete={() => updateState({ summariser_status: 'complete' })} />
      </div>
    );
  }

  /* ─── RESULTS STATE ─── */
  if (phase === 'complete') {
  return (
    <div className="sr-page">

      {/* ── CASE LOADED BANNER ── */}
      <div style={{ background: '#e02020', color: '#fff', padding: '10px', textAlign: 'center', fontFamily: 'monospace', fontSize: '0.8rem', letterSpacing: '0.05em' }}>
        CASE LOADED: {state.case_id} — 
        <button onClick={handleReinitialize} style={{ marginLeft: '10px', background: '#0a0a0a', color: '#e02020', border: '1px solid #0a0a0a', padding: '4px 12px', cursor: 'pointer', fontFamily: 'monospace', fontWeight: 'bold' }}>REINITIALISE</button>
      </div>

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
              {summaryData.caseType && <span className="sr-tag sr-tag-solid">{summaryData.caseType}</span>}
              {summaryData.isUndertrial && <span className="sr-tag sr-tag-outline">! UNDERTRIAL_PRIORITY</span>}
              <span className="sr-tag sr-tag-outline" style={{ borderStyle: 'dashed' }}>
                {summaryData.extractionMethod.toUpperCase()} | {summaryData.processingTime}s
              </span>
            </div>

            {editMode ? (
              <input
                className="sr-edit-input sr-edit-case-name"
                value={summaryData.caseName}
                onChange={e => handleUpdateSummary({ caseName: e.target.value })}
              />
            ) : (
              <h2 className="sr-case-name">{summaryData.caseName}</h2>
            )}

            <div className="sr-case-meta">
              {editMode ? (
                <>
                  <input className="sr-edit-input sr-edit-inline" value={summaryData.caseId}
                    onChange={e => handleUpdateSummary({ caseId: e.target.value })} />
                  <input className="sr-edit-input sr-edit-inline" value={summaryData.jurisdiction}
                    onChange={e => handleUpdateSummary({ jurisdiction: e.target.value })} />
                  <input className="sr-edit-input sr-edit-inline" value={summaryData.filing}
                    onChange={e => handleUpdateSummary({ filing: e.target.value })} />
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
              <span className="sr-party-role">PETITIONER</span>
              {editMode ? (
                <>
                  <input className="sr-edit-input" value={summaryData.petitioner || ''} onChange={e => handleUpdateSummary({ petitioner: e.target.value})} placeholder="Name" style={{marginBottom: '5px'}} />
                  <input className="sr-edit-input" value={summaryData.petitionerCounsel || ''} onChange={e => handleUpdateSummary({ petitionerCounsel: e.target.value})} placeholder="Counsel" />
                </>
              ) : (
                <>
                  <div className="sr-party-name">{summaryData.petitioner || 'Unknown'}</div>
                  <div className="sr-party-dept">COUNSEL: {summaryData.petitionerCounsel || 'Unknown'}</div>
                </>
              )}
            </div>
            <div className="sr-party">
              <span className="sr-party-role">RESPONDENT</span>
              {editMode ? (
                <>
                  <input className="sr-edit-input" value={summaryData.respondent || ''} onChange={e => handleUpdateSummary({ respondent: e.target.value})} placeholder="Name" style={{marginBottom: '5px'}} />
                  <input className="sr-edit-input" value={summaryData.respondentCounsel || ''} onChange={e => handleUpdateSummary({ respondentCounsel: e.target.value})} placeholder="Counsel" />
                </>
              ) : (
                <>
                  <div className="sr-party-name">{summaryData.respondent || 'Unknown'}</div>
                  <div className="sr-party-dept">COUNSEL: {summaryData.respondentCounsel || 'Unknown'}</div>
                </>
              )}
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
                      handleUpdateSummary({ facts: f });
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
                        handleUpdateSummary({ legalQuestions: lq });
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
              {(summaryData.ipcSections || []).map((statute, i) => (
                <div className="sr-statute" key={i}>
                  {editMode ? (
                    <>
                      <input className="sr-edit-input" value={statute.section || ''} onChange={e => { const s = [...summaryData.ipcSections]; s[i].section = e.target.value; handleUpdateSummary({ ipcSections: s}) }} style={{width: '100px', marginBottom: '5px'}} />
                      <textarea className="sr-edit-textarea sr-edit-textarea-sm" value={statute.description || ''} onChange={e => { const s = [...summaryData.ipcSections]; s[i].description = e.target.value; handleUpdateSummary({ ipcSections: s}) }} />
                    </>
                  ) : (
                    <>
                      <span className="sr-stat-code">{statute.section || 'UNKNOWN'}</span>
                      <p>{statute.description || ''}</p>
                    </>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* ── STRONG ACTION FLOW (CTAs) ── */}
          <div className="sr-cta-group">
            <button className="sr-cta sr-cta-primary" onClick={handleSendToPrecedent}>
              <Search size={18} />
              <div className="sr-cta-txt">
                <span className="sr-cta-main">SEND TO PRECEDENT FINDER</span>
                <span className="sr-cta-sub">EXECUTE NEURAL DEEP-SEARCH FOR SIMILAR LEGAL PRECEDENTS</span>
              </div>
              <ChevronRight size={20} />
            </button>
            <div className="sr-cta-row">
              <button className="sr-cta sr-cta-secondary" onClick={() => handleFeatureNotReady('DRAFT_GENERATOR')}>
                <FileText size={16} />
                <div className="sr-cta-txt">
                  <span className="sr-cta-main">GENERATE DRAFT</span>
                  <span className="sr-cta-sub">AUTO-COMPOSE LEGAL PETITION DRAFT</span>
                </div>
                <ChevronRight size={18} />
              </button>
              <button className="sr-cta sr-cta-tertiary" onClick={() => handleFeatureNotReady('SAVE_TO_REPOSITORY')}>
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
            <ConfidenceRing percent={summaryData.confidenceScore || 0} />
            <p className="sr-card-desc">NEURAL SUMMARY ACCURACY BASED ON DEEP PARSING EVALUATION.</p>
          </div>

          <div className="sr-card">
            <span className="sr-card-lbl">EVIDENCE METADATA</span>
            {(summaryData.evidence || []).map((name, idx) => (
              <div className="sr-ev" key={idx}>
                <div>
                  <div className="sr-ev-name">{name}</div>
                  <div className="sr-ev-hash">EXTRACTED ENTITY</div>
                </div>
                <CheckCircle2 size={13} className="sr-ev-icon" />
              </div>
            ))}
            {(!summaryData.evidence || summaryData.evidence.length === 0) && (
               <div className="sr-ev-name" style={{opacity: 0.5}}>NO EVIDENCE LOGGED</div>
            )}
          </div>

          <button className="sr-dl-btn" onClick={handleDownload}><Download size={13} /> DOWNLOAD CASE ABSTRACT (TXT)</button>
          <button className="sr-share-btn" onClick={() => handleFeatureNotReady('SHARE_PROTOCOL')}>SHARE WITH LEGAL TEAM</button>
        </div>
      </div>
    </div>
  );
  }
  
  return null;
}
