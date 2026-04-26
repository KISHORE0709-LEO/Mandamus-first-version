import React, { useState } from 'react';
import { FileUp, CheckCircle2, Search, ChevronRight, Download } from 'lucide-react';
import './Summarizer.css';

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

export default function Summarizer() {
  const [, setScanning] = useState(false);

  return (
    <div className="sr-page">

      {/* ── HEADER ── */}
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

      {/* ── INGEST ROW ── */}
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
          <button className="sr-scan-btn" onClick={() => setScanning(true)}>INITIALIZE SCAN</button>
        </div>
      </div>

      {/* ── RESULTS ── */}
      <div className="sr-body">

        {/* LEFT */}
        <div className="sr-left">

          <div className="sr-case-top">
            <div className="sr-tags">
              <span className="sr-tag sr-tag-solid">CRIMINAL_PETITION</span>
              <span className="sr-tag sr-tag-outline">! UNDERTRIAL_PRIORITY</span>
            </div>
            <h2 className="sr-case-name">STATE VS. MALHOTRA</h2>
            <div className="sr-case-meta">
              <span>CASE_ID: ND-2024-991A</span>
              <span>JURISDICTION: DELHI HIGH COURT</span>
              <span>📅 FILING: 12-OCT-2021</span>
            </div>
            <div className="sr-pending">⚠ PENDING_DURATION: 3 YEARS</div>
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
            {[
              'Incident occurred on 14th August at 23:45 IST. Primary allegation involves unauthorized data egress from a restricted judicial server node.',
              'Defendant was apprehended at Terminal 3 (IGI) with two hardware tokens matching the decryption signature of the State Archives.',
              'Interrogation reports suggest a third-party financier, currently tagged as "UNIDENTIFIED_ENTITY_B".',
            ].map((txt, i) => (
              <div className="sr-fact" key={i}>
                <span className="sr-fact-n">0{i + 1}</span>
                <p>{txt}</p>
              </div>
            ))}
          </div>

          <div className="sr-section">
            <div className="sr-sec-title">CORE LEGAL QUESTIONS</div>
            <ul className="sr-bullets">
              <li>Does the possession of encrypted hardware constitute 'Theft' under IPC Section 378?</li>
              <li>Applicability of Section 66 of IT Act in cases of 'Intent to Disclose' without actual data transmission.</li>
              <li>Validity of digital warrants issued post-apprehension under CrPC 165.</li>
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

          <button className="sr-cta">
            <Search size={18} />
            <div className="sr-cta-txt">
              <span className="sr-cta-main">SEND TO PRECEDENT FINDER</span>
              <span className="sr-cta-sub">EXECUTE NEURAL DEEP-SEARCH FOR SIMILAR LEGAL PRECEDENTS</span>
            </div>
            <ChevronRight size={20} />
          </button>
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
