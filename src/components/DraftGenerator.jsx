import React, { useState } from 'react';
import { FileText, Printer, Share2, Plus, Edit2, SlidersHorizontal, ChevronRight, Save } from 'lucide-react';
import './DraftGenerator.css';

const reviewItems = [
  'Verify exhibit references A–C against upload archive.',
  'Confirm Helios Scale telemetry data source.',
  'Check all linked source citations for relevance.',
  'Audit AI citations for hallucination risk.',
  'Confirm SHAP Bias Analysis remains under threshold.',
  'Verify facts against primary evidence logs.',
];

const statutes = ['CODE_771.A', 'DIGI_LIAB_ACT', 'CONTRACT_MOD_V3'];

const confidence = [
  { label: 'LEGAL_LOGIC',         value: 98 },
  { label: 'PRECEDENT_MATCH',     value: 82 },
  { label: 'FACTUAL_CONSISTENCY', value: 94 },
];

const initialSections = [
  {
    num: 'I.',
    title: 'STATEMENT OF FACTS',
    body: 'Between the dates of March 14 and April 3, the Plaintiff observed a complete cessation of API throughput from the Defendant\'s primary server arrays. Despite receiving three separate automated alerts (Exhibits A–C), the Defendant failed to initiate failover protocols required under the "High-Availability" clause.',
    refs: ['Service_Logs_44.xml', 'Standard Chartered v. Noble', 'SLA_Section_4.2'],
  },
  {
    num: 'II.',
    title: 'ARGUMENTS & ANALYSIS',
    body: 'The Defendant\'s primary defense—that a magnetic solar event constituted an act of God—fails under the precedent established in Nexus v. DataCorp. The court therein held that Tier-5 providers are strictly liable for shielding failures unless the event exceeds 8.0 on the Helios Scale. Current atmospheric telemetry confirms the event peaked at only 5.2.',
    refs: [],
  },
  {
    num: 'III.',
    title: 'LEGAL FRAMEWORK',
    body: 'Under CODE_771.A and the Digital Liability Act, the Defendant\'s obligations are non-waivable in cases of documented service degradation exceeding 4 hours. The contractual modification under CONTRACT_MOD_V3 does not supersede statutory obligations.',
    refs: [],
  },
  {
    num: 'IV.',
    title: 'PRECEDENTS APPLIED',
    body: 'Nexus v. DataCorp (2042) — AIR 2042 SC 1104 — Establishes strict liability for Tier-5 cloud providers where shielding failures occur below the 8.0 Helios Scale threshold, directly applicable to the Defendant\'s failure to activate failover protocols during the 5.2-rated solar event.\n\nSol-7 Systems v. Orbital Ventures (2039) — AIR 2039 SC 887 — Held that force majeure clauses in LLM service agreements are void where the provider had prior telemetric warning of the triggering event, mirroring the three automated alerts (Exhibits A–C) received and ignored by the Defendant herein.',
    refs: ['AIR 2042 SC 1104', 'AIR 2039 SC 887', 'Exhibit_A-C_Alerts.xml'],
  },
  {
    num: 'V.',
    title: 'PROPOSED ORDER',
    body: 'IT IS HEREBY ORDERED that the Defendant, NeuralNet Infrastructure Pvt. Ltd., shall forthwith restore full API throughput to the Plaintiff\'s designated endpoints at or above the service levels stipulated under SLA Section 4.2 of Agreement ID: 404-X. Full restoration must be completed within fourteen (14) calendar days of this Order. In the event of non-compliance, the Defendant shall be liable to pay liquidated damages of ₹50,00,000 per day of continued default, and this Court shall issue a writ of attachment against the Defendant\'s primary server assets without further notice.',
    refs: ['SLA_Section_4.2', 'CODE_771.A §12(b)', 'DIGI_LIAB_ACT §9'],
  },
];

export default function DraftGenerator() {
  const [checked, setChecked] = useState(new Set());
  const [docSections, setDocSections] = useState(initialSections);
  const [isEditingDoc, setIsEditingDoc] = useState(false);
  const [hoveredRef, setHoveredRef] = useState(null);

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
            <div className="dg-sec-label">SUMMARY_BLOB <Edit2 size={10} className="dg-icon-sm" /></div>
            <p className="dg-blob-text">
              "Defendant failed to remit payment for cloud-compute clusters as per Section 4.2 of the Neural-Net Services Agreement (ID: 404-X)..."
            </p>
          </div>

          <div className="dg-left-section">
            <div className="dg-sec-row">
              <span className="dg-sec-label">SHAP_BIAS_ANALYSIS</span>
              <span className="dg-badge-green">LOW RISK</span>
            </div>
            <div className="dg-bias-row">
              <span className="dg-bias-key">Socio-Economic Balance</span>
              <span className="dg-bias-val">Optimal</span>
            </div>
            <div className="dg-progress-track"><div className="dg-progress-fill" style={{ width: '88%' }} /></div>
            <p className="dg-bias-note">Minimal correlation with protected class variables in training distribution.</p>
          </div>

          <div className="dg-left-section">
            <div className="dg-sec-row">
              <span className="dg-sec-label">PRECEDENTS_STACK</span>
              <Plus size={12} className="dg-icon-sm" />
            </div>
            {[
              { name: 'Nexus v. DataCorp (2042)', desc: 'Autonomous breach liability.' },
              { name: 'Sol-7 Systems (2039)',     desc: 'Force majeure in LLM failure.' },
            ].map(p => (
              <div className="dg-precedent" key={p.name}>
                <span className="dg-prec-icon">⚖</span>
                <div>
                  <div className="dg-prec-name">{p.name}</div>
                  <div className="dg-prec-desc">{p.desc}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="dg-left-section">
            <div className="dg-sec-label">STATUTORY_MAP</div>
            <div className="dg-statute-tags">
              {statutes.map(s => <span className="dg-statute-tag" key={s}>{s}</span>)}
            </div>
            <div className="dg-statute-map-visual">
              <div className="dg-map-grid">
                {Array.from({length: 48}).map((_, i) => (
                  <div key={i} className={`dg-map-cell ${[5,11,12,17,18,23,24,29,30,35].includes(i) ? 'dg-map-cell-active' : ''} ${[6,13,19,25,31].includes(i) ? 'dg-map-cell-mid' : ''}`} />
                ))}
              </div>
              <div className="dg-map-footer">
                <span>LOC_ACTIVE: CODE_771.A</span>
                <span>SIGNAL: 98%</span>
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
                className={`dg-export-btn ${isEditingDoc ? 'dg-export-active' : ''}`}
                onClick={() => setIsEditingDoc(!isEditingDoc)}
                style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
              >
                {isEditingDoc ? <Save size={12} /> : <Edit2 size={12} />}
                {isEditingDoc ? 'SAVE_DRAFT' : 'EDIT_DRAFT'}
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
                  
                  {isEditingDoc ? (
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
