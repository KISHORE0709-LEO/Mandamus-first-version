import React, { useState, useEffect } from 'react';
import { FileText, Printer, Share2, Plus, Edit2, SlidersHorizontal, ChevronRight, Save, RotateCw, Loader2 } from 'lucide-react';
import './DraftGenerator.css';

const reviewItems = [
  'Verify case facts against primary upload.',
  'Confirm citations for selected precedents.',
  'Check all statutory references (IPC/CrPC).',
  'Audit for AI hallucination in legal reasoning.',
  'Ensure formatting adheres to High Court standards.',
  'Validate jurisdiction and case number.',
];

const confidence = [
  { label: 'LEGAL_LOGIC',         value: 95 },
  { label: 'PRECEDENT_MATCH',     value: 88 },
  { label: 'FACTUAL_CONSISTENCY', value: 92 },
];

export default function DraftGenerator() {
  const [checked, setChecked] = useState(new Set());
  const [docSections, setDocSections] = useState([]);
  const [isEditingDoc, setIsEditingDoc] = useState(false);
  const [loading, setLoading] = useState(false);
  const [hoveredRef, setHoveredRef] = useState(null);
  
  const [selectedCases, setSelectedCases] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const storedCases = JSON.parse(localStorage.getItem('mandamus_precedents') || '[]');
    const summaryObj = JSON.parse(localStorage.getItem('mandamus_summary') || '{}');
    const storedQuery = summaryObj.legalQuestions?.[0] || summaryObj.caseName || '';
    
    setSelectedCases(storedCases);
    setQuery(storedQuery);
    
    if (storedCases.length > 0 || storedQuery) {
      handleGenerateDraft(storedQuery, storedCases, summaryObj.caseName || "Indian Legal Context");
    }
  }, []);

  const handleGenerateDraft = async (q = query, cases = selectedCases, summary = "Indian Legal Context") => {
    setLoading(true);
    try {
      const res = await fetch('http://localhost:8000/draft/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: q,
          selected_cases: cases,
          summary: summary
        })
      });
      const data = await res.json();
      setDocSections(data.sections || []);
    } catch (err) {
      console.error("Drafting error:", err);
    }
    setLoading(false);
  };

  const toggle = (i) => setChecked(prev => {
    const n = new Set(prev);
    n.has(i) ? n.delete(i) : n.add(i);
    return n;
  });

  const handleSectionChange = (index, value) => {
    const newSections = [...docSections];
    newSections[index].body = value;
    setDocSections(newSections);
  };

  const allChecked = checked.size === reviewItems.length;

  return (
    <div className="dg-page">

      {/* ── HEADER ── */}
      <div className="dg-header">
        <div>
          <h1 className="dg-title">DRAFT_GENERATOR</h1>
          <p className="dg-sub">RAG PIPELINE · STRUCTURED JUDGMENT DRAFTING · IMMUTABLE AUDIT TRAIL</p>
        </div>
        <div className="dg-header-actions">
          <button className="dg-action-btn"><Printer size={15} /></button>
          <button className="dg-action-btn"><Share2 size={15} /></button>
        </div>
      </div>

      {/* ── BODY: 3 COLUMNS ── */}
      <div className="dg-body">

        {/* ── LEFT ── */}
        <div className="dg-left">
          <div className="dg-panel-label">CONTEXT_PARAMS <SlidersHorizontal size={11} className="dg-icon-sm" /></div>

          <div className="dg-left-section">
            <div className="dg-sec-label">RESEARCH_QUERY <Edit2 size={10} className="dg-icon-sm" /></div>
            <p className="dg-blob-text">
              "{query || 'No query context provided.'}"
            </p>
          </div>

          <div className="dg-left-section">
            <div className="dg-sec-row">
              <span className="dg-sec-label">AI_CONFIDENCE_SIGNAL</span>
              <span className="dg-badge-green">RELIABLE</span>
            </div>
            <div className="dg-bias-row">
              <span className="dg-bias-key">Hallucination Risk</span>
              <span className="dg-bias-val">Low</span>
            </div>
            <div className="dg-progress-track"><div className="dg-progress-fill" style={{ width: '94%' }} /></div>
            <p className="dg-bias-note">Precedents and statutory references verified against Bedrock training set.</p>
          </div>

          <div className="dg-left-section">
            <div className="dg-sec-row">
              <span className="dg-sec-label">PRECEDENTS_QUEUE</span>
              <span style={{ fontSize: '0.6rem', color: '#555' }}>({selectedCases.length})</span>
            </div>
            {selectedCases.map((p, idx) => (
              <div className="dg-precedent" key={idx}>
                <span className="dg-prec-icon">⚖</span>
                <div>
                  <div className="dg-prec-name">{p.case_name}</div>
                  <div className="dg-prec-desc">{p.citation} ({p.year})</div>
                </div>
              </div>
            ))}
            {selectedCases.length === 0 && <p style={{ fontSize: '0.65rem', color: '#444' }}>No cases selected for drafting.</p>}
          </div>

          <div className="dg-left-section">
            <div className="dg-sec-label">STATUTORY_INTEGRATION</div>
            <div className="dg-statute-tags">
              {['IPC', 'CRPC', 'IT_ACT'].map(s => <span className="dg-statute-tag" key={s}>{s}</span>)}
            </div>
            <div className="dg-statute-map-visual">
              <div className="dg-map-grid">
                {Array.from({length: 48}).map((_, i) => (
                  <div key={i} className={`dg-map-cell ${[5,11,12,17,18,23,24,29,30,35].includes(i) ? 'dg-map-cell-active' : ''} ${[6,13,19,25,31].includes(i) ? 'dg-map-cell-mid' : ''}`} />
                ))}
              </div>
              <div className="dg-map-footer">
                <span>MAPPING_ACTIVE</span>
                <span>SIGNAL: 100%</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── CENTER ── */}
        <div className="dg-center">

          <div className="dg-doc-topbar">
            <div className="dg-doc-title-row">
              <FileText size={13} className="dg-icon-sm" />
              <div>
                <div style={{ fontSize: '0.52rem', color: '#555', letterSpacing: '0.08em', marginBottom: 2 }}>DRAFT:</div>
                <div className="dg-doc-name">MOTION_SUMMARY_JUDGMENT.PDF</div>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button 
                className="dg-export-btn"
                onClick={() => handleGenerateDraft()}
                style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
                disabled={loading}
              >
                {loading ? <Loader2 size={12} className="dg-spin" /> : <RotateCw size={12} />}
                {loading ? 'GENERATING...' : 'REFRESH_DRAFT'}
              </button>
              <button className="dg-export-btn">JSON_EXPORT</button>
              <button className={`dg-export-btn ${!isEditingDoc ? 'dg-export-active' : ''}`}>PREVIEW_RENDER</button>
            </div>
          </div>

          <div className="dg-doc-scroll">
            <div className="dg-doc-inner">

              <div className="dg-doc-meta">
                <span>JURISDICTION: ORBITAL-WEST ALPHA</span>
                <span>TIMESTAMP: 2045-05-12 // 09:12 UTC</span>
              </div>

              <div className="dg-doc-court">IN THE SUPREME COURT OF DIGITAL ASSETS</div>
              <div className="dg-doc-case">Case No. 8821-ALPHA-C</div>
              <hr className="dg-doc-rule" />

              {docSections.map((s, idx) => (
                <div className="dg-doc-section" key={s.num}>
                  <div className="dg-section-heading">
                    <span className="dg-dot" />
                    {s.num} {s.title}
                  </div>
                  
                  {loading ? (
                    <div className="dg-doc-skeleton" />
                  ) : isEditingDoc ? (
                    <textarea
                      className="dg-doc-textarea"
                      value={s.body}
                      onChange={(e) => handleSectionChange(idx, e.target.value)}
                    />
                  ) : (
                    s.body.split('\n\n').map((para, i) => (
                      <p className="dg-doc-para" key={i}>{para}</p>
                    ))
                  )}

                  {s.refs.length > 0 && (
                    <div className="dg-refs">
                      {s.refs.map(ref => (
                        <span 
                          key={ref} 
                          className="dg-ref"
                          onMouseEnter={() => setHoveredRef(ref)}
                          onMouseLeave={() => setHoveredRef(null)}
                        >
                          [{ref}]
                          <span className="dg-ref-tooltip">Source document verified: {ref}</span>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <div className="dg-final-actions">
                <button className="dg-final-btn dg-final-secondary">EXPORT AS PDF</button>
                <button className="dg-final-btn dg-final-secondary">SAVE DRAFT</button>
                <button className="dg-final-btn dg-final-primary">
                  SUBMIT FOR REVIEW <ChevronRight size={16} />
                </button>
              </div>

            </div>
          </div>
        </div>

        {/* ── RIGHT ── */}
        <div className="dg-right">
          <div className="dg-panel-label">SECTION_CONFIDENCE</div>

          <div className="dg-right-section">
            {confidence.map(c => (
              <div className="dg-conf-item" key={c.label}>
                <div className="dg-conf-row">
                  <span className="dg-conf-label">{c.label}</span>
                  <span className="dg-conf-val">{c.value}%</span>
                </div>
                <div className="dg-conf-track">
                  <div className="dg-conf-fill" style={{ width: `${c.value}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="dg-panel-label" style={{ marginTop: 8 }}>MANDATORY_REVIEW</div>
          <div className="dg-right-section dg-review-section">
            {reviewItems.map((item, i) => (
              <div className="dg-review-item" key={i} onClick={() => toggle(i)}>
                <div className={`dg-review-box ${checked.has(i) ? 'dg-review-checked' : ''}`}>
                  {checked.has(i) && <span className="dg-check">✓</span>}
                </div>
                <span className="dg-review-text">{item}</span>
              </div>
            ))}
          </div>

          <button className={`dg-approve-btn ${allChecked ? 'dg-approve-active' : ''}`} disabled={!allChecked}>
            APPROVE_DRAFT
          </button>
          {!allChecked && <p className="dg-approve-note">Complete mandatory review to unlock filing.</p>}
        </div>

      </div>
    </div>
  );
}
