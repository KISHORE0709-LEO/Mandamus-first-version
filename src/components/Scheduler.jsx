import React, { useState } from 'react';
import { Shield, Zap, MoreHorizontal, ChevronLeft, ChevronRight, Clock, AlertTriangle, X } from 'lucide-react';
import './Scheduler.css';

const slots = [
  { priority: 'PRIORITY_ALPHA', date: 'MARCH 12, 2024', time: '09:30 AM EST', room: 'COURTROOM 4B', primary: true, reason: 'Selected because all required documents are verified and both parties’ lead counsels are available.' },
  { priority: 'SECONDARY_BETA', date: 'MARCH 14, 2024', time: '02:00 PM EST', room: 'COURTROOM 1A', primary: false, reason: 'Fallback slot based on historical court throughput on Thursday afternoons. Judge schedule confirmed.' },
  { priority: 'TERTIARY_GAMMA', date: 'MARCH 18, 2024', time: '11:00 AM EST', room: 'VIRTUAL CHAMBER 9', primary: false, reason: 'Remote hearing recommended due to out-of-state witnesses. No physical courtroom required.' },
];

const prereqs = ['Affidavit_A-12', 'Evidence_Manifest', 'Jurisdiction_Scan', 'Witness_List'];

const adjournments = [
  { date: 'JAN 15, 2024', title: 'Motion to Suppress', desc: 'Granted. 30-day discovery window opened for respondent. Delay due to late evidence submission.', active: true },
  { date: 'DEC 04, 2023', title: 'Standard Continuance', desc: 'Administrative delay due to bench unavailability (Judge on leave).', active: false },
  { date: 'NOV 12, 2023', title: 'Service Extension', desc: 'Defendant requested additional time to secure counsel representation.', active: false },
];

const DAYS = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
const calRows = [
  [{ n: 26, dim: true }, { n: 27, dim: true }, { n: 28, dim: true }, { n: 29, dim: true }, { n: 1 }, { n: 2 }, { n: 3 }],
  [{ n: 4 }, { n: 5 }, { n: 6 }, { n: 7 }, { n: 8 }, { n: 9 }, { n: 10 }],
  [{ n: 11 }, { n: 12, today: true }, { n: 13 }, { n: 14, marked: true }, { n: 15 }, { n: 16 }, { n: 17 }],
];

const ReadinessGauge = ({ value = 87.5 }) => {
  const r = 70, cx = 90, cy = 90;
  const total = Math.PI * r;
  const fill = (value / 100) * total;
  const d = `M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`;
  return (
    <div className="sc-gauge-wrap">
      <svg viewBox="0 0 180 100" className="sc-gauge-svg">
        <path d={d} fill="none" stroke="#1a1a1a" strokeWidth="10" strokeLinecap="round" />
        <path d={d} fill="none" stroke="#e02020" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={`${fill} ${total}`} />
      </svg>
      <div className="sc-gauge-center">
        <span className="sc-gauge-val">{value}%</span>
        <span className="sc-gauge-lbl">OPTIMAL</span>
      </div>
    </div>
  );
};

export default function Scheduler() {
  const [calMonth] = useState('MARCH 2024');
  const [showConflict, setShowConflict] = useState(true);

  return (
    <div className="sc-page">

      {/* ── HEADER ── */}
      <div className="sc-header">
        <div className="sc-header-left">
          <h1 className="sc-title">HEARING_SCHEDULER</h1>
          <div className="sc-case-ref">
            <span className="sc-ref-bar" />
            <span className="sc-ref-text">Ref: STATE VS. KRYPTON CORP [CR-2024-9921]</span>
          </div>
        </div>
        <div className="sc-header-right">
          <button className="sc-btn-ghost">EXPORT_LOGS</button>
          <button className="sc-btn-outline">REQUEST_ADJOURNMENT</button>
        </div>
      </div>

      {/* ── GRID ── */}
      <div className="sc-grid">

        {/* ── LEFT: READINESS ── */}
        <div className="sc-panel">
          <div className="sc-panel-title"><Shield size={13} /> READINESS_SCORE</div>
          <ReadinessGauge value={87.5} />

          <div className="sc-divider" />

          <div className="sc-missing-label">MISSING_ITEMS</div>
          <div className="sc-blocker">
            <div className="sc-blocker-top">
              <span className="sc-blocker-tag">BLOCKER_STATUS</span>
              <span className="sc-blocker-bang">!</span>
            </div>
            <div className="sc-blocker-text">Waiting on: Defendant Counsel Confirmation</div>
          </div>
          <div className="sc-pending-item">
            <div className="sc-pending-label">PENDING_REVIEW</div>
            <div className="sc-pending-text">Archival Evidence Validation</div>
          </div>

          <div className="sc-divider" />

          <div className="sc-prereq-label">PREREQUISITES_MET</div>
          <div className="sc-prereq-tags">
            {prereqs.map(p => <span className="sc-prereq-tag" key={p}>{p}</span>)}
          </div>
        </div>

        {/* ── CENTER: RECOMMENDATIONS ── */}
        <div className="sc-center">
          <div className="sc-center-title"><Zap size={13} /> SYSTEM_RECOMMENDATIONS</div>
          <p className="sc-center-sub">AI analysis suggests the following slots based on judicial availability and opposing counsel schedules.</p>

          {/* ── CONFLICT ALERT ── */}
          {showConflict && (
            <div className="sc-conflict-box">
              <div className="sc-conflict-header">
                <div className="sc-conflict-title-wrap">
                  <AlertTriangle size={15} className="sc-conflict-icon" />
                  <span className="sc-conflict-title">SCHEDULING CONFLICT DETECTED</span>
                </div>
                <button className="sc-conflict-dismiss" onClick={() => setShowConflict(false)}>
                  <X size={15} />
                </button>
              </div>
              <div className="sc-conflict-body">
                <div className="sc-conflict-row">
                  <span className="sc-conflict-label">REQUESTED_SLOT:</span> 
                  <span className="sc-conflict-val">MARCH 10, 2024 · 10:00 AM EST</span>
                </div>
                <div className="sc-conflict-row">
                  <span className="sc-conflict-label">CONFLICT_REASON:</span> 
                  <span className="sc-conflict-val sc-conflict-reason-text">Opposing counsel logged simultaneous trial. Bench unavailable.</span>
                </div>
                
                <div className="sc-conflict-alts-label">NEURAL_SUGGESTED_ALTERNATIVES:</div>
                <div className="sc-conflict-alts">
                  <button className="sc-alt-btn">MARCH 11 · 01:30 PM EST <ChevronRight size={13} /></button>
                  <button className="sc-alt-btn">MARCH 15 · 09:00 AM EST <ChevronRight size={13} /></button>
                </div>
              </div>
            </div>
          )}

          <div className="sc-slots">
            {slots.map((s, i) => (
              <div key={i} className={`sc-slot ${s.primary ? 'sc-slot-primary' : ''}`}>
                <div className="sc-slot-priority">{s.priority}</div>
                <div className="sc-slot-date">{s.date}</div>
                <div className="sc-slot-time">{s.time} · {s.room}</div>
                
                <div className="sc-slot-reason">
                  <span className="sc-reason-label">REASON:</span> {s.reason}
                </div>

                <div className="sc-slot-actions">
                  <button className={`sc-confirm-btn ${s.primary ? 'sc-confirm-active' : ''}`}>CONFIRM_SLOT</button>
                  <button className="sc-more-btn"><MoreHorizontal size={15} /></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── RIGHT: CALENDAR + HISTORY ── */}
        <div className="sc-right">

          <div className="sc-panel sc-cal-panel">
            <div className="sc-cal-header">
              <span className="sc-cal-title">CALENDAR_VIEW</span>
              <div className="sc-cal-nav">
                <button className="sc-cal-btn"><ChevronLeft size={13} /></button>
                <button className="sc-cal-btn"><ChevronRight size={13} /></button>
              </div>
            </div>
            <div className="sc-cal-grid">
              {DAYS.map((d, i) => <div key={i} className="sc-cal-day-hdr">{d}</div>)}
              {calRows.map((row, ri) =>
                row.map((cell, ci) => (
                  <div key={`${ri}-${ci}`}
                    className={`sc-cal-cell ${cell.dim ? 'sc-cal-dim' : ''} ${cell.today ? 'sc-cal-today' : ''} ${cell.marked ? 'sc-cal-marked' : ''}`}>
                    {cell.n}
                  </div>
                ))
              )}
            </div>
          </div>

          <div className="sc-panel sc-hist-panel">
            <div className="sc-hist-title"><Clock size={13} /> ADJOURNMENT_HISTORY</div>
            {adjournments.map((a, i) => (
              <div key={i} className="sc-hist-item">
                <div className="sc-hist-dot-col">
                  <div className={`sc-hist-dot ${a.active ? 'sc-hist-dot-active' : ''}`} />
                  {i < adjournments.length - 1 && <div className="sc-hist-line" />}
                </div>
                <div className="sc-hist-content">
                  <div className="sc-hist-date">{a.date}</div>
                  <div className={`sc-hist-name ${!a.active ? 'sc-hist-name-dim' : ''}`}>{a.title}</div>
                  <div className="sc-hist-desc">{a.desc}</div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}
