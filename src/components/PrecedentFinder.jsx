import React, { useState } from 'react';
import { ExternalLink, SlidersHorizontal, ArrowRight, Terminal } from 'lucide-react';
import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import './PrecedentFinder.css';

const initialCases = [
  {
    id: 1,
    court: 'SUPREME_COURT',
    citation: '[2021] SGHC 142',
    jurisdiction: 'SIN',
    title: 'Standard Chartered Bank v. Noble Resources Ltd',
    excerpt: '"Held that the director\'s actions in authorizing unsecured loans to shell companies constituted a clear breach of fiduciary duty despite claims of commercial justification."',
    tags: ['ASSET_DIVERSION', 'FALSIFIED_LEDGERS', 'SHADOW_DIRECTOR', '+4_MATCHES'],
    score: 98.2,
    reason: 'Matched key factual pattern: unauthorized data/asset egress. Shared concepts: Fiduciary Breach, Section 403 (Dishonest Misappropriation).',
    fullSummary: 'The Supreme Court analyzed the boundaries of fiduciary duty under corporate law, determining that deliberate concealment of unauthorized transfers to Special Purpose Vehicles (SPVs) not only breached contractual trust but established fraudulent intent. This precedent directly supports arguments against defendants who claim routine commercial practice as a defense for obscured transactions.',
  },
  {
    id: 2,
    court: 'US_DISTRICT_COURT',
    citation: '441 F.3D 122',
    jurisdiction: 'US-SDNY',
    title: 'Madoff Asset Management v. Picard',
    excerpt: '"Determined that consistent patterns of asset stripping through complex SPV structures established fraudulent intent under common law principles."',
    tags: ['SPV_STRUCTURES', 'FRAUDULENT_INTENT', '+2_MATCHES'],
    score: 94.7,
    reason: 'Correlates with third-party financier involvement and systemic misdirection of funds/data across multiple jurisdictions.',
    fullSummary: 'The District Court established that repeated use of shell entities to transfer assets away from the primary operational pool constitutes bad faith. This case provides a foundational argument for piercing the corporate veil when dealing with deliberate obfuscation of financial or digital assets.',
  },
  {
    id: 3,
    court: 'HIGH_COURT_HK',
    citation: '[2023] HKCFI 912',
    jurisdiction: 'HKG',
    title: 'Tencent Holdings v. Huya Live Platforms',
    excerpt: '"Court granted injunctive relief where evidence showed a systematic pattern of diverting corporate opportunities to competitors."',
    tags: ['INJUNCTIVE_RELIEF', 'COMPETITOR_DIVERT', '+1_MATCH'],
    score: 89.1,
    reason: 'Direct match for requested remedy: digital warrants and immediate injunctive relief under IP and IT Act equivalents.',
    fullSummary: 'In granting an immediate injunction, the High Court emphasized the perishable nature of digital evidence. The court validated warrantless, urgent digital freezes when the intent to transmit proprietary data to unauthorized third parties was demonstrably imminent. Highly relevant to CrPC 165 arguments.',
  },
];

const courtLevels = ['SUPREME', 'HIGH_COURT', 'DISTRICT'];
const timeWindows = ['LAST_5Y', 'HISTORICAL'];

const graphData = [
  { year: '1990', all: 2,  supreme: 1,  bombay: 0, delhi: 1, orissa: 0, patna: 0 },
  { year: '1993', all: 11, supreme: 4,  bombay: 2, delhi: 3, orissa: 1, patna: 0 },
  { year: '1995', all: 5,  supreme: 2,  bombay: 1, delhi: 1, orissa: 0, patna: 0 },
  { year: '1997', all: 7,  supreme: 3,  bombay: 1, delhi: 2, orissa: 0, patna: 0 },
  { year: '1999', all: 6,  supreme: 2,  bombay: 2, delhi: 1, orissa: 0, patna: 0 },
  { year: '2001', all: 4,  supreme: 1,  bombay: 1, delhi: 1, orissa: 0, patna: 0 },
  { year: '2003', all: 8,  supreme: 3,  bombay: 2, delhi: 2, orissa: 0, patna: 0 },
  { year: '2005', all: 13, supreme: 5,  bombay: 3, delhi: 3, orissa: 1, patna: 0 },
  { year: '2007', all: 10, supreme: 4,  bombay: 2, delhi: 2, orissa: 1, patna: 0 },
  { year: '2009', all: 14, supreme: 5,  bombay: 3, delhi: 3, orissa: 1, patna: 1 },
  { year: '2011', all: 20, supreme: 7,  bombay: 4, delhi: 5, orissa: 2, patna: 1 },
  { year: '2013', all: 17, supreme: 6,  bombay: 4, delhi: 4, orissa: 1, patna: 1 },
  { year: '2015', all: 48, supreme: 14, bombay: 9, delhi: 12, orissa: 5, patna: 3 },
  { year: '2017', all: 27, supreme: 9,  bombay: 6, delhi: 6, orissa: 3, patna: 2 },
  { year: '2019', all: 43, supreme: 13, bombay: 9, delhi: 10, orissa: 4, patna: 3 },
  { year: '2021', all: 31, supreme: 10, bombay: 7, delhi: 7, orissa: 3, patna: 3 },
  { year: '2023', all: 133,supreme: 35, bombay: 28, delhi: 30, orissa: 18, patna: 14 },
  { year: '2024', all: 116,supreme: 30, bombay: 24, delhi: 26, orissa: 16, patna: 12 },
  { year: '2025', all: 79, supreme: 20, bombay: 16, delhi: 18, orissa: 10, patna: 8 },
];

const LEGEND = [
  { key: 'supreme', label: 'Supreme Court of India', color: '#e02020' },
  { key: 'bombay',  label: 'Bombay High Court',      color: '#c0392b' },
  { key: 'delhi',   label: 'Delhi High Court',        color: '#7f1d1d' },
  { key: 'orissa',  label: 'Orissa High Court',       color: '#991b1b' },
  { key: 'patna',   label: 'Patna High Court',        color: '#450a0a' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: '#0d0d0d', border: '1px solid #2a2a2a', padding: '10px 14px', fontFamily: 'Inter, sans-serif' }}>
      <div style={{ fontSize: '0.65rem', color: '#888', marginBottom: 6, letterSpacing: '0.06em' }}>{label}</div>
      {payload.map(p => (
        <div key={p.dataKey} style={{ fontSize: '0.72rem', color: p.color, marginBottom: 2 }}>
          {p.name}: <strong>{p.value}</strong>
        </div>
      ))}
    </div>
  );
};

export default function PrecedentFinder() {
  const [query] = useState('Breach of fiduciary duty in minority shareholder oppression cases...');
  const [activeLevel, setActiveLevel] = useState('SUPREME');
  const [activeTime, setActiveTime] = useState('HISTORICAL');
  const [selected, setSelected] = useState(new Set([1, 3]));
  const [expandedCard, setExpandedCard] = useState(null);

  const toggle = (id) => {
    setSelected(prev => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const scoreColor = (s) => s >= 96 ? '#e02020' : s >= 90 ? '#888' : '#555';

  return (
    <div className="pf-page">

      {/* SEARCH BAR */}
      <div className="pf-search-bar">
        <Terminal size={18} className="pf-search-icon" />
        <span className="pf-query-text">{query}</span>
        <button className="pf-reanalyze">RE_ANALYZE</button>
      </div>

      {/* FILTERS */}
      <div className="pf-filters">
        <div className="pf-filter-group">
          <span className="pf-filter-label">COURT_LEVEL_SELECTOR</span>
          <div className="pf-filter-btns">
            {courtLevels.map(l => (
              <button key={l}
                className={`pf-filter-btn ${activeLevel === l ? 'pf-filter-active' : ''}`}
                onClick={() => setActiveLevel(l)}>{l}</button>
            ))}
          </div>
        </div>

        <div className="pf-filter-group">
          <span className="pf-filter-label">TEMPORAL_WINDOW</span>
          <div className="pf-filter-btns">
            {timeWindows.map(t => (
              <button key={t}
                className={`pf-filter-btn ${activeTime === t ? 'pf-filter-active' : ''}`}
                onClick={() => setActiveTime(t)}>{t}</button>
            ))}
          </div>
        </div>

        <div className="pf-filter-right">
          <button className="pf-adv-btn"><SlidersHorizontal size={13} /> ADVANCED_FILTERS</button>
          <span className="pf-results-count">RESULTS_LOADED: 42</span>
        </div>
      </div>

      <div className="pf-divider" />

      {/* PRECEDENT FREQUENCY GRAPH */}
      <div className="pf-graph-section">
        <div className="pf-graph-header">
          <span className="pf-graph-title">PRECEDENT_FREQUENCY_ANALYSIS</span>
          <span className="pf-graph-sub">CASE VOLUME BY COURT · TEMPORAL DISTRIBUTION</span>
        </div>
        <div className="pf-legend">
          <div className="pf-legend-item">
            <div className="pf-legend-line" />
            <span>All Courts</span>
          </div>
          {LEGEND.map(l => (
            <div className="pf-legend-item" key={l.key}>
              <div className="pf-legend-box" style={{ background: l.color }} />
              <span>{l.label}</span>
            </div>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <ComposedChart data={graphData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
            <CartesianGrid stroke="#1a1a1a" strokeDasharray="" vertical={true} />
            <XAxis dataKey="year" tick={{ fill: '#555', fontSize: 10, fontFamily: 'Inter' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fill: '#555', fontSize: 10, fontFamily: 'Inter' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            {LEGEND.map(l => (
              <Bar key={l.key} dataKey={l.key} name={l.label} stackId="a" fill={l.color} opacity={0.85} />
            ))}
            <Line type="monotone" dataKey="all" name="All Courts" stroke="#e02020"
              strokeWidth={2} dot={{ r: 3, fill: '#e02020', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#e02020' }} />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      <div className="pf-divider" />

      {/* CASE CARDS */}
      <div className="pf-cases">
        {initialCases.map(c => (
          <div key={c.id} className={`pf-card ${selected.has(c.id) ? 'pf-card-selected' : ''}`}>
            <div className="pf-card-main">

              <div className="pf-card-top">
                <button
                  className={`pf-checkbox ${selected.has(c.id) ? 'pf-checked' : ''}`}
                  onClick={() => toggle(c.id)}
                >
                  {selected.has(c.id) && <span className="pf-check">✓</span>}
                </button>
                {selected.has(c.id) && <span className="pf-selected-tag">SELECTED</span>}
                <span className="pf-court-tag">{c.court}</span>
                <span className="pf-citation">{c.citation} · JURISDICTION: {c.jurisdiction}</span>
              </div>

              <h3 className="pf-case-title">{c.title}</h3>
              <p className="pf-excerpt">{c.excerpt}</p>

              <div className="pf-reason">
                <span className="pf-reason-label">REASON_FOR_MATCH:</span> {c.reason}
              </div>

              <div className="pf-tags">
                {c.tags.map(t => (
                  <span key={t} className={`pf-tag ${t.startsWith('+') ? 'pf-tag-match' : ''}`}>{t}</span>
                ))}
              </div>

              <div className="pf-expand-section">
                <button 
                  className="pf-expand-toggle" 
                  onClick={() => setExpandedCard(expandedCard === c.id ? null : c.id)}
                >
                  {expandedCard === c.id ? 'COLLAPSE SUMMARY' : 'VIEW FULL SUMMARY'}
                </button>
                {expandedCard === c.id && (
                  <div className="pf-full-summary">
                    {c.fullSummary}
                  </div>
                )}
              </div>
            </div>

            <div className="pf-card-score">
              <div className="pf-score-num" style={{ color: scoreColor(c.score) }}>
                {c.score}<span className="pf-score-pct">%</span>
              </div>
              <div className="pf-score-lbl">SEMANTIC_MATCH</div>
              <button className="pf-fulltext">FULL_TEXT <ExternalLink size={11} /></button>
            </div>
          </div>
        ))}
      </div>

      {/* BOTTOM BAR — only shows when cases selected */}
      {selected.size > 0 && (
        <div className="pf-bottom-bar">
          <div className="pf-selected-count">{selected.size < 10 ? `0${selected.size}` : selected.size}</div>
          <div className="pf-bottom-info">
            <span className="pf-bottom-main">CASES_SELECTED</span>
            <span className="pf-bottom-sub">READY_FOR_DRAFTING</span>
          </div>
          <button className="pf-clear" onClick={() => setSelected(new Set())}>CLEAR_QUEUE</button>
          <button className="pf-draft-btn">USE_IN_DRAFT_GENERATOR <ArrowRight size={16} /></button>
        </div>
      )}

    </div>
  );
}
