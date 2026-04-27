import React, { useState, useEffect } from 'react';
import { ExternalLink, SlidersHorizontal, ArrowRight, Terminal } from 'lucide-react';
import {
  ComposedChart, Bar, Line, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import './PrecedentFinder.css';

const courtLevels = ['ALL', 'SUPREME', 'HIGH_COURT', 'DISTRICT'];
const timeWindows = ['LAST_5Y', 'HISTORICAL'];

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

export default function PrecedentFinder({ onTabChange }) {
  const [query, setQuery] = useState('');
  const [summaryContext, setSummaryContext] = useState(null);
  const [activeLevel, setActiveLevel] = useState('ALL');
  const [activeTime, setActiveTime] = useState('HISTORICAL');
  const [selected, setSelected] = useState(new Set());
  const [expandedCard, setExpandedCard] = useState(null);
  const [cases, setCases] = useState([]);
  const [graphData, setGraphData] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('mandamus_summary');
    if (stored) {
      const parsed = JSON.parse(stored);
      setSummaryContext(parsed);
      const q = parsed.legalQuestions?.[0] || parsed.caseName || '';
      setQuery(q);
      // Auto-trigger search with full context
      searchPrecedents(q, parsed);
    }
    
    // Fetch frequency data
    fetch('http://localhost:8000/precedent/frequency')
      .then(res => res.json())
      .then(data => {
        const formattedData = data.years.map((year, i) => ({
          year: String(year),
          all: data.courts.all_courts[i],
          supreme: data.courts.supreme_court[i],
          bombay: data.courts.bombay_hc[i],
          delhi: data.courts.delhi_hc[i],
          orissa: data.courts.orissa_hc[i],
          patna: data.courts.patna_hc[i]
        }));
        setGraphData(formattedData);
      })
      .catch(err => console.error("Error fetching frequency data:", err));
  }, []);

  const searchPrecedents = (q = query, ctx = summaryContext) => {
    setLoading(true);
    setCases([]);
    fetch('http://localhost:8000/precedent/search', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        query: q, 
        court_level: activeLevel, 
        temporal_window: activeTime,
        case_type: ctx?.caseType,
        key_facts: ctx?.facts,
        ipc_sections: ctx?.statutes,
        core_legal_questions: ctx?.legalQuestions
      })
    })
    .then(res => res.json())
    .then(data => {
      setCases(data.results || []);
      setLoading(false);
    })
    .catch(err => {
      console.error("Search error:", err);
      setLoading(false);
    });
  };

  const handleDraftNav = () => {
    const selectedCaseObjects = cases.filter(c => selected.has(c.case_id));
    localStorage.setItem('mandamus_precedents', JSON.stringify(selectedCaseObjects));
    if (onTabChange) onTabChange('draft');
  };

  const scoreColor = (s) => s >= 96 ? '#e02020' : s >= 90 ? '#888' : '#555';

  return (
    <div className="pf-page">

      {/* SEARCH BAR */}
      <div className="pf-search-bar">
        <Terminal size={18} className="pf-search-icon" />
        <input 
          className="pf-query-text" 
          style={{ background: 'transparent', border: 'none', color: '#e02020', width: '100%', outline: 'none', fontFamily: 'Inter', fontSize: '0.8rem' }}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && searchPrecedents()}
          placeholder="Enter legal query, fact pattern, or IPC sections..."
        />
        <button className="pf-reanalyze" onClick={searchPrecedents}>
          {loading ? 'SEARCHING...' : 'RE_ANALYZE'}
        </button>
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
          <span className="pf-results-count">RESULTS_LOADED: {cases.length < 10 ? `0${cases.length}` : cases.length}</span>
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
        {cases.map(c => (
          <div key={c.case_id} className={`pf-card ${selected.has(c.case_id) ? 'pf-card-selected' : ''}`}>
            <div className="pf-card-main">

              <div className="pf-card-top">
                <button
                  className={`pf-checkbox ${selected.has(c.case_id) ? 'pf-checked' : ''}`}
                  onClick={() => toggle(c.case_id)}
                >
                  {selected.has(c.case_id) && <span className="pf-check">✓</span>}
                </button>
                {selected.has(c.case_id) && <span className="pf-selected-tag">SELECTED</span>}
                <span className="pf-court-tag">{c.court || 'UNKNOWN COURT'}</span>
                <span className="pf-citation">{c.citation || 'NO CITATION'} · YEAR: {c.year}</span>
              </div>

              <h3 className="pf-case-title">{c.case_name}</h3>
              <p className="pf-excerpt">{c.outcome_summary}</p>

              <div className="pf-reason" style={{ border: '1px solid #e02020', background: 'rgba(224, 32, 32, 0.05)', padding: '12px' }}>
                <span className="pf-reason-label" style={{ color: '#e02020' }}>REASON_FOR_MATCH:</span> {c.reason_for_match}
              </div>

              <div className="pf-tags">
                {(c.tags || []).map((t, idx) => (
                  <span key={idx} className={`pf-tag ${t.startsWith('+') ? 'pf-tag-match' : ''}`}>{t}</span>
                ))}
              </div>

              <div className="pf-expand-section">
                <button 
                  className="pf-expand-toggle" 
                  onClick={() => setExpandedCard(expandedCard === c.case_id ? null : c.case_id)}
                >
                  {expandedCard === c.case_id ? 'COLLAPSE SUMMARY' : 'VIEW FULL SUMMARY'}
                </button>
                {expandedCard === c.case_id && (
                  <div className="pf-full-summary">
                    {c.outcome_summary}
                  </div>
                )}
              </div>
            </div>

            <div className="pf-card-score">
              <div className="pf-score-num" style={{ color: scoreColor(c.similarity_score), fontSize: '2.5rem', fontWeight: '900' }}>
                {c.similarity_score}<span className="pf-score-pct">%</span>
              </div>
              <div className="pf-score-lbl">SIMILARITY_SCORE</div>
              
              <div style={{ marginTop: '15px', borderTop: '1px solid #1a1a1a', paddingTop: '10px' }}>
                <div style={{ fontSize: '0.6rem', color: '#555', display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                  <span>SEMANTIC</span>
                  <span>{c.semantic_match}%</span>
                </div>
                <div style={{ fontSize: '0.6rem', color: '#555', display: 'flex', justifyContent: 'space-between' }}>
                  <span>FULL_TEXT</span>
                  <span>{c.full_text_match}%</span>
                </div>
              </div>

              <button className="pf-fulltext" style={{ marginTop: 'auto' }}>FULL_TEXT <ExternalLink size={11} /></button>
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
          <button className="pf-draft-btn" onClick={handleDraftNav}>USE_IN_DRAFT_GENERATOR <ArrowRight size={16} /></button>
        </div>
      )}

    </div>
  );
}
