import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Download, 
  Search, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  Trash2, 
  Edit2, 
  X, 
  ShieldAlert, 
  Users, 
  Briefcase,
  Layers,
  HelpCircle,
  FileText,
  BarChart2,
  TrendingUp,
  Printer,
  Code,
  Sparkles
} from 'lucide-react';

const PREDEFINED_AREAS = [
  'Architecture & Concept',
  'Costing & Budget',
  'Engineering & Structure',
  'Production',
  'Timeline & Scheduling',
  'Other / General'
];

const PYTHON_CODE_SOURCE = `import os
import sqlite3
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

def main():
    db_path = os.path.join('backend', 'project_pm.db')
    conn = sqlite3.connect(db_path)
    df = pd.read_sql_query("SELECT * FROM post_mortem", conn)
    conn.close()
    
    print("Postmortem Records Loaded:", len(df))

if __name__ == '__main__':
    main()`;

export default function PostmortemView() {
  const [postmortems, setPostmortems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // App Tabs State: 'register' or 'eda'
  const [activeSubTab, setActiveSubTab] = useState('register');
  const [showPythonCode, setShowPythonCode] = useState(false);

  // Filters State
  const [search, setSearch] = useState('');
  const [areaFilter, setAreaFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [severityFilter, setSeverityFilter] = useState('');

  // Interactive Trend Chart State
  const [selectedPoint, setSelectedPoint] = useState(null);
  const [hoveredPoint, setHoveredPoint] = useState(null);

  // Drawer Form State
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form Fields State
  const [formData, setFormData] = useState({
    area: PREDEFINED_AREAS[0],
    concern: '',
    how_bad: 2,
    impact: 2,
    raised_by: 'Team',
    root_causes: '',
    proposed_measures: '',
    action_items: '',
    accountable_person: '',
    status: 'Pending'
  });

  const liveOverall = formData.how_bad * formData.impact;

  const fetchRecords = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (areaFilter) params.append('area', areaFilter);
      if (statusFilter) params.append('status', statusFilter);
      if (severityFilter) params.append('severity', severityFilter);

      const response = await fetch(`/api/postmortem?${params.toString()}`);
      if (!response.ok) {
        throw new Error('Failed to fetch retrospective records');
      }
      const data = await response.json();
      setPostmortems(data);
      setError(null);
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchRecords();
    }, 250);
    return () => clearTimeout(delayDebounce);
  }, [search, areaFilter, statusFilter, severityFilter]);

  const handleOpenNew = () => {
    setEditingId(null);
    setFormData({
      area: PREDEFINED_AREAS[0],
      concern: '',
      how_bad: 2,
      impact: 2,
      raised_by: 'Team',
      root_causes: '',
      proposed_measures: '',
      action_items: '',
      accountable_person: '',
      status: 'Pending'
    });
    setDrawerOpen(true);
  };

  const handleOpenEdit = (item) => {
    setEditingId(item.id);
    setFormData({
      area: item.area,
      concern: item.concern,
      how_bad: item.how_bad,
      impact: item.impact,
      raised_by: item.raised_by || 'Team',
      root_causes: item.root_causes || '',
      proposed_measures: item.proposed_measures || '',
      action_items: item.action_items || '',
      accountable_person: item.accountable_person || '',
      status: item.status || 'Pending'
    });
    setDrawerOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this retrospective record?')) return;
    try {
      const res = await fetch(`/api/postmortem/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete record');
      fetchRecords();
    } catch (err) {
      alert('Error deleting item: ' + err.message);
    }
  };

  const handleQuickStatusChange = async (item, newStatus) => {
    try {
      const res = await fetch(`/api/postmortem/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (!res.ok) throw new Error('Failed to update status');
      fetchRecords();
    } catch (err) {
      alert('Error updating status: ' + err.message);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.concern.trim()) {
      alert('Please fill out the Concern field.');
      return;
    }
    try {
      const url = editingId ? `/api/postmortem/${editingId}` : '/api/postmortem';
      const method = editingId ? 'PUT' : 'POST';
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (!res.ok) throw new Error('Failed to save record');
      setDrawerOpen(false);
      fetchRecords();
    } catch (err) {
      alert('Error saving record: ' + err.message);
    }
  };

  const handleExport = () => {
    window.location.href = '/api/export';
  };

  const totalRecords = postmortems.length;
  const criticalCount = postmortems.filter(p => p.overall >= 6).length;
  const pendingCount = postmortems.filter(p => p.status === 'Pending').length;
  const inProgressCount = postmortems.filter(p => p.status === 'In Progress').length;
  const resolvedCount = postmortems.filter(p => p.status === 'Resolved').length;
  const avgOverall = totalRecords > 0 
    ? (postmortems.reduce((acc, c) => acc + c.overall, 0) / totalRecords).toFixed(1)
    : '0.0';

  const getScoreClass = (score) => {
    if (score >= 6) return 'score-high';
    if (score >= 3) return 'score-med';
    return 'score-low';
  };

  const getRiskLabel = (score) => {
    if (score >= 6) return '🔴 High';
    if (score >= 3) return '🟡 Med';
    return '🟢 Low';
  };

  const getDotColor = (overall) => {
    if (overall === 9) return "#ef4444";
    if (overall >= 6) return "#f97316";
    if (overall >= 3) return "#eab308";
    return "#3b82f6";
  };

  const getDotRadius = (overall) => {
    if (overall === 9) return 7;
    if (overall >= 6) return 5.5;
    return 4.5;
  };

  const activeItem = hoveredPoint || selectedPoint;

  const getDescriptiveStats = () => {
    const calcStats = (field) => {
      const vals = postmortems.map(p => Number(p[field] || 0));
      const n = vals.length;
      if (n === 0) return { count: 0, mean: '0.000', median: '0.000', std: '0.000', min: 0, max: 0 };
      const sum = vals.reduce((a, b) => a + b, 0);
      const mean = sum / n;
      const sorted = [...vals].sort((a, b) => a - b);
      const median = n % 2 === 0 
        ? ((sorted[n / 2 - 1] + sorted[n / 2]) / 2) 
        : sorted[Math.floor(n / 2)];
      const min = sorted[0];
      const max = sorted[n - 1];
      let std = 0;
      if (n > 1) {
        const variance = vals.reduce((acc, val) => acc + Math.pow(val - mean, 2), 0) / (n - 1);
        std = Math.sqrt(variance);
      }
      return { count: n, mean: mean.toFixed(3), median: median.toFixed(3), std: std.toFixed(3), min, max };
    };
    return {
      how_bad: calcStats('how_bad'),
      impact: calcStats('impact'),
      overall: calcStats('overall')
    };
  };

  const getCorrelation = (fieldX, fieldY) => {
    const arrX = postmortems.map(p => Number(p[fieldX] || 0));
    const arrY = postmortems.map(p => Number(p[fieldY] || 0));
    const n = arrX.length;
    if (n <= 1) return '1.000';
    const meanX = arrX.reduce((a, b) => a + b, 0) / n;
    const meanY = arrY.reduce((a, b) => a + b, 0) / n;
    let num = 0, denX = 0, denY = 0;
    for (let i = 0; i < n; i++) {
      const diffX = arrX[i] - meanX;
      const diffY = arrY[i] - meanY;
      num += diffX * diffY;
      denX += diffX * diffX;
      denY += diffY * diffY;
    }
    if (denX === 0 || denY === 0) return '0.000';
    return (num / Math.sqrt(denX * denY)).toFixed(3);
  };

  const getCategoryStats = () => {
    const counts = {};
    const sums = {};
    postmortems.forEach(p => {
      counts[p.area] = (counts[p.area] || 0) + 1;
      sums[p.area] = (sums[p.area] || 0) + Number(p.overall || 0);
    });
    return Object.keys(counts).map(area => ({
      area,
      count: counts[area],
      avg_exposure: (sums[area] / counts[area]).toFixed(2)
    })).sort((a, b) => b.count - a.count);
  };

  const stats = getDescriptiveStats();
  const categoryStats = getCategoryStats();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Sub Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: '#fff' }}>Postmortem &amp; Risk Register</h2>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', margin: '4px 0 0 0' }}>Prototype 1 issues, root causes, prevention measures, and DRI tracks</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          {activeSubTab === 'eda' ? (
            <button className="btn btn-primary" onClick={() => window.print()}>
              <Printer size={16} /> Print Report
            </button>
          ) : (
            <>
              <button className="btn btn-secondary" onClick={handleExport} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '0.5rem 1rem', borderRadius: '8px', background: 'rgba(255,255,255,0.08)', color: '#fff', border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer' }}>
                <Download size={16} /> Export Sheet
              </button>
              <button className="btn btn-primary" onClick={handleOpenNew} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '0.5rem 1rem', borderRadius: '8px', background: '#eab308', color: '#0f172a', fontWeight: 600, border: 'none', cursor: 'pointer' }}>
                <Plus size={16} /> Add Record
              </button>
            </>
          )}
        </div>
      </div>

      {/* Sub Tabs */}
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
        <button 
          style={{ background: activeSubTab === 'register' ? 'rgba(234, 179, 8, 0.15)' : 'transparent', color: activeSubTab === 'register' ? '#eab308' : '#94a3b8', border: activeSubTab === 'register' ? '1px solid rgba(234, 179, 8, 0.3)' : '1px solid transparent', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
          onClick={() => setActiveSubTab('register')}
        >
          <Layers size={16} /> Retrospective Register
        </button>
        <button 
          style={{ background: activeSubTab === 'eda' ? 'rgba(234, 179, 8, 0.15)' : 'transparent', color: activeSubTab === 'eda' ? '#eab308' : '#94a3b8', border: activeSubTab === 'eda' ? '1px solid rgba(234, 179, 8, 0.3)' : '1px solid transparent', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
          onClick={() => setActiveSubTab('eda')}
        >
          <BarChart2 size={16} /> Postmortem EDA Report
        </button>
      </div>

      {activeSubTab === 'register' ? (
        <>
          {/* Stats Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
              <span style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Logged</span>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fff', margin: '0.5rem 0' }}>{totalRecords}</div>
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Active retrospective items</span>
            </div>
            <div style={{ background: 'rgba(239,68,68,0.05)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(239,68,68,0.2)' }}>
              <span style={{ fontSize: '0.8rem', color: '#f87171', textTransform: 'uppercase', letterSpacing: '0.05em' }}>High Risk Risks</span>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#ef4444', margin: '0.5rem 0' }}>{criticalCount}</div>
              <span style={{ fontSize: '0.75rem', color: '#f87171' }}>Exposure score ≥ 6</span>
            </div>
            <div style={{ background: 'rgba(245,158,11,0.05)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(245,158,11,0.2)' }}>
              <span style={{ fontSize: '0.8rem', color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Average Exposure</span>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fbbf24', margin: '0.5rem 0' }}>{avgOverall}</div>
              <span style={{ fontSize: '0.75rem', color: '#fbbf24' }}>Range: 1 (Low) to 9 (High)</span>
            </div>
            <div style={{ background: 'rgba(16,185,129,0.05)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(16,185,129,0.2)' }}>
              <span style={{ fontSize: '0.8rem', color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Resolution Tracks</span>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, margin: '0.5rem 0' }}>
                <span style={{ color: '#34d399' }}>{resolvedCount} Resolved</span> · <span style={{ color: '#60a5fa' }}>{inProgressCount} Progress</span> · <span style={{ color: '#fbbf24' }}>{pendingCount} Pending</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: '#34d399' }}>Current breakdown</span>
            </div>
          </div>

          {/* Filters */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#64748b' }} />
              <input 
                type="text" 
                placeholder="Search concerns, root causes, or DRI..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.6rem 0.6rem 2.2rem', borderRadius: '8px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff' }}
              />
            </div>
            <select value={areaFilter} onChange={(e) => setAreaFilter(e.target.value)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', background: '#1e293b', border: '1px solid rgba(255,255,255,0.15)', color: '#fff' }}>
              <option value="">All Categories</option>
              {PREDEFINED_AREAS.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', background: '#1e293b', border: '1px solid rgba(255,255,255,0.15)', color: '#fff' }}>
              <option value="">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
            <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', background: '#1e293b', border: '1px solid rgba(255,255,255,0.15)', color: '#fff' }}>
              <option value="">All Severities</option>
              <option value="1">1 - Low</option>
              <option value="2">2 - Medium</option>
              <option value="3">3 - High</option>
            </select>
          </div>

          {/* Table */}
          <div style={{ overflowX: 'auto', background: 'rgba(255,255,255,0.02)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', color: '#e2e8f0', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.05)', textAlign: 'left', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                  <th style={{ padding: '0.75rem 1rem' }}>ID</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Risk</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Area</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Concern / Failure Mode</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Proposed Measure</th>
                  <th style={{ padding: '0.75rem 1rem' }}>DRI</th>
                  <th style={{ padding: '0.75rem 1rem' }}>Status</th>
                  <th style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {postmortems.map(item => (
                  <tr key={item.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '0.75rem 1rem', color: '#94a3b8', fontWeight: 600 }}>#{item.id}</td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <span style={{ 
                        padding: '0.2rem 0.5rem', 
                        borderRadius: '6px', 
                        fontSize: '0.75rem', 
                        fontWeight: 700,
                        background: item.overall >= 6 ? 'rgba(239,68,68,0.2)' : item.overall >= 3 ? 'rgba(245,158,11,0.2)' : 'rgba(59,130,246,0.2)',
                        color: item.overall >= 6 ? '#f87171' : item.overall >= 3 ? '#fbbf24' : '#60a5fa'
                      }}>
                        {item.how_bad}×{item.impact} ({item.overall})
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem 1rem', color: '#cbd5e1' }}>{item.area}</td>
                    <td style={{ padding: '0.75rem 1rem', maxWidth: '300px' }}>{item.concern}</td>
                    <td style={{ padding: '0.75rem 1rem', maxWidth: '300px', color: '#94a3b8' }}>{item.proposed_measures || 'Pending'}</td>
                    <td style={{ padding: '0.75rem 1rem', color: '#38bdf8' }}>{item.accountable_person || 'Unassigned'}</td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <select 
                        value={item.status} 
                        onChange={(e) => handleQuickStatusChange(item, e.target.value)}
                        style={{ padding: '0.25rem 0.5rem', borderRadius: '6px', background: '#1e293b', color: item.status === 'Resolved' ? '#34d399' : item.status === 'In Progress' ? '#60a5fa' : '#fbbf24', border: '1px solid rgba(255,255,255,0.1)', fontSize: '0.75rem', fontWeight: 600 }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                    <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>
                      <button onClick={() => handleOpenEdit(item)} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer', marginRight: '8px' }} title="Edit">
                        <Edit2 size={15} />
                      </button>
                      <button onClick={() => handleDelete(item.id)} style={{ background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer' }} title="Delete">
                        <Trash2 size={15} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        /* EDA View */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <Sparkles size={20} color="#eab308" />
              <h3 style={{ margin: 0, color: '#fff' }}>Executive Postmortem Insights</h3>
            </div>
            <p style={{ color: '#cbd5e1', lineHeight: 1.6 }}>
              Analysis of <strong>{totalRecords} retrospective items</strong> evaluated across Severity ("How Bad") and Impact dimensions with average risk exposure of <strong>{avgOverall} / 9</strong>.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            {categoryStats.map(c => (
              <div key={c.area} style={{ background: 'rgba(255,255,255,0.02)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <h4 style={{ margin: '0 0 0.5rem 0', color: '#60a5fa' }}>{c.area}</h4>
                <div style={{ fontSize: '0.875rem', color: '#94a3b8' }}>Total Concerns: <strong>{c.count}</strong></div>
                <div style={{ fontSize: '0.875rem', color: '#fbbf24', marginTop: '4px' }}>Avg Risk Exposure: <strong>{c.avg_exposure}</strong></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Drawer Form Modal */}
      {drawerOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '420px', background: '#0f172a', borderLeft: '1px solid rgba(255,255,255,0.1)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ color: '#fff', margin: 0 }}>{editingId ? 'Edit Retrospective Record' : 'Add Record'}</h3>
              <button onClick={() => setDrawerOpen(false)} style={{ background: 'transparent', border: 'none', color: '#94a3b8', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>Area</label>
                <select value={formData.area} onChange={(e) => setFormData({ ...formData, area: e.target.value })} style={{ width: '100%', padding: '0.5rem', background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px' }}>
                  {PREDEFINED_AREAS.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>Issue / Concern *</label>
                <textarea value={formData.concern} onChange={(e) => setFormData({ ...formData, concern: e.target.value })} required style={{ width: '100%', padding: '0.5rem', background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', minHeight: '80px' }} />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>Severity (1-3)</label>
                  <select value={formData.how_bad} onChange={(e) => setFormData({ ...formData, how_bad: parseInt(e.target.value) })} style={{ width: '100%', padding: '0.5rem', background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px' }}>
                    <option value="1">1 - Low</option>
                    <option value="2">2 - Medium</option>
                    <option value="3">3 - High</option>
                  </select>
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>Impact (1-3)</label>
                  <select value={formData.impact} onChange={(e) => setFormData({ ...formData, impact: parseInt(e.target.value) })} style={{ width: '100%', padding: '0.5rem', background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px' }}>
                    <option value="1">1 - Low</option>
                    <option value="2">2 - Medium</option>
                    <option value="3">3 - High</option>
                  </select>
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>Root Cause / Context</label>
                <textarea value={formData.root_causes} onChange={(e) => setFormData({ ...formData, root_causes: e.target.value })} style={{ width: '100%', padding: '0.5rem', background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', minHeight: '60px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>Proposed Measures</label>
                <textarea value={formData.proposed_measures} onChange={(e) => setFormData({ ...formData, proposed_measures: e.target.value })} style={{ width: '100%', padding: '0.5rem', background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px', minHeight: '60px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>Accountable Person (DRI)</label>
                <input type="text" value={formData.accountable_person} onChange={(e) => setFormData({ ...formData, accountable_person: e.target.value })} style={{ width: '100%', padding: '0.5rem', background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px' }} />
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#94a3b8', marginBottom: '4px' }}>Status</label>
                <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} style={{ width: '100%', padding: '0.5rem', background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px' }}>
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" onClick={() => setDrawerOpen(false)} style={{ flex: 1, padding: '0.5rem', background: 'transparent', color: '#94a3b8', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" style={{ flex: 1, padding: '0.5rem', background: '#eab308', color: '#0f172a', fontWeight: 600, border: 'none', borderRadius: '6px', cursor: 'pointer' }}>{editingId ? 'Save Changes' : 'Create Record'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
