import React, { useState, useEffect, useRef } from 'react';
import * as echarts from 'echarts';
import { 
  LayoutDashboard, 
  TrendingUp, 
  Coins, 
  LineChart, 
  Database, 
  Sparkles, 
  Clock, 
  AlertTriangle, 
  CheckCircle2, 
  PlusCircle, 
  Upload, 
  Search, 
  Info,
  Calendar,
  Layers,
  HelpCircle,
  Percent,
  Gauge,
  ShieldAlert,
  Edit2,
  Save,
  X
} from 'lucide-react';
import { parseMeetingSummary } from './parser';
import { PRE_COMPILED_MEETINGS, PROJECT_TEAM } from './meetingsData';
import citraLogoWhite from './assets/citra_logo_white.png';
import PostmortemView from './PostmortemView.jsx';
import { findSimilarRisk, consolidateDuplicateRisks, syncRiskToRelatedSections } from './riskProtocol';

// Normalize risk metrics to number
const parseRiskMetric = (val) => {
  if (typeof val === 'number') return val;
  if (!val) return 3;
  const s = val.toString().toLowerCase().trim();
  if (s === 'high' || s === 'critical' || s === 'red' || s === '5') return 4;
  if (s === 'medium' || s === 'yellow' || s === '3') return 3;
  if (s === 'low' || s === 'green' || s === '1' || s === '2') return 2;
  const num = parseInt(s);
  return isNaN(num) ? 3 : num;
};

// Sub-Component: Decision Dependency & Scope Evolution Graph
function DecisionGraph({ decisions }) {
  const [selectedId, setSelectedId] = useState(null);
  
  // Calculate dynamic topological levels for Decisions
  const levels = {};
  const getLevel = (decId) => {
    if (levels[decId] !== undefined) return levels[decId];
    const dec = decisions.find(d => d.id === decId);
    if (!dec || !dec.dependsOn || dec.dependsOn.length === 0) {
      levels[decId] = 0;
      return 0;
    }
    let maxParentLevel = 0;
    dec.dependsOn.forEach(pId => {
      maxParentLevel = Math.max(maxParentLevel, getLevel(pId));
    });
    levels[decId] = maxParentLevel + 1;
    return levels[decId];
  };
  
  decisions.forEach(d => getLevel(d.id));
  
  // Group decisions by level
  const cols = {};
  decisions.forEach(d => {
    const lvl = levels[d.id] || 0;
    if (!cols[lvl]) cols[lvl] = [];
    cols[lvl].push(d);
  });
  
  const maxLvl = Math.max(...Object.keys(cols).map(Number), 0);
  
  // Trace ancestors and descendants for selected highlights
  const getAncestors = (decId, visited = new Set()) => {
    if (visited.has(decId)) return visited;
    visited.add(decId);
    const dec = decisions.find(d => d.id === decId);
    if (dec && dec.dependsOn) {
      dec.dependsOn.forEach(pId => getAncestors(pId, visited));
    }
    return visited;
  };
  
  const getDescendants = (decId, visited = new Set()) => {
    if (visited.has(decId)) return visited;
    visited.add(decId);
    decisions.forEach(d => {
      if (d.dependsOn && d.dependsOn.includes(decId)) {
        getDescendants(d.id, visited);
      }
    });
    return visited;
  };
  
  const highlightedNodes = new Set();
  if (selectedId) {
    getAncestors(selectedId, highlightedNodes);
    getDescendants(selectedId, highlightedNodes);
  }
  
  // Layout parameters
  const nodeWidth = 200;
  const nodeHeight = 110;
  const gapX = 80;
  const gapY = 30;
  const paddingX = 40;
  const paddingY = 40;
  
  const positions = {};
  
  for (let l = 0; l <= maxLvl; l++) {
    const nodes = cols[l] || [];
    nodes.forEach((n, idx) => {
      positions[n.id] = {
        x: paddingX + l * (nodeWidth + gapX),
        y: paddingY + idx * (nodeHeight + gapY)
      };
    });
  }
  
  const containerWidth = paddingX * 2 + (maxLvl + 1) * (nodeWidth + gapX) - gapX;
  
  let maxRows = 0;
  Object.values(cols).forEach(arr => {
    maxRows = Math.max(maxRows, arr.length);
  });
  const containerHeight = paddingY * 2 + maxRows * (nodeHeight + gapY) - gapY;
  
  // Draw connection lines
  const lines = [];
  decisions.forEach(child => {
    if (child.dependsOn) {
      child.dependsOn.forEach(pId => {
        const parentPos = positions[pId];
        const childPos = positions[child.id];
        if (parentPos && childPos) {
          const isHighlighted = selectedId 
            ? (highlightedNodes.has(pId) && highlightedNodes.has(child.id) && 
               (getAncestors(child.id).has(pId) || getDescendants(pId).has(child.id)))
            : false;
            
          lines.push({
            id: `line-${pId}-${child.id}`,
            x1: parentPos.x + nodeWidth,
            y1: parentPos.y + nodeHeight / 2,
            x2: childPos.x - 4,
            y2: childPos.y + nodeHeight / 2,
            highlighted: isHighlighted
          });
        }
      });
    }
  });
  
  return (
    <div style={{ padding: '16px' }}>
      <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h3 style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-main)' }}>Decision Dependency & Scope Evolution Graph</h3>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            Visualizes decisions chronologically (left to right) and their scope dependencies. Click a node to trace its impact path.
          </p>
        </div>
        {selectedId && (
          <button 
            className="btn btn-sm" 
            onClick={() => setSelectedId(null)}
            style={{ backgroundColor: 'var(--input-bg)', color: 'var(--text-main)', border: '1px solid var(--border-light)' }}
          >
            Clear Highlight
          </button>
        )}
      </div>
      
      <div style={{ 
        width: '100%', 
        overflowX: 'auto', 
        backgroundColor: 'var(--code-bg)', 
        borderRadius: '8px', 
        border: '1px solid var(--border-light)',
        minHeight: '320px'
      }}>
        <div style={{ 
          width: `${Math.max(containerWidth, 800)}px`, 
          height: `${Math.max(containerHeight, 350)}px`, 
          position: 'relative'
        }}>
          {/* SVG Connection Lines */}
          <svg style={{ 
            position: 'absolute', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%', 
            pointerEvents: 'none',
            zIndex: 5
          }}>
            <defs>
              <marker id="arrow-default" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#f59e0b" />
              </marker>
              <marker id="arrow-dimmed" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#94a3b8" fillOpacity="0.3" />
              </marker>
              <marker id="arrow-highlight" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="9" markerHeight="9" orient="auto">
                <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0284c7" />
              </marker>
            </defs>
            {lines.map(l => {
              const dx = Math.abs(l.x2 - l.x1) * 0.5;
              const pathD = `M ${l.x1} ${l.y1} C ${l.x1 + dx} ${l.y1}, ${l.x2 - dx} ${l.y2}, ${l.x2} ${l.y2}`;
              
              const strokeColor = selectedId 
                ? (l.highlighted ? '#0284c7' : 'rgba(148, 163, 184, 0.25)') 
                : '#f59e0b';
              const strokeWidth = l.highlighted ? 3 : 2;
              const markerEnd = selectedId 
                ? (l.highlighted ? 'url(#arrow-highlight)' : 'url(#arrow-dimmed)') 
                : 'url(#arrow-default)';

              return (
                <path
                  key={l.id}
                  d={pathD}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  markerEnd={markerEnd}
                  style={{ transition: 'stroke 0.2s, stroke-width 0.2s' }}
                />
              );
            })}
          </svg>
          
          {/* Node Cards */}
          {decisions.map(d => {
            const pos = positions[d.id] || { x: 0, y: 0 };
            const isSelected = selectedId === d.id;
            const isHighlighted = selectedId ? highlightedNodes.has(d.id) : true;
            
            return (
              <div
                key={d.id}
                onClick={() => setSelectedId(d.id)}
                style={{
                  position: 'absolute',
                  left: `${pos.x}px`,
                  top: `${pos.y}px`,
                  width: `${nodeWidth}px`,
                  height: `${nodeHeight}px`,
                  backgroundColor: isSelected ? 'rgba(255, 240, 130, 0.15)' : '#1c1610',
                  border: isSelected ? '2px solid #FFF082' : (isHighlighted ? '1px solid rgba(238, 236, 230, 0.15)' : '1px solid rgba(255,255,255,0.03)'),
                  borderRadius: '6px',
                  padding: '8px 10px',
                  cursor: 'pointer',
                  zIndex: isSelected ? 10 : 2,
                  boxShadow: isSelected ? '0 0 15px rgba(255, 240, 130, 0.2)' : '0 4px 6px rgba(0,0,0,0.15)',
                  opacity: selectedId ? (isHighlighted ? 1 : 0.2) : 1,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'opacity 0.2s, transform 0.2s, border 0.2s, background-color 0.2s',
                  transform: isSelected ? 'scale(1.03)' : 'scale(1)'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontFamily: 'monospace', fontWeight: 'bold', fontSize: '11px', color: isSelected ? '#FFF082' : 'rgba(255,255,255,0.5)' }}>
                      {d.id}
                    </span>
                    <span style={{ 
                      fontSize: '9px', 
                      padding: '2px 4px', 
                      borderRadius: '3px', 
                      backgroundColor: 'rgba(255,255,255,0.05)', 
                      color: 'rgba(255,255,255,0.4)',
                      whiteSpace: 'nowrap'
                    }}>
                      {d.date}
                    </span>
                  </div>
                  <div style={{ 
                    fontSize: '11px', 
                    color: '#ffffff', 
                    lineHeight: '1.3',
                    overflow: 'hidden',
                    display: '-webkit-box',
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical',
                    textOverflow: 'ellipsis'
                  }}>
                    {d.decision}
                  </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '9px', color: 'rgba(255,255,255,0.4)', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '4px' }}>
                  <span style={{ textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap', maxWidth: '100px' }}>
                    App: {d.approver.split(' ')[0]}
                  </span>
                  <span style={{ color: d.category && d.category.includes('Timeline') ? '#82CBFA' : d.category && d.category.includes('Costing') ? '#FFF082' : '#EEECE6' }}>
                    {(d.category || 'Other').split(' ')[0]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      
      {/* Selected Decision Detail */}
      {selectedId && (
        <div style={{ 
          marginTop: '16px', 
          padding: '12px 16px', 
          backgroundColor: 'rgba(255, 240, 130, 0.05)', 
          border: '1px solid rgba(255, 240, 130, 0.2)', 
          borderRadius: '6px'
        }}>
          {(() => {
            const d = decisions.find(x => x.id === selectedId);
            if (!d) return null;
            return (
              <div>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '6px' }}>
                  <span style={{ fontWeight: 'bold', color: '#FFF082', fontSize: '13px' }}>[{d.id}]</span>
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>Date: {d.date}</span>
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>| Category: {d.category || 'Other / General'}</span>
                  <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)' }}>| Approver: {d.approver}</span>
                </div>
                <div style={{ fontSize: '13px', color: '#ffffff', fontWeight: 500 }}>{d.decision}</div>
                {d.dependsOn && d.dependsOn.length > 0 && (
                  <div style={{ marginTop: '8px', fontSize: '12px', color: 'rgba(255,255,255,0.4)', display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <span>Depends on:</span>
                    {d.dependsOn.map(pId => (
                      <span 
                        key={pId} 
                        onClick={() => setSelectedId(pId)}
                        style={{ color: '#82CBFA', cursor: 'pointer', textDecoration: 'underline', fontWeight: 'bold' }}
                      >
                        {pId}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}

// Sub-Component: Risks 5x5 Heatmap Matrix
function RiskHeatmap({ risks, onFilterChange }) {
  const [selectedCell, setSelectedCell] = useState(null);
  
  // Matrix holds list of risks in each cell
  const grid = Array(5).fill(0).map(() => Array(5).fill(0).map(() => []));
  
  risks.forEach(r => {
    if (r.status.toLowerCase() === 'closed') return;
    const p = parseRiskMetric(r.probability);
    const i = parseRiskMetric(r.impact);
    const rIdx = 5 - p;
    const cIdx = i - 1;
    if (rIdx >= 0 && rIdx < 5 && cIdx >= 0 && cIdx < 5) {
      grid[rIdx][cIdx].push(r);
    }
  });
  
  const handleCellClick = (p, i) => {
    if (selectedCell && selectedCell.p === p && selectedCell.i === i) {
      setSelectedCell(null);
      onFilterChange(null);
    } else {
      setSelectedCell({ p, i });
      onFilterChange({ p, i });
    }
  };
  
  const getCellColor = (p, i) => {
    const score = p * i;
    if (score >= 12) return { bg: 'rgba(239, 68, 68, 0.22)', border: '#ef4444', hoverBg: 'rgba(239, 68, 68, 0.40)' };
    if (score >= 6) return { bg: 'rgba(245, 158, 11, 0.22)', border: '#f59e0b', hoverBg: 'rgba(245, 158, 11, 0.40)' };
    return { bg: 'rgba(2, 132, 199, 0.18)', border: '#0284c7', hoverBg: 'rgba(2, 132, 199, 0.35)' };
  };
  
  return (
    <div style={{ 
      display: 'flex', 
      gap: '24px', 
      flexWrap: 'wrap', 
      marginBottom: '20px', 
      padding: '16px', 
      backgroundColor: 'var(--code-bg)', 
      borderRadius: '8px', 
      border: '1px solid var(--border-light)' 
    }}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '12px' }}>Risk Matrix Mapping (P {'\u00d7'} I)</h4>
        <div style={{ display: 'flex' }}>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center', 
            width: '24px', 
            writingMode: 'vertical-rl', 
            transform: 'rotate(180deg)', 
            fontSize: '11px', 
            color: 'var(--text-muted)', 
            fontWeight: 500 
          }}>
            Probability (Likelihood) →
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {Array(5).fill(0).map((_, rIdx) => {
              const pVal = 5 - rIdx;
              return (
                <div key={pVal} style={{ display: 'flex', gap: '4px', alignItems: 'center' }}>
                  <span style={{ width: '12px', textAlign: 'right', fontSize: '10px', color: 'var(--text-muted)', marginRight: '4px' }}>{pVal}</span>
                  {Array(5).fill(0).map((_, cIdx) => {
                    const iVal = cIdx + 1;
                    const cellRisks = grid[rIdx][cIdx];
                    const isCellSelected = selectedCell && selectedCell.p === pVal && selectedCell.i === iVal;
                    const cellColor = getCellColor(pVal, iVal);
                    
                    return (
                      <div
                        key={iVal}
                        onClick={() => handleCellClick(pVal, iVal)}
                        style={{
                          width: '42px',
                          height: '42px',
                          backgroundColor: isCellSelected ? cellColor.hoverBg : cellColor.bg,
                          border: isCellSelected ? `2.5px solid ${cellColor.border}` : `1.5px solid ${cellColor.border}`,
                          borderRadius: '6px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          cursor: 'pointer',
                          position: 'relative',
                          transition: 'all 0.15s ease'
                        }}
                        title={`Probability: ${pVal}, Impact: ${iVal} (${cellRisks.length} active risks)`}
                      >
                        {cellRisks.length > 0 && (
                          <span style={{ 
                            fontSize: '12px', 
                            fontWeight: '900', 
                            color: '#000000',
                            backgroundColor: '#ffffff',
                            padding: '2px 7px',
                            borderRadius: '10px',
                            boxShadow: '0 2px 5px rgba(0, 0, 0, 0.25)',
                            border: `1px solid ${cellColor.border}`,
                            lineHeight: 1
                          }}>
                            {cellRisks.length}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
            <div style={{ display: 'flex', gap: '4px', paddingLeft: '16px', marginTop: '4px' }}>
              {Array(5).fill(0).map((_, cIdx) => (
                <span key={cIdx} style={{ width: '42px', textAlign: 'center', fontSize: '10px', color: 'var(--text-muted)' }}>{cIdx + 1}</span>
              ))}
            </div>
            <div style={{ textAlign: 'center', paddingLeft: '16px', fontSize: '11px', color: 'var(--text-muted)', fontWeight: 500, marginTop: '2px' }}>
              Impact (Severity) →
            </div>
          </div>
        </div>
      </div>
      
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', minWidth: '200px' }}>
        <div>
          <h4 style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '8px' }}>Risk Legend</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '11px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: 'rgba(255, 90, 60, 0.15)', border: '1px dashed #FF5A3C', borderRadius: '2px' }} />
              <span style={{ color: 'var(--text-passion-color, #FF5A3C)', fontWeight: 600 }}>High Exposure (12 - 25)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: 'rgba(255, 240, 130, 0.15)', border: '1px dashed #f59e0b', borderRadius: '2px' }} />
              <span style={{ color: 'var(--text-lemon-color, #FFF082)', fontWeight: 600 }}>Medium Exposure (6 - 11)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ width: '12px', height: '12px', backgroundColor: 'rgba(130, 203, 250, 0.15)', border: '1px dashed #0284c7', borderRadius: '2px' }} />
              <span style={{ color: 'var(--text-blue-color, #82CBFA)', fontWeight: 600 }}>Low Exposure (1 - 5)</span>
            </div>
          </div>
        </div>
        
        {selectedCell ? (
          <div style={{ marginTop: '12px', padding: '8px 12px', backgroundColor: 'var(--input-bg)', borderRadius: '4px', border: '1px solid var(--border-light)' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-main)', fontWeight: 500 }}>
              Filtered: P = {selectedCell.p}, I = {selectedCell.i}
            </span>
            <p style={{ fontSize: '10px', color: 'var(--text-muted)', margin: '4px 0 0' }}>
              Showing cell risks. Click the cell again to clear.
            </p>
          </div>
        ) : (
          <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)', margin: 0 }}>
            Click any cell in the 5x5 matrix to filter the risks register table to that specific score.
          </p>
        )}
      </div>
    </div>
  );
}

function ensureUniqueIds(parsed) {
  if (!parsed || !parsed.metadata || !parsed.metadata.meetingId) return;
  const mtgNum = parsed.metadata.meetingId.replace(/\D/g, '');
  
  if (parsed.actionItems) {
    parsed.actionItems.forEach((act, idx) => {
      if (act.id.startsWith('ACT-') && !act.id.includes('-' + mtgNum)) {
        act.id = `ACT-${mtgNum}-${String(idx + 1).padStart(2, '0')}`;
      }
    });
  }
  if (parsed.decisions) {
    parsed.decisions.forEach((dec, idx) => {
      if (dec.id.startsWith('DEC-') && !dec.id.includes('-' + mtgNum)) {
        dec.id = `DEC-${mtgNum}-${String(idx + 1).padStart(2, '0')}`;
      }
    });
  }
  if (parsed.risks) {
    parsed.risks.forEach((rsk, idx) => {
      if (rsk.id.startsWith('RSK-') && !rsk.id.includes('-' + mtgNum)) {
        rsk.id = `RSK-${mtgNum}-${String(idx + 1).padStart(2, '0')}`;
      }
    });
  }
  if (parsed.issues) {
    parsed.issues.forEach((iss, idx) => {
      if (iss.id.startsWith('ISS-') && !iss.id.includes('-' + mtgNum)) {
        iss.id = `ISS-${mtgNum}-${String(idx + 1).padStart(2, '0')}`;
      }
    });
  }
}

// Baseline Fallback definition (legacy code placeholder)
const INITIAL_BASELINE_MEETING = PRE_COMPILED_MEETINGS[0];

export default function App() {
  const [meetings, setMeetings] = useState(PRE_COMPILED_MEETINGS);
  const [activeMeetingId, setActiveMeetingId] = useState("MTG-011");
  const [activeTab, setActiveTab] = useState("dashboard");
  const [activeRegTab, setActiveRegTab] = useState("decisions");
  const [searchQuery, setSearchQuery] = useState("");
  const [rawText, setRawText] = useState("");
  const [parsedTempMeeting, setParsedTempMeeting] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [loading, setLoading] = useState(true);
  const [manualStatuses, setManualStatuses] = useState(() => {
    const saved = localStorage.getItem('prj045_manual_statuses');
    return saved ? JSON.parse(saved) : {};
  });
  const [riskFilter, setRiskFilter] = useState(null);
  const [actionStatusFilter, setActionStatusFilter] = useState("All");
  const [customRiskOverrides, setCustomRiskOverrides] = useState(() => {
    const saved = localStorage.getItem('prj045_custom_risk_overrides');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('prj045_custom_risk_overrides', JSON.stringify(customRiskOverrides));
  }, [customRiskOverrides]);
  const [editingRisk, setEditingRisk] = useState(null);

  // ECharts refs
  const perfTrendRef = useRef(null);
  const riskPieRef = useRef(null);
  const progressCurveRef = useRef(null);
  const budgetBarRef = useRef(null);
  const forecastRef = useRef(null);

  // Chart instances
  const chartInstances = useRef({});

  // 1. Fetch and Load all meetings on mount
  useEffect(() => {
    async function loadAllMeetings() {
      try {
        const response = await fetch('/meetings/index.json');
        if (!response.ok) {
          setMeetings(PRE_COMPILED_MEETINGS);
          setActiveMeetingId(PRE_COMPILED_MEETINGS[PRE_COMPILED_MEETINGS.length - 1].metadata.meetingId);
          setLoading(false);
          return;
        }
        const manifest = await response.json();
        
        const loaded = [];
        for (const filename of manifest) {
          const numMatch = filename.match(/minutes\s+(\d+)/i);
          const num = numMatch ? parseInt(numMatch[1]) : null;
          
          if (num && num >= 1 && num <= 11) {
            const preCompiled = PRE_COMPILED_MEETINGS[num - 1];
            if (preCompiled) {
              loaded.push(preCompiled);
              continue;
            }
          }
          
          const res = await fetch(`/meetings/${filename}`);
          if (res.ok) {
            const mdText = await res.text();
            const parsed = parseMeetingSummary(mdText);
            
            if (!parsed.metadata.meetingId || parsed.metadata.meetingId === 'MTG-XXX') {
              const generatedId = numMatch ? `MTG-${String(numMatch[1]).padStart(3, '0')}` : `MTG-${String(loaded.length + 1).padStart(3, '0')}`;
              parsed.metadata.meetingId = generatedId;
            }
            
            ensureUniqueIds(parsed);
            
            if (parsed.metrics.bpi === undefined) parsed.metrics.bpi = 1.0;
            if (parsed.metrics.spi === undefined) parsed.metrics.spi = 1.0;
            
            loaded.push(parsed);
          }
        }
        
        if (loaded.length > 0) {
          loaded.sort((a, b) => {
            const idA = parseInt(a.metadata.meetingId.replace(/\D/g, '')) || 0;
            const idB = parseInt(b.metadata.meetingId.replace(/\D/g, '')) || 0;
            return idA - idB;
          });
          
          const uniqueLoaded = [];
          const seenIds = new Set();
          for (const m of loaded) {
            const baseId = m.metadata.meetingId;
            if (!seenIds.has(baseId)) {
              seenIds.add(baseId);
              uniqueLoaded.push(m);
            } else {
              let suffix = 2;
              while (seenIds.has(`${baseId}-${suffix}`)) suffix++;
              m.metadata.meetingId = `${baseId}-${suffix}`;
              seenIds.add(m.metadata.meetingId);
              uniqueLoaded.push(m);
            }
          }
          
          setMeetings(uniqueLoaded);
          setActiveMeetingId(uniqueLoaded[uniqueLoaded.length - 1].metadata.meetingId);
        } else {
          setMeetings(PRE_COMPILED_MEETINGS);
          setActiveMeetingId(PRE_COMPILED_MEETINGS[PRE_COMPILED_MEETINGS.length - 1].metadata.meetingId);
        }
      } catch (err) {
        console.warn("Could not fetch index.json, using precompiled meetings data.", err);
        setMeetings(PRE_COMPILED_MEETINGS);
        setActiveMeetingId(PRE_COMPILED_MEETINGS[PRE_COMPILED_MEETINGS.length - 1].metadata.meetingId);
      } finally {
        setLoading(false);
      }
    }
    loadAllMeetings();
  }, []);

  // --- Chronological State Engine Accumulation ---
  const curIdx = meetings.findIndex(m => m.metadata.meetingId === activeMeetingId);
  const activeTimeline = meetings.slice(0, curIdx !== -1 ? curIdx + 1 : 1);
  const currentMeeting = meetings[curIdx] || meetings[0] || INITIAL_BASELINE_MEETING;

  // 1. Accumulate Decisions
  const accumulatedDecisions = [];
  activeTimeline.forEach(m => {
    if (m.decisions && m.decisions.length > 0) {
      m.decisions.forEach(d => {
        if (!accumulatedDecisions.find(ad => ad.id === d.id)) {
          accumulatedDecisions.push({ ...d, originMeeting: m.metadata.meetingId });
        }
      });
    }
  });

  // 2. Accumulate Action Items (keeping unmentioned items open)
  const accumulatedActions = {};
  activeTimeline.forEach(m => {
    if (m.actionItems && m.actionItems.length > 0) {
      m.actionItems.forEach(a => {
        if (accumulatedActions[a.id]) {
          accumulatedActions[a.id] = {
            ...accumulatedActions[a.id],
            description: a.description || accumulatedActions[a.id].description,
            assignee: a.assignee || accumulatedActions[a.id].assignee,
            deadline: a.deadline || accumulatedActions[a.id].deadline,
            status: a.status || accumulatedActions[a.id].status
          };
        } else {
          accumulatedActions[a.id] = { ...a, originMeeting: m.metadata.meetingId, meetingDate: a.meetingDate || m.meeting.date };
        }
      });
    }
  });
  
  // Apply manual status overrides and map to binary status (Open/Closed)
  const actionList = Object.values(accumulatedActions).map(a => {
    let status = a.status;
    if (manualStatuses[a.id]) {
      status = manualStatuses[a.id];
    }
    const isClosed = status && (status.toLowerCase() === 'closed' || status.toLowerCase() === 'done');
    return { ...a, status: isClosed ? 'Closed' : 'Open' };
  });

  // 3. Accumulate Risks
  const accumulatedRisks = {};
  activeTimeline.forEach(m => {
    if (m.risks && m.risks.length > 0) {
      m.risks.forEach(r => {
        if (accumulatedRisks[r.id]) {
          accumulatedRisks[r.id] = {
            ...accumulatedRisks[r.id],
            description: r.description || accumulatedRisks[r.id].description,
            probability: r.probability !== undefined ? r.probability : accumulatedRisks[r.id].probability,
            impact: r.impact !== undefined ? r.impact : accumulatedRisks[r.id].impact,
            owner: r.owner || accumulatedRisks[r.id].owner,
            mitigation: r.mitigation || accumulatedRisks[r.id].mitigation,
            status: r.status || accumulatedRisks[r.id].status
          };
        } else {
          accumulatedRisks[r.id] = { ...r, originMeeting: m.metadata.meetingId };
        }
      });
    }
  });

  const riskList = Object.values(accumulatedRisks).map(r => {
    if (customRiskOverrides[r.id]) {
      return { ...r, ...customRiskOverrides[r.id] };
    }
    return r;
  });



  // Render ECharts whenever data or active tab changes
  useEffect(() => {
    if (loading) return;

    const cleanChart = (key) => {
      if (chartInstances.current[key]) {
        chartInstances.current[key].dispose();
        chartInstances.current[key] = null;
      }
    };

    const isLight = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
    const chartTextColor = isLight ? '#475569' : 'rgba(255, 255, 255, 0.6)';
    const chartLineColor = isLight ? '#cbd5e1' : 'rgba(255, 255, 255, 0.1)';
    const chartSplitColor = isLight ? '#e2e8f0' : 'rgba(255, 255, 255, 0.05)';
    const chartTooltipBg = isLight ? '#ffffff' : '#140F0A';
    const chartTooltipBorder = isLight ? '#cbd5e1' : 'rgba(238, 236, 230, 0.15)';
    const chartTooltipText = isLight ? '#0f172a' : '#ffffff';

    if (activeTab === 'dashboard') {
      // 1. Performance Trend Chart
      if (perfTrendRef.current) {
        cleanChart('perfTrend');
        const categories = meetings.map(m => m.metadata.meetingId);
        const spiData = meetings.map(m => m.metrics.spi);
        const bpiData = meetings.map(m => m.metrics.bpi);

        const chart = echarts.init(perfTrendRef.current);
        chart.setOption({
          tooltip: { trigger: 'axis', backgroundColor: chartTooltipBg, borderColor: chartTooltipBorder, textStyle: { color: chartTooltipText } },
          legend: { textStyle: { color: chartTextColor, fontFamily: 'Inter' }, bottom: 0 },
          grid: { left: '3%', right: '4%', bottom: '12%', containLabel: true },
          xAxis: { type: 'category', data: categories, axisLabel: { color: chartTextColor }, axisLine: { lineStyle: { color: chartLineColor } } },
          yAxis: { type: 'value', min: 0.8, max: 1.2, axisLabel: { color: chartTextColor }, splitLine: { lineStyle: { color: chartSplitColor } } },
          series: [
            { name: 'SPI (Schedule Index)', type: 'line', data: spiData, color: '#d97706', symbolSize: 8, lineStyle: { width: 3 } },
            { name: 'BPI (Budget Index)', type: 'line', data: bpiData, color: '#0284c7', symbolSize: 8, lineStyle: { width: 3 } }
          ]
        });
        chartInstances.current.perfTrend = chart;
      }

      // 2. Risk Exposure Pie (using accumulated active risks)
      if (riskPieRef.current) {
        cleanChart('riskPie');
        const riskCounts = { high: 0, medium: 0, low: 0 };
        riskList.forEach(r => {
          if (r.status.toLowerCase() === 'closed') return;
          const p = parseRiskMetric(r.probability);
          const i = parseRiskMetric(r.impact);
          const score = p * i;
          if (score >= 12) riskCounts.high++;
          else if (score >= 6) riskCounts.medium++;
          else riskCounts.low++;
        });

        const chart = echarts.init(riskPieRef.current);
        chart.setOption({
          tooltip: { trigger: 'item', backgroundColor: chartTooltipBg, borderColor: chartTooltipBorder, textStyle: { color: chartTooltipText } },
          legend: { textStyle: { color: chartTextColor }, top: '0%' },
          series: [
            {
              name: 'Risk Level',
              type: 'pie',
              radius: ['45%', '70%'],
              top: '10%',
              avoidLabelOverlap: false,
              label: { show: false },
              data: [
                { value: riskCounts.high, name: 'High Exposure', itemStyle: { color: '#ef4444' } },
                { value: riskCounts.medium, name: 'Medium Exposure', itemStyle: { color: '#f59e0b' } },
                { value: riskCounts.low, name: 'Low Exposure', itemStyle: { color: '#0284c7' } }
              ]
            }
          ]
        });
        chartInstances.current.riskPie = chart;
      }
    }

    if (activeTab === 'progress') {
      // 3. S-Curve
      if (progressCurveRef.current) {
        cleanChart('progressCurve');
        // Dynamic planned progress to match meeting length
        const sPlanned = meetings.map((_, idx) => {
          const ratio = idx / (meetings.length - 1 || 1);
          return Math.round(100 * (3 * ratio * ratio - 2 * ratio * ratio * ratio));
        });
        const sActual = meetings.map(m => m.metrics.progress);
        const categoriesX = meetings.map(m => m.metadata.meetingId);

        const chart = echarts.init(progressCurveRef.current);
        chart.setOption({
          tooltip: { trigger: 'axis', backgroundColor: chartTooltipBg, borderColor: chartTooltipBorder, textStyle: { color: chartTooltipText } },
          legend: { textStyle: { color: chartTextColor }, bottom: 0 },
          xAxis: { type: 'category', data: categoriesX, axisLabel: { color: chartTextColor } },
          yAxis: { type: 'value', min: 0, max: 100, axisLabel: { formatter: '{value}%', color: chartTextColor }, splitLine: { lineStyle: { color: chartSplitColor } } },
          series: [
            { name: 'Planned Progress', type: 'line', data: sPlanned, color: chartLineColor, lineStyle: { type: 'dashed' }, symbol: 'none' },
            { name: 'Actual Progress', type: 'line', data: sActual, color: '#d97706', symbolSize: 6, lineStyle: { width: 4 } }
          ]
        });
        chartInstances.current.progressCurve = chart;
      }
    }

    if (activeTab === 'cost') {
      // 4. Cost EAC Bar Chart
      if (budgetBarRef.current) {
        cleanChart('budgetBar');
        const categoriesCost = ['Structural', 'Steel Works', 'Finishing', 'Permits & Fees', 'Contingency'];
        const baseBudget = [5000000, 4000000, 2000000, 500000, 1000000];
        
        // Simulating variation in structural depending on decisions
        const variation = accumulatedDecisions.length > 5 ? 15000 : 0;
        const eacBudget = [5000000 + variation, 4000000, 2000000, 500000, 1000000];

        const chart = echarts.init(budgetBarRef.current);
        chart.setOption({
          tooltip: { trigger: 'axis', backgroundColor: chartTooltipBg, borderColor: chartTooltipBorder, textStyle: { color: chartTooltipText } },
          legend: { textStyle: { color: chartTextColor }, bottom: 0 },
          xAxis: { type: 'category', data: categoriesCost, axisLabel: { color: chartTextColor } },
          yAxis: { type: 'value', axisLabel: { color: chartTextColor }, splitLine: { lineStyle: { color: chartSplitColor } } },
          series: [
            { name: 'Approved Baseline', type: 'bar', data: baseBudget, color: '#0284c7', barMaxWidth: 30 },
            { name: 'Current Estimate (EAC)', type: 'bar', data: eacBudget, color: '#f59e0b', barMaxWidth: 30 }
          ]
        });
        chartInstances.current.budgetBar = chart;
      }
    }

    if (activeTab === 'forecasting') {
      // 5. Forecast Completion Chart
      if (forecastRef.current) {
        cleanChart('forecast');
        const plannedCompletionLine = [0, 25, 50, 75, 100];
        const spiFactor = currentMeeting.metrics.spi || 1.0;
        const projectedCompletionLine = [0, 25 * spiFactor, 50 * spiFactor, 75 * spiFactor, 100 * spiFactor];

        const chart = echarts.init(forecastRef.current);
        chart.setOption({
          tooltip: { trigger: 'axis', backgroundColor: chartTooltipBg, borderColor: chartTooltipBorder, textStyle: { color: chartTooltipText } },
          legend: { textStyle: { color: chartTextColor }, bottom: 0 },
          xAxis: { type: 'category', data: ['Q1 2026', 'Q2 2026', 'Q3 2026', 'Q4 2026', 'Q5 2026'], axisLabel: { color: chartTextColor } },
          yAxis: { type: 'value', min: 0, max: 100, axisLabel: { formatter: '{value}%', color: chartTextColor }, splitLine: { lineStyle: { color: chartSplitColor } } },
          series: [
            { name: 'Planned Schedule Baseline', type: 'line', data: plannedCompletionLine, color: chartLineColor, lineStyle: { type: 'dashed' }, symbol: 'none' },
            { name: 'SPI Trend Projection', type: 'line', data: projectedCompletionLine, color: '#ef4444', symbolSize: 6, lineStyle: { width: 3 } }
          ]
        });
        chartInstances.current.forecast = chart;
      }
    }

    const resizeHandler = () => {
      Object.values(chartInstances.current).forEach(c => {
        if (c) c.resize();
      });
    };
    window.addEventListener('resize', resizeHandler);

    return () => {
      window.removeEventListener('resize', resizeHandler);
    };
  }, [activeTab, activeMeetingId, loading, meetings, riskList]);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
  };

  const handleConsolidateRisks = () => {
    const result = consolidateDuplicateRisks(riskList);
    if (result.mergedCount > 0) {
      const updatedMap = { ...customRiskOverrides };
      result.consolidatedList.forEach(r => {
        updatedMap[r.id] = r;
      });
      setCustomRiskOverrides(updatedMap);
      alert(`[Risk Protocol] Deduplication Executed:\nMerged ${result.mergedCount} duplicate/similar risk entry(ies).\n\nAudit Trail:\n` + result.auditTrail.map(a => `- ${a.reason} (${a.similarityScore})`).join('\n'));
    } else {
      alert("[Risk Protocol] Scan Complete:\nNo duplicate or semantically redundant risk entries detected in the active register.");
    }
  };

  const handleSaveRisk = (updatedRisk) => {
    // Run similarity pre-check against other risks
    const similarMatch = findSimilarRisk(updatedRisk, riskList, 0.45);
    if (similarMatch && similarMatch.risk.id !== updatedRisk.id) {
      const confirmMerge = window.confirm(`[Risk Protocol Alert]\nThis risk is ${(similarMatch.score * 100).toFixed(0)}% semantically similar to existing entry "${similarMatch.risk.id}: ${similarMatch.risk.description.substring(0, 50)}...".\n\nWould you like to consolidate these entries under ${similarMatch.risk.id}?`);
      if (confirmMerge) {
        const mergedRisk = {
          ...similarMatch.risk,
          probability: Math.max(Number(similarMatch.risk.probability), Number(updatedRisk.probability)),
          impact: Math.max(Number(similarMatch.risk.impact), Number(updatedRisk.impact)),
          owner: updatedRisk.owner && updatedRisk.owner !== 'Unassigned' ? updatedRisk.owner : similarMatch.risk.owner,
          mitigation: `${similarMatch.risk.mitigation || ''} | Merged ${updatedRisk.id}: ${updatedRisk.mitigation || ''}`.trim(),
          status: updatedRisk.status
        };
        setCustomRiskOverrides(prev => ({
          ...prev,
          [similarMatch.risk.id]: mergedRisk
        }));
        setEditingRisk(null);
        return;
      }
    }

    setCustomRiskOverrides(prev => ({
      ...prev,
      [updatedRisk.id]: updatedRisk
    }));
    setEditingRisk(null);
  };

  // --- Calculations for Review Comparison Tab using accumulated state snapshots ---
  const prevTimeline = curIdx > 0 ? meetings.slice(0, curIdx) : [];
  
  const prevActions = {};
  prevTimeline.forEach(m => {
    if (m.actionItems && m.actionItems.length > 0) {
      m.actionItems.forEach(a => {
        if (prevActions[a.id]) {
          prevActions[a.id] = { ...prevActions[a.id], ...a };
        } else {
          prevActions[a.id] = { ...a };
        }
      });
    }
  });

  const prevRisks = {};
  prevTimeline.forEach(m => {
    if (m.risks && m.risks.length > 0) {
      m.risks.forEach(r => {
        if (prevRisks[r.id]) {
          prevRisks[r.id] = { ...prevRisks[r.id], ...r };
        } else {
          prevRisks[r.id] = { ...r };
        }
      });
    }
  });

  const newDecisionsCount = currentMeeting.decisions ? currentMeeting.decisions.length : 0;
  const newActionsCount = currentMeeting.actionItems ? currentMeeting.actionItems.length : 0;
  let newRisksCount = curIdx === 0 ? (currentMeeting.risks ? currentMeeting.risks.length : 0) : 0;
  let closedActionsCount = 0;
  let overdueActionsCount = 0;
  const comparisonLogs = [];

  if (curIdx > 0) {
    // 1. Actions Comparison
    Object.values(accumulatedActions).forEach(curAct => {
      const prevAct = prevActions[curAct.id];
      if (prevAct) {
        if ((prevAct.status.toLowerCase() !== 'closed' && prevAct.status.toLowerCase() !== 'done') && 
            (curAct.status.toLowerCase() === 'closed' || curAct.status.toLowerCase() === 'done')) {
          closedActionsCount++;
          comparisonLogs.push({
            id: `cmp-act-cls-${curAct.id}`,
            icon: CheckCircle2,
            color: 'text-green-accent',
            title: `Action Resolved (${curAct.id})`,
            desc: `Action item assigned to ${curAct.assignee || 'team'} was completed: "${curAct.description}"`
          });
        } else if (curAct.status.toLowerCase() === 'overdue') {
          overdueActionsCount++;
          comparisonLogs.push({
            id: `cmp-act-ovd-${curAct.id}`,
            icon: Clock,
            color: 'text-passion',
            title: `Action Overdue (${curAct.id})`,
            desc: `Action item is now overdue: "${curAct.description}"`
          });
        }
      } else {
        comparisonLogs.push({
          id: `cmp-act-new-${curAct.id}`,
          icon: PlusCircle,
          color: 'text-blue',
          title: `New Action Registered (${curAct.id})`,
          desc: `New assignment added: "${curAct.description}"`
        });
      }
    });

    // 2. Risks Comparison
    riskList.forEach(curRisk => {
      const prevRisk = prevRisks[curRisk.id];
      if (prevRisk) {
        if (prevRisk.probability !== curRisk.probability || prevRisk.impact !== curRisk.impact) {
          comparisonLogs.push({
            id: `cmp-rsk-chg-${curRisk.id}`,
            icon: AlertTriangle,
            color: 'text-yellow',
            title: `Risk Exposure Changed (${curRisk.id})`,
            desc: `Risk "${curRisk.description}" profile adjusted. Probability: ${prevRisk.probability} → ${curRisk.probability}. Impact: ${prevRisk.impact} → ${curRisk.impact}`
          });
        }
      } else {
        newRisksCount++;
        comparisonLogs.push({
          id: `cmp-rsk-new-${curRisk.id}`,
          icon: AlertTriangle,
          color: 'text-passion',
          title: `New Risk Identified (${curRisk.id})`,
          desc: `New threat logged: "${curRisk.description}" owned by ${curRisk.owner || 'Unassigned'}`
        });
      }
    });
  }

  // Schedule Forecasting details
  const spi = currentMeeting.metrics.spi || 1.0;
  const planDays = 532; 
  const estDays = planDays / spi;
  const variance = Math.round(estDays - planDays);

  const projectedCompletion = new Date("2027-12-15");
  projectedCompletion.setDate(projectedCompletion.getDate() + variance);
  const formattedProjectedDate = projectedCompletion.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });

  // Cost EAC details
  const totalBudget = 12500000;
  const variations = accumulatedDecisions.length > 5 ? 15000 : 0;
  const currentEAC = totalBudget + variations;

  // --- Upload Ingestion Handlers ---
  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileRead(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFileRead(e.target.files[0]);
    }
  };

  const handleFileRead = (file) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setRawText(e.target.result);
      const parsed = parseMeetingSummary(e.target.result);
      parsed.filename = file.name || `prj045 Prototype 1_PM_Meeting minutes ${parsed.metadata.meetingId ? parsed.metadata.meetingId.replace(/\D/g, '') : String(meetings.length + 1)}.md`;
      setParsedTempMeeting(parsed);
    };
    reader.readAsText(file);
  };

  const handleParseText = () => {
    if (rawText.trim()) {
      const parsed = parseMeetingSummary(rawText);
      parsed.filename = `prj045 Prototype 1_PM_Meeting minutes ${parsed.metadata.meetingId ? parsed.metadata.meetingId.replace(/\D/g, '') : String(meetings.length + 1)}.md`;
      setParsedTempMeeting(parsed);
    } else {
      alert("Please paste meeting summary markdown text or upload a file first.");
    }
  };

  const applyParsedData = async () => {
    if (!parsedTempMeeting) return;

    // Standardize meeting ID if needed
    if (!parsedTempMeeting.metadata.meetingId || parsedTempMeeting.metadata.meetingId === 'MTG-XXX') {
      parsedTempMeeting.metadata.meetingId = `MTG-${String(meetings.length + 1).padStart(3, '0')}`;
    }

    ensureUniqueIds(parsedTempMeeting);

    const meetingIdNum = parseInt(parsedTempMeeting.metadata.meetingId.replace(/\D/g, '')) || (meetings.length + 1);
    const filename = parsedTempMeeting.filename || `prj045 Prototype 1_PM_Meeting minutes ${meetingIdNum}.md`;

    const rawContentToSend = rawText;

    // Sync to backend filesystem
    try {
      const res = await fetch('/api/ingest-meeting', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ filename, content: rawContentToSend })
      });
      if (!res.ok) {
        console.error('Failed to save meeting summary on disk');
      }
    } catch (err) {
      console.error('Failed to make API request to ingest-meeting:', err);
    }

    const existingIdx = meetings.findIndex(m => m.metadata.meetingId === parsedTempMeeting.metadata.meetingId);
    let updatedMeetings = [...meetings];
    if (existingIdx !== -1) {
      updatedMeetings[existingIdx] = parsedTempMeeting;
    } else {
      updatedMeetings.push(parsedTempMeeting);
    }

    // Sort chronologically by ID
    updatedMeetings.sort((a, b) => {
      const idA = parseInt(a.metadata.meetingId.replace(/\D/g, '')) || 0;
      const idB = parseInt(b.metadata.meetingId.replace(/\D/g, '')) || 0;
      return idA - idB;
    });

    setMeetings(updatedMeetings);
    setActiveMeetingId(parsedTempMeeting.metadata.meetingId);
    setParsedTempMeeting(null);
    setRawText("");
    setActiveTab("dashboard");

    // Dynamic reload from server to align SQLite DB, local index, and React app state
    setTimeout(async () => {
      try {
        const response = await fetch('/meetings/index.json');
        if (response.ok) {
          const files = await response.json();
          const loaded = [];
          for (const file of files) {
            const res = await fetch(`/meetings/${file}`);
            if (res.ok) {
              const text = await res.text();
              const parsed = parseMeetingSummary(text);
              loaded.push(parsed);
            }
          }
          const uniqueLoaded = [];
          const seenIds = new Set();
          for (const m of loaded) {
            const baseId = m.metadata.meetingId;
            if (!seenIds.has(baseId)) {
              seenIds.add(baseId);
              uniqueLoaded.push(m);
            }
          }
          setMeetings(uniqueLoaded);
        }
      } catch (err) {
        console.warn("Could not fetch index.json, using precompiled meetings data.", err);
      }
    }, 1500);
  };

  const loadSample = async (num) => {
    try {
      const filename = num === 1 
        ? 'prj045 Prototype 1_PM_Meeting minutes 1.md' 
        : 'prj045 Prototype 1_PM_Meeting minutes 2.md';
      const res = await fetch(`/meetings/${filename}`);
      if (res.ok) {
        const text = await res.text();
        setRawText(text);
        const parsed = parseMeetingSummary(text);
        setParsedTempMeeting(parsed);
      }
    } catch (err) {
      alert("Could not load sample file. Verify it exists in your public/meetings folder.");
    }
  };

  const handleStatusChange = async (actionId, newStatus, description) => {
    setManualStatuses(prev => {
      const updated = { ...prev, [actionId]: newStatus };
      localStorage.setItem('prj045_manual_statuses', JSON.stringify(updated));
      return updated;
    });

    try {
      await fetch('/api/update-status', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id: actionId, description, status: newStatus })
      });
    } catch (err) {
      console.error('Failed to sync status update to backend:', err);
    }
  };


  // KPI helper styles
  const spiColorClass = spi >= 1.0 ? 'text-green-accent' : spi >= 0.9 ? 'text-yellow' : 'text-passion';
  const spiTextStatus = spi >= 1.0 ? 'On Track' : spi >= 0.9 ? 'Slight Delay' : 'Critical Delay';
  const cpiColorClass = currentMeeting.metrics.bpi >= 1.0 ? 'text-green-accent' : 'text-passion';
  const cpiTextStatus = currentMeeting.metrics.bpi >= 1.0 ? 'Within Budget' : 'Over Budget';

  // Registers Tab filter
  const filteredDecisions = accumulatedDecisions.filter(d => 
    d.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.decision.toLowerCase().includes(searchQuery.toLowerCase()) || 
    d.approver.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const filteredActionItems = actionList.filter(a => {
    const matchesSearch = a.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
      a.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (a.assignee && a.assignee.toLowerCase().includes(searchQuery.toLowerCase())) ||
      a.status.toLowerCase().includes(searchQuery.toLowerCase());
      
    if (actionStatusFilter && actionStatusFilter !== 'All') {
      return matchesSearch && a.status.toLowerCase() === actionStatusFilter.toLowerCase();
    }
    return matchesSearch;
  });

  const filteredRisks = riskList.filter(r => {
    const matchesSearch = r.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
      r.description.toLowerCase().includes(searchQuery.toLowerCase()) || 
      (r.owner && r.owner.toLowerCase().includes(searchQuery.toLowerCase())) || 
      r.status.toLowerCase().includes(searchQuery.toLowerCase());
      
    if (riskFilter) {
      const p = parseRiskMetric(r.probability);
      const i = parseRiskMetric(r.impact);
      return matchesSearch && p === riskFilter.p && i === riskFilter.i && r.status.toLowerCase() !== 'closed';
    }
    
    return matchesSearch;
  });



  const filteredTeam = (PROJECT_TEAM || []).filter(m => {
    return m.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.role.toLowerCase().includes(searchQuery.toLowerCase());
  });

  if (loading) {
    return (
      <div style={{ display: 'flex', height: '100vh', justifyContent: 'center', alignItems: 'center', backgroundColor: '#140F0A', color: '#ffffff', fontFamily: 'Outfit' }}>
        <div style={{ textAlign: 'center' }}>
          <div className="pulse-dot" style={{ width: 16, height: 16, margin: '0 auto 16px' }} />
          <h2 style={{ fontSize: 18, fontWeight: 600 }}>Loading Project Intel...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      {/* SIDEBAR NAVIGATION */}
      <aside className="sidebar">
        <div className="brand">
          <div className="logo-container">
            <img src={citraLogoWhite} className="citra-logo" alt="Citra" />
            <div className="logo-divider"></div>
            <div className="brand-text">
              <span className="brand-subtitle">Project Intel</span>
            </div>
          </div>
        </div>

        {/* Meeting Dropdown Selector */}
        <div className="project-selector">
          <label htmlFor="meeting-select">Meeting Session</label>
          <select 
            id="meeting-select" 
            className="custom-select"
            value={activeMeetingId}
            onChange={(e) => setActiveMeetingId(e.target.value)}
          >
            {meetings.map((mtg, idx) => (
              <option key={mtg.metadata.meetingId} value={mtg.metadata.meetingId}>
                {mtg.metadata.meetingId} ({mtg.meeting.date}) {idx === 0 ? ' [Baseline]' : ''}
              </option>
            ))}
          </select>
        </div>

        <nav className="nav-menu">
          <button className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => handleTabChange('dashboard')}>
            <LayoutDashboard /> Dashboard
          </button>
          <button className={`nav-item ${activeTab === 'progress' ? 'active' : ''}`} onClick={() => handleTabChange('progress')}>
            <Percent /> S-Curve Timeline
          </button>
          <button className={`nav-item ${activeTab === 'cost' ? 'active' : ''}`} onClick={() => handleTabChange('cost')}>
            <Coins /> Cost & Budget
          </button>
          <button className={`nav-item ${activeTab === 'forecasting' ? 'active' : ''}`} onClick={() => handleTabChange('forecasting')}>
            <TrendingUp /> Schedule Forecast
          </button>
          <button className={`nav-item ${activeTab === 'registers' ? 'active' : ''}`} onClick={() => handleTabChange('registers')}>
            <Database /> Registers Ledger
          </button>
          <button className={`nav-item ${activeTab === 'postmortem' ? 'active' : ''}`} onClick={() => handleTabChange('postmortem')}>
            <ShieldAlert /> Postmortem Report
          </button>
          <button className={`nav-item ${activeTab === 'upload' ? 'active' : ''}`} onClick={() => handleTabChange('upload')}>
            <Upload /> Ingest Summary
          </button>
        </nav>

        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="avatar">CM</div>
            <div className="user-info">
              <span className="user-name">Camilo Mogni</span>
              <span className="user-role">Project Manager</span>
            </div>
          </div>
        </div>
      </aside>

      {/* MAIN VIEWPORT */}
      <main className="main-content">
        <header className="top-header">
          <div>
            <h1 id="page-title">
              {activeTab === 'dashboard' && 'Executive Dashboard'}
              {activeTab === 'progress' && 'Timeline & S-Curve'}
              {activeTab === 'cost' && 'Cost EAC Audit'}
              {activeTab === 'forecasting' && 'Linear Forecast Analytics'}
              {activeTab === 'registers' && 'Consolidated Registers Ledger'}
              {activeTab === 'postmortem' && 'Postmortem & Learnings Retrospective'}
              {activeTab === 'upload' && 'Raw Meeting Summary Ingestion'}
            </h1>
            <p id="page-subtitle">
              Session: <strong>{currentMeeting.meeting.title || 'Untitled Session'}</strong> on {currentMeeting.meeting.date}
            </p>
          </div>
          <div className="header-right">
            <div className="status-badge">
              <div className="pulse-dot" />
              <span>Project Active</span>
            </div>
          </div>
        </header>

        <div className="tab-viewport">
          
          {/* TAB 1: EXECUTIVE DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="tab-pane active">
              {/* KPI Grid */}
              <div className="kpi-grid">
                <div className="kpi-card" style={{ borderLeft: '4px solid #82CBFA' }}>
                  <div className="kpi-header">
                    <span className="kpi-title">Overall Progress</span>
                    <Percent className="text-blue" size={18} />
                  </div>
                  <div className="kpi-value">{currentMeeting.metrics.progress}%</div>
                  <div className="kpi-subtext">Baseline Definition Reference</div>
                </div>

                <div className="kpi-card" style={{ borderLeft: '4px solid #C8E12D' }}>
                  <div className="kpi-header">
                    <span className="kpi-title">Schedule Index (SPI)</span>
                    <Gauge className="text-green-accent" size={18} />
                  </div>
                  <div className="kpi-value">{spi.toFixed(2)}</div>
                  <div className={`kpi-subtext ${spiColorClass}`} style={{ fontWeight: 600 }}>{spiTextStatus}</div>
                </div>

                <div className="kpi-card" style={{ borderLeft: '4px solid #0096A0' }}>
                  <div className="kpi-header">
                    <span className="kpi-title">Budget Index (BPI)</span>
                    <Coins className="text-trust" size={18} />
                  </div>
                  <div className="kpi-value">{(currentMeeting.metrics.bpi || 1.0).toFixed(2)}</div>
                  <div className={`kpi-subtext ${cpiColorClass}`} style={{ fontWeight: 600 }}>{cpiTextStatus}</div>
                </div>

                <div className="kpi-card" style={{ borderLeft: '4px solid #FF5A3C' }}>
                  <div className="kpi-header">
                    <span className="kpi-title">Active Risks & Actions</span>
                    <AlertTriangle className="text-passion" size={18} />
                  </div>
                  <div className="kpi-value">
                    {riskList.filter(r => r.status.toLowerCase() !== 'closed').length} / {actionList.filter(a => a.status.toLowerCase() !== 'closed' && a.status.toLowerCase() !== 'done').length}
                  </div>
                  <div className="kpi-subtext text-passion" style={{ fontWeight: 600 }}>Action Required</div>
                </div>
              </div>

              {/* Chart Rows */}
              <div className="visual-row">
                <div className="card glass flex-2">
                  <div className="card-header">
                    <h3>Project Performance Metrics Trend</h3>
                    <span className="card-action">BPI & SPI Trend over Meetings</span>
                  </div>
                  <div className="card-body">
                    <div ref={perfTrendRef} style={{ width: '100%', height: '260px' }} />
                  </div>
                </div>

                <div className="card glass flex-1">
                  <div className="card-header">
                    <h3>Risk Exposure Profile</h3>
                    <span className="card-action">Active risks by impact / probability</span>
                  </div>
                  <div className="card-body">
                    <div ref={riskPieRef} style={{ width: '100%', height: '260px' }} />
                  </div>
                </div>
              </div>

              {/* Action Item highlights & AI Insights */}
              <div className="visual-row" style={{ marginTop: '24px' }}>
                <div className="card glass table-card flex-1">
                  <div className="card-header">
                    <h3>Action Items Pending</h3>
                    <button className="btn btn-sm" onClick={() => handleTabChange('registers')}>View Registers</button>
                  </div>
                  <div className="card-body overflow-x" style={{ padding: 0 }}>
                    <table className="data-table">
                      <thead>
                        <tr>
                          <th>ID</th>
                          <th>Description</th>
                          <th>Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {actionList.filter(a => a.status.toLowerCase() !== 'closed' && a.status.toLowerCase() !== 'done').slice(0, 4).map(act => (
                          <tr key={act.id}>
                            <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{act.id}</td>
                            <td>{act.description}</td>
                            <td>
                              <span className={`badge ${
                                act.status.toLowerCase() === 'closed' || act.status.toLowerCase() === 'done' ? 'badge-success' : 
                                act.status.toLowerCase() === 'overdue' ? 'badge-danger' : 'badge-warning'
                              }`}>
                                {act.status}
                              </span>
                            </td>
                          </tr>
                        ))}
                        {actionList.filter(a => a.status.toLowerCase() !== 'closed' && a.status.toLowerCase() !== 'done').length === 0 && (
                          <tr>
                            <td colSpan="3" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>No action items logged for this session.</td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* AI Insights & Diagnostics */}
                <div className="card glass flex-1">
                  <div className="card-header">
                    <h3>AI Project Control Insights</h3>
                    <Sparkles className="text-lemon" size={18} />
                  </div>
                  <div className="card-body">
                    <div className="ai-insight-box">
                      <p><strong>Automatic Project Analysis:</strong></p>
                      <ul>
                        {spi < 1.0 ? (
                          <li>
                            <span className="text-passion">Schedule Slip Warning:</span> The project schedule is slipping (SPI: {spi.toFixed(2)}). Key delay vectors reside in design locks and coordinator alignment. Action items marked as overdue require urgent focus.
                          </li>
                        ) : (
                          <li>
                            <span className="text-green-accent">On Schedule:</span> Project is executing efficiently in terms of timeframe (SPI: {spi.toFixed(2)}).
                          </li>
                        )}
                        {(currentMeeting.metrics.bpi || 1.0) < 1.0 ? (
                          <li>
                            <span className="text-passion">Budget Variance:</span> Current Budget Performance Index is {(currentMeeting.metrics.bpi || 1.0).toFixed(2)}. Superstructure and structural pricing rates require review to prevent compounding overruns.
                          </li>
                        ) : (
                          <li>
                            <span className="text-green-accent">Budget Safeguard:</span> Financial operations are within scope and matching cashflow projections (BPI: {(currentMeeting.metrics.bpi || 1.0).toFixed(2)}).
                          </li>
                        )}
                        {riskList.filter(r => {
                          const p = parseRiskMetric(r.probability);
                          const i = parseRiskMetric(r.impact);
                          return (p >= 4 || i >= 4) && r.status.toLowerCase() !== 'closed';
                        }).length > 0 ? (
                          <li>
                            <span className="text-yellow">High Exposure Risks:</span> There are active high-level risk items logged (e.g., <em>{riskList.filter(r => {
                              const p = parseRiskMetric(r.probability);
                              const i = parseRiskMetric(r.impact);
                              return (p >= 4 || i >= 4) && r.status.toLowerCase() !== 'closed';
                            })[0].description}</em>). Ensure mitigation steps are fully implemented before next review.
                          </li>
                        ) : null}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Baseline Review Section */}
              <div className="card glass" style={{ marginTop: '24px' }}>
                <div className="card-header">
                  <h3>Meeting-to-Meeting Review & Comparison</h3>
                  <span className="card-action">Changes since previous logged session</span>
                </div>
                <div className="card-body">
                  <div className="review-stats-row">
                    <div className="review-stat">
                      <span className="num text-green-accent">{newDecisionsCount}</span>
                      <span className="lbl">New Decisions Logged</span>
                    </div>
                    <div className="review-stat">
                      <span className="num text-passion">{newRisksCount}</span>
                      <span className="lbl">New Risks Logged</span>
                    </div>
                    <div className="review-stat">
                      <span className="num text-yellow">{newActionsCount}</span>
                      <span className="lbl">New Actions Logged</span>
                    </div>
                  </div>
                  <hr className="review-divider" />
                  <div className="comparison-log-container">
                    {curIdx === 0 && (
                      <div className="comparison-card">
                        <Info className="text-blue" />
                        <div className="comparison-details">
                          <div className="comparison-title">Baseline Ingested</div>
                          <div className="comparison-desc">This is the baseline kickoff meeting ({currentMeeting.metadata.meetingId}). All registered values serve as the reference profile for future progress reports.</div>
                        </div>
                      </div>
                    )}
                    {comparisonLogs.map(log => {
                      const IconCmp = log.icon;
                      return (
                        <div className="comparison-card" key={log.id}>
                          <IconCmp className={log.color} />
                          <div className="comparison-details">
                            <div className="comparison-title">{log.title}</div>
                            <div className="comparison-desc">{log.desc}</div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: S-CURVE TIMELINE */}
          {activeTab === 'progress' && (
            <div className="tab-pane active">
              <div className="card glass">
                <div className="card-header">
                  <h2>Progress S-Curve & Timeline Tracking</h2>
                  <p>Compares actual cumulative progress against the baseline scheduled progress plan.</p>
                </div>
                <div className="card-body">
                  <div ref={progressCurveRef} style={{ width: '100%', height: '350px' }} />
                  
                  <div className="progress-details-grid" style={{ marginTop: '24px' }}>
                    <div className="detail-card">
                      <h4>Baseline Planned Completion</h4>
                      <p className="large-val">Dec 15, 2027</p>
                    </div>
                    <div className="detail-card">
                      <h4>Current Projected Completion</h4>
                      <p className={`large-val ${variance > 0 ? 'text-passion' : 'text-green-accent'}`}>{formattedProjectedDate}</p>
                    </div>
                    <div className="detail-card">
                      <h4>Schedule Variance</h4>
                      <p className={`large-val ${variance > 0 ? 'text-passion' : 'text-green-accent'}`}>{variance > 0 ? `+${variance}` : variance} days</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: COST & BUDGET */}
          {activeTab === 'cost' && (
            <div className="tab-pane active">
              <div className="card glass">
                <div className="card-header">
                  <h2>Cost and Budget Monitoring</h2>
                  <p>Budget Performance Index (BPI), Cost Overruns, and Resource allocations by meeting baselines.</p>
                </div>
                <div className="card-body">
                  <div className="visual-row">
                    <div className="flex-2">
                      <div ref={budgetBarRef} style={{ width: '100%', height: '320px' }} />
                    </div>
                    <div className="flex-1 cost-summary-card" style={{ padding: '0 16px' }}>
                      <h3 style={{ marginBottom: '16px', fontFamily: 'var(--font-display)', fontWeight: 600 }}>Financial Breakdown</h3>
                      <div className="cost-stat-line">
                        <span>Approved Baseline Budget:</span>
                        <span className="val">$12.5M</span>
                      </div>
                      <div className="cost-stat-line">
                        <span>Additional Approved Scope Variations:</span>
                        <span className="val text-blue">${variations.toLocaleString()}</span>
                      </div>
                      <div className="cost-stat-line">
                        <span>Current Estimated Budget at Completion (EAC):</span>
                        <span className="val text-lemon">${currentEAC.toLocaleString()}</span>
                      </div>
                      <div className="cost-stat-line border-top">
                        <span>Cost Performance Status:</span>
                        <span className={`badge ${variations > 0 ? 'badge-warning' : 'badge-success'}`}>
                          {variations > 0 ? 'Scope Increased' : 'Within Budget'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: SCHEDULE FORECAST */}
          {activeTab === 'forecasting' && (
            <div className="tab-pane active">
              <div className="card glass">
                <div className="card-header">
                  <h2>Schedule Forecasting & Trend Analysis</h2>
                  <p>Algorithmic forecasting utilizing historical Schedule Performance Index (SPI) values to estimate completion dates.</p>
                </div>
                <div className="card-body">
                  <div ref={forecastRef} style={{ width: '100%', height: '350px' }} />
                  
                  <div className="ai-insight-box" style={{ marginTop: '24px' }}>
                    <div style={{ display: 'flex', gap: '12px' }}>
                      <Info className="text-blue" size={24} style={{ flexShrink: 0 }} />
                      <div>
                        <h4 style={{ fontWeight: 600, marginBottom: '6px' }}>Forecasting Rationale</h4>
                        <p>
                          The forecast chart applies the linear projection of the current Schedule Performance Index (SPI) to the remaining project tasks. If the SPI is less than 1.0, the completion timeline scales accordingly, highlighting potential delays before they occur on-site.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 5: REGISTERS LEDGER */}
          {activeTab === 'registers' && (
            <div className="tab-pane active">
              <div className="card glass">
                <div className="card-header">
                  <div className="register-header-controls" style={{ width: '100%' }}>
                    <div className="register-tabs">
                      <button className={`reg-tab ${activeRegTab === 'decisions' ? 'active' : ''}`} onClick={() => setActiveRegTab('decisions')}>Decisions</button>
                      <button className={`reg-tab ${activeRegTab === 'actions' ? 'active' : ''}`} onClick={() => setActiveRegTab('actions')}>Action Items</button>
                      <button className={`reg-tab ${activeRegTab === 'risks' ? 'active' : ''}`} onClick={() => setActiveRegTab('risks')}>Risks</button>
                      <button className={`reg-tab ${activeRegTab === 'team' ? 'active' : ''}`} onClick={() => setActiveRegTab('team')}>Project Team</button>
                    </div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                      <div className="search-filter-box">
                        <Search />
                        <input 
                          type="text" 
                          placeholder="Search register ledger..." 
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                        />
                      </div>
                      {activeRegTab === 'actions' && (
                        <select
                          value={actionStatusFilter}
                          onChange={(e) => setActionStatusFilter(e.target.value)}
                          style={{
                            backgroundColor: 'rgba(255, 255, 255, 0.04)',
                            color: 'var(--text-main)',
                            border: '1px solid var(--border-light)',
                            borderRadius: '6px',
                            padding: '6px 12px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            outline: 'none',
                            fontFamily: 'Outfit, sans-serif',
                            height: '34px'
                          }}
                        >
                          <option value="All">All Statuses</option>
                          <option value="Open">Open</option>
                          <option value="Closed">Closed</option>
                        </select>
                      )}
                      {activeRegTab === 'risks' && (
                        <button
                          className="btn btn-sm"
                          onClick={handleConsolidateRisks}
                          style={{
                            backgroundColor: 'var(--badge-bg)',
                            color: 'var(--text-main)',
                            border: '1px solid var(--border-light)',
                            borderRadius: '6px',
                            padding: '6px 12px',
                            fontSize: '12px',
                            fontWeight: 600,
                            cursor: 'pointer',
                            height: '34px',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px'
                          }}
                          title="Scan risk register for semantic duplicates and merge similar items"
                        >
                          <Sparkles size={14} className="text-lemon" /> Consolidate Duplicates
                        </button>
                      )}
                    </div>
                  </div>
                </div>
                <div className="card-body overflow-x" style={{ padding: 0 }}>
                  
                  {/* Decisions Pane */}
                  {activeRegTab === 'decisions' && (
                    <div>
                      {/* Interactive Graph */}
                      <DecisionGraph decisions={filteredDecisions} />
                      
                      {/* Chronological Table */}
                      <div style={{ padding: '16px 20px 24px' }}>
                        <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '12px' }}>Chronological Decision Register Log</h4>
                        <table className="data-table">
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Decision Description</th>
                              <th>Category</th>
                              <th>Approver</th>
                              <th>Date</th>
                              <th>Status</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredDecisions.map(d => (
                              <tr key={d.id}>
                                <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{d.id}</td>
                                <td>{d.decision}</td>
                                <td style={{ color: d.category && d.category.includes('Timeline') ? 'var(--text-blue-color, #82CBFA)' : d.category && d.category.includes('Costing') ? 'var(--text-lemon-color, #FFF082)' : 'var(--text-main)' }}>{d.category || 'Other / General'}</td>
                                <td>{d.approver}</td>
                                <td>{d.date}</td>
                                <td><span className="badge badge-success">{d.status}</span></td>
                              </tr>
                            ))}
                            {filteredDecisions.length === 0 && (
                              <tr><td colSpan="6" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>No matching decisions found.</td></tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Actions Pane */}
                  {activeRegTab === 'actions' && (
                    <div style={{ padding: '16px 20px 24px' }}>
                      <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '12px' }}>Action Items Status Ledger</h4>
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>ID</th>
                            <th>Description</th>
                            <th>Assignee</th>
                            <th>Deadline</th>
                            <th>Meeting Date</th>
                            <th>Status Control</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredActionItems.map(a => (
                            <tr key={a.id}>
                              <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{a.id}</td>
                              <td>{a.description}</td>
                              <td>{a.assignee || 'Unassigned'}</td>
                              <td>{a.deadline || 'N/A'}</td>
                              <td>{a.meetingDate || 'N/A'}</td>
                              <td>
                                <select 
                                  value={a.status} 
                                  onChange={(e) => handleStatusChange(a.id, e.target.value, a.description)}
                                  style={{
                                    backgroundColor: 'var(--select-bg)',
                                    color: 'var(--input-text)',
                                    border: '1px solid var(--input-border)',
                                    borderRadius: '4px',
                                    padding: '4px 8px',
                                    fontSize: '12px',
                                    cursor: 'pointer'
                                  }}
                                >
                                  <option value="Open">Open</option>
                                  <option value="Closed">Closed</option>
                                </select>
                              </td>
                            </tr>
                          ))}
                          {filteredActionItems.length === 0 && (
                            <tr><td colSpan="6" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>No matching action items found.</td></tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  )}

                  {/* Risks Pane */}
                  {activeRegTab === 'risks' && (
                    <div>
                      {/* Risk 5x5 Heatmap Matrix */}
                      <RiskHeatmap risks={riskList} onFilterChange={(filter) => setRiskFilter(filter)} />
                      
                      {/* Risks table */}
                      <div style={{ padding: '16px 20px 24px' }}>
                        <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '12px' }}>Project Risk Register Log</h4>
                        <table className="data-table">
                          <thead>
                            <tr>
                              <th>ID</th>
                              <th>Threat Description</th>
                              <th>Probability</th>
                              <th>Impact</th>
                              <th>Score (P{'\u00d7'}I)</th>
                              <th>Owner</th>
                              <th>Mitigation Plan</th>
                              <th>Status</th>
                              <th>Actions</th>
                            </tr>
                          </thead>
                          <tbody>
                            {filteredRisks.map(r => {
                              const p = parseRiskMetric(r.probability);
                              const i = parseRiskMetric(r.impact);
                              const score = p * i;
                              const isRed = score >= 12;
                              const isYellow = score >= 6 && score < 12;
                              
                              return (
                                <tr key={r.id}>
                                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{r.id}</td>
                                  <td>{r.description}</td>
                                  <td>{r.probability} ({p})</td>
                                  <td>{r.impact} ({i})</td>
                                  <td style={{ fontWeight: 'bold', color: isRed ? 'var(--text-passion-color, #FF5A3C)' : isYellow ? 'var(--text-lemon-color, #FFF082)' : 'var(--text-blue-color, #82CBFA)' }}>
                                    {score}
                                  </td>
                                  <td>{r.owner || 'Unassigned'}</td>
                                  <td>{r.mitigation}</td>
                                  <td>
                                    <span className={`badge ${r.status.toLowerCase() === 'closed' ? 'badge-success' : 'badge-danger'}`}>
                                      {r.status}
                                    </span>
                                  </td>
                                  <td>
                                    <button 
                                      className="btn btn-sm" 
                                      onClick={() => setEditingRisk({ ...r })}
                                      style={{ 
                                        display: 'inline-flex', 
                                        alignItems: 'center', 
                                        gap: '4px', 
                                        padding: '4px 10px', 
                                        fontSize: '12px', 
                                        fontWeight: 600,
                                        backgroundColor: 'var(--badge-bg)', 
                                        border: '1px solid var(--border-light)', 
                                        color: 'var(--text-main)', 
                                        borderRadius: '6px', 
                                        cursor: 'pointer' 
                                      }}
                                    >
                                      <Edit2 size={13} /> Edit
                                    </button>
                                  </td>
                                </tr>
                              );
                            })}
                            {filteredRisks.length === 0 && (
                              <tr><td colSpan="9" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>No matching risks found.</td></tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Project Team Pane */}
                  {activeRegTab === 'team' && (
                    <div style={{ padding: '16px 20px 24px' }}>
                      <h4 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '12px' }}>Project Team Members</h4>
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Member ID</th>
                            <th>Name</th>
                            <th>Role</th>
                          </tr>
                        </thead>
                        <tbody>
                          {filteredTeam.map(m => (
                            <tr key={m.id}>
                              <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{m.id}</td>
                              <td style={{ fontWeight: 600, color: 'var(--text-main)' }}>{m.name}</td>
                              <td>{m.role}</td>
                            </tr>
                          ))}
                          {filteredTeam.length === 0 && (
                            <tr><td colSpan="3" style={{ textAlign: 'center', padding: '24px', color: 'var(--text-muted)' }}>No matching team members found.</td></tr>
                          )}
                        </tbody>
                      </table>
                    </div>
                  )}

                </div>
              </div>
            </div>
          )}

          {/* TAB 6: INGEST SUMMARY */}
          {activeTab === 'upload' && (
            <div className="tab-pane active">
              <div className="card glass">
                <div className="card-header">
                  <h2>Real-Time Meeting Note Ingestion</h2>
                  <p>Load raw markdown text summaries of meetings to parse action items, decisions, and metrics dynamically.</p>
                </div>
                <div className="card-body">
                  <div 
                    className={`drag-drop-area ${dragActive ? 'dragover' : ''}`}
                    onDragEnter={handleDrag}
                    onDragOver={handleDrag}
                    onDragLeave={handleDrag}
                    onDrop={handleDrop}
                  >
                    <Upload className="large-icon text-lemon" />
                    <h3>Drag & Drop Meeting Summary Markdown File Here</h3>
                    <p style={{ margin: '8px 0 16px', color: 'var(--text-muted)', fontSize: '13px' }}>or click below to search local files</p>
                    <input 
                      type="file" 
                      id="file-input" 
                      style={{ display: 'none' }}
                      onChange={handleFileChange}
                      accept=".md,.txt"
                    />
                    <button className="btn" onClick={() => document.getElementById('file-input').click()}>Choose File</button>
                  </div>

                  <div className="raw-paste-container" style={{ marginTop: '24px' }}>
                    <h3 style={{ marginBottom: '10px', fontSize: '15px' }}>Or Paste Markdown Text Content</h3>
                    <textarea 
                      placeholder="Paste markdown content here..." 
                      value={rawText}
                      onChange={(e) => setRawText(e.target.value)}
                    />
                  </div>

                  <div className="action-buttons-row" style={{ marginTop: '16px' }}>
                    <button className="btn btn-primary" onClick={handleParseText}>Parse Summary</button>
                  </div>

                  {parsedTempMeeting && (
                    <div className="parse-feedback-panel">
                      <div className="feedback-header">
                        <CheckCircle2 className="text-green-accent" />
                        <span>Parsed Success! Review Extraction Summary Below</span>
                      </div>
                      <div className="feedback-meta">
                        <span id="parsed-meeting-id">Meeting ID: {parsedTempMeeting.metadata.meetingId}</span>
                        <span id="parsed-date">Date: {parsedTempMeeting.meeting.date}</span>
                      </div>
                      <div className="feedback-stats" style={{ marginBottom: '16px' }}>
                        <span className="badge badge-info">{parsedTempMeeting.actionItems.length} Actions</span>
                        <span className="badge badge-danger">{parsedTempMeeting.risks.length} Risks</span>
                        <span className="badge badge-warning">{parsedTempMeeting.issues.length} Issues</span>
                        <span className="badge badge-success">{parsedTempMeeting.decisions.length} Decisions</span>
                      </div>
                      <button className="btn btn-primary" onClick={applyParsedData}>Commit & Load Dashboard</button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: POSTMORTEM REPORT */}
          {activeTab === 'postmortem' && (
            <div className="tab-pane active">
              <PostmortemView riskList={riskList} />
            </div>
          )}

        </div>
      </main>

      {/* Edit Risk Modal */}
      {editingRisk && (
        <div className="modal-overlay" onClick={() => setEditingRisk(null)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <ShieldAlert className="text-passion" size={20} />
                <h3>Edit Risk Register Entry ({editingRisk.id})</h3>
              </div>
              <button 
                onClick={() => setEditingRisk(null)}
                style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '4px' }}
              >
                <X size={18} />
              </button>
            </div>

            <div className="modal-body">
              <div className="form-group">
                <label>Threat Description</label>
                <textarea 
                  className="form-control" 
                  rows={3} 
                  value={editingRisk.description || ''} 
                  onChange={(e) => setEditingRisk({ ...editingRisk, description: e.target.value })}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div className="form-group">
                  <label>Probability (Likelihood 1-5)</label>
                  <select 
                    className="form-control"
                    value={editingRisk.probability} 
                    onChange={(e) => setEditingRisk({ ...editingRisk, probability: Number(e.target.value) })}
                  >
                    <option value={1}>1 - Rare / Low</option>
                    <option value={2}>2 - Unlikely</option>
                    <option value={3}>3 - Moderate</option>
                    <option value={4}>4 - Likely</option>
                    <option value={5}>5 - Almost Certain</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Impact (Severity 1-5)</label>
                  <select 
                    className="form-control"
                    value={editingRisk.impact} 
                    onChange={(e) => setEditingRisk({ ...editingRisk, impact: Number(e.target.value) })}
                  >
                    <option value={1}>1 - Insignificant</option>
                    <option value={2}>2 - Minor</option>
                    <option value={3}>3 - Moderate</option>
                    <option value={4}>4 - Major</option>
                    <option value={5}>5 - Catastrophic</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Calculated Risk Score (P {'\u00d7'} I)</label>
                <div style={{ 
                  padding: '10px 14px', 
                  borderRadius: '6px', 
                  backgroundColor: 'var(--badge-bg)', 
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-muted)' }}>
                    Score Formula: P ({editingRisk.probability || 1}) {'\u00d7'} I ({editingRisk.impact || 1})
                  </span>
                  <span style={{ 
                    fontSize: '14px', 
                    fontWeight: 800, 
                    color: (Number(editingRisk.probability || 1) * Number(editingRisk.impact || 1)) >= 12 ? 'var(--text-passion-color, #ef4444)' : (Number(editingRisk.probability || 1) * Number(editingRisk.impact || 1)) >= 6 ? 'var(--text-lemon-color, #f59e0b)' : 'var(--text-blue-color, #0284c7)'
                  }}>
                    {(Number(editingRisk.probability || 1) * Number(editingRisk.impact || 1))} ({(Number(editingRisk.probability || 1) * Number(editingRisk.impact || 1)) >= 12 ? 'High Exposure' : (Number(editingRisk.probability || 1) * Number(editingRisk.impact || 1)) >= 6 ? 'Medium Exposure' : 'Low Exposure'})
                  </span>
                </div>
              </div>

              <div className="form-group">
                <label>Owner / Assigned DRI</label>
                <input 
                  type="text" 
                  className="form-control"
                  value={editingRisk.owner || ''} 
                  onChange={(e) => setEditingRisk({ ...editingRisk, owner: e.target.value })}
                  placeholder="e.g. Unassigned, Project Lead, Architect"
                />
              </div>

              <div className="form-group">
                <label>Mitigation Plan</label>
                <textarea 
                  className="form-control" 
                  rows={3} 
                  value={editingRisk.mitigation || ''} 
                  onChange={(e) => setEditingRisk({ ...editingRisk, mitigation: e.target.value })}
                  placeholder="Describe mitigation or contingency strategy..."
                />
              </div>

              <div className="form-group">
                <label>Status</label>
                <select 
                  className="form-control"
                  value={editingRisk.status || 'Open'} 
                  onChange={(e) => setEditingRisk({ ...editingRisk, status: e.target.value })}
                >
                  <option value="Open">Open</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>
            </div>

            <div className="modal-footer">
              <button 
                className="btn btn-secondary" 
                onClick={() => setEditingRisk(null)}
                style={{ padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', backgroundColor: 'var(--input-bg)', border: '1px solid var(--border-light)', color: 'var(--text-main)' }}
              >
                Cancel
              </button>
              <button 
                className="btn btn-primary" 
                onClick={() => handleSaveRisk(editingRisk)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', padding: '8px 18px', borderRadius: '6px', cursor: 'pointer', backgroundColor: '#0284c7', color: '#ffffff', fontWeight: 600, border: 'none' }}
              >
                <Save size={15} /> Save Risk Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
