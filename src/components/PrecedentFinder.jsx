import React, { useState } from 'react';
import { ExternalLink, SlidersHorizontal, ArrowRight, Terminal } from 'lucide-react';
import './PrecedentFinder.css';

const cases = [
  {
    id: 1,
    court: 'SUPREME_COURT',
    citation: '[2021] SGHC 142',
    jurisdiction: 'SIN',
    title: 'Standard Chartered Bank v. Noble Resources Ltd',
    excerpt: '"Held that the director\'s actions in authorizing unsecured loans to shell companies constituted a clear breach of fiduciary duty despite claims of commercial justification."',
    tags: ['ASSET_DIVERSION', 'FALSIFIED_LEDGERS', 'SHADOW_DIRECTOR', '+4_MATCHES'],
    score: 98.2,
    selected: true,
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
    selected: false,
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
    selected: true,
  },
];

const courtLevels = ['SUPREME', 'HIGH_COURT', 'DISTRICT'];
const timeWindows = ['LAST_5Y', 'HISTORICAL'];

export default function PrecedentFinder() {
  const [query] = useState('Breach of fiduciary duty in minority shareholder oppression cases...');
  const [activeLevel, setActiveLevel] = useState('SUPREME');
  const [activeTime, setActiveTime] = useState('HISTORICAL');
  const [selected, setSelected] = useState(new Set([1, 3]));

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

      {/* CASE CARDS */}
      <div className="pf-cases">
        {cases.map(c => (
          <div key={c.id} className={`pf-card ${selected.has(c.id) ? 'pf-card-selected' : ''}`}>
            <div className="pf-card-main">

              <div className="pf-card-top">
                <button
                  className={`pf-checkbox ${selected.has(c.id) ? 'pf-checked' : ''}`}
                  onClick={() => toggle(c.id)}
                >
                  {selected.has(c.id) && <span className="pf-check">✓</span>}
                </button>
                <span className="pf-court-tag">{c.court}</span>
                <span className="pf-citation">{c.citation} · JURISDICTION: {c.jurisdiction}</span>
              </div>

              <h3 className="pf-case-title">{c.title}</h3>
              <p className="pf-excerpt">{c.excerpt}</p>

              <div className="pf-tags">
                {c.tags.map(t => (
                  <span key={t} className={`pf-tag ${t.startsWith('+') ? 'pf-tag-match' : ''}`}>{t}</span>
                ))}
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

      {/* BOTTOM BAR */}
      <div className="pf-bottom-bar">
        <div className="pf-selected-count">{selected.size < 10 ? `0${selected.size}` : selected.size}</div>
        <div className="pf-bottom-info">
          <span className="pf-bottom-main">CASES_SELECTED</span>
          <span className="pf-bottom-sub">READY_FOR_DRAFTING</span>
        </div>
        <button className="pf-clear" onClick={() => setSelected(new Set())}>CLEAR_QUEUE</button>
        <button className="pf-draft-btn">USE_IN_DRAFT_GENERATOR <ArrowRight size={16} /></button>
      </div>

    </div>
  );
}
