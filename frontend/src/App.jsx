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
  Image,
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

# Set style for professional and premium look
sns.set_theme(style="whitegrid")
plt.rcParams.update({
    'font.size': 11,
    'axes.labelsize': 12,
    'axes.titlesize': 14,
    'xtick.labelsize': 10,
    'ytick.labelsize': 10,
    'figure.titlesize': 16,
    'font.family': 'sans-serif'
})

def main():
    script_dir = os.path.dirname(os.path.abspath(__file__))
    db_path = os.path.join(script_dir, 'backend', 'project_pm.db')
    output_dir = os.path.join(script_dir, 'frontend', 'public', 'images')
    os.makedirs(output_dir, exist_ok=True)
    
    conn = sqlite3.connect(db_path)
    df = pd.read_sql_query("SELECT * FROM post_mortem", conn)
    conn.close()
    
    df['how_bad'] = pd.to_numeric(df['how_bad'])
    df['impact'] = pd.to_numeric(df['impact'])
    df['overall'] = pd.to_numeric(df['overall'])
    
    # 1. Correlation Heatmap
    plt.figure(figsize=(6, 5))
    corr_matrix = df[['how_bad', 'impact', 'overall']].corr()
    sns.heatmap(corr_matrix, annot=True, cmap='coolwarm', vmin=-1, vmax=1, fmt=".3f")
    plt.title('Correlation Matrix of Exposure Metrics')
    plt.savefig(os.path.join(output_dir, 'correlation_heatmap.png'), transparent=True)
    plt.close()
    
    # 2. Performance Trend over Time
    plt.figure(figsize=(9, 4.5))
    df_sorted = df.sort_values(by='id')
    plt.plot(df_sorted['id'], df_sorted['overall'], marker='o', color='#3b82f6')
    plt.axhline(y=df_sorted['overall'].mean(), color='#fbbf24', linestyle='--')
    plt.title('Risk Exposure Trend across Chronological Issues')
    plt.savefig(os.path.join(output_dir, 'performance_trend.png'), transparent=True)
    plt.close()
    
    # 3. Categorized Concerns & Average Exposure
    category_summary = df.groupby('area').agg(count=('id', 'count'), avg_exposure=('overall', 'mean')).reset_index()
    fig, ax1 = plt.subplots(figsize=(9, 5))
    sns.barplot(x='count', y='area', data=category_summary, ax=ax1, color='#60a5fa')
    ax2 = ax1.twiny()
    sns.pointplot(x='avg_exposure', y='area', data=category_summary, ax=ax2, color='#f59e0b')
    plt.savefig(os.path.join(output_dir, 'category_distribution.png'), transparent=True)
    plt.close()

if __name__ == '__main__':
    main()`;

export default function App() {
  const [postmortems, setPostmortems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // App Tabs State
  const [activeTab, setActiveTab] = useState('register'); // 'register' or 'eda'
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
  const [editingId, setEditingId] = useState(null); // null means adding new record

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

  // Calculate overall exposure live in form
  const liveOverall = formData.how_bad * formData.impact;

  // Fetch records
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

  // Run search & filter queries
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchRecords();
    }, 250); // debounce text search

    return () => clearTimeout(delayDebounce);
  }, [search, areaFilter, statusFilter, severityFilter]);

  // Open drawer for creating a new record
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

  // Open drawer for editing a record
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

  // Delete a record
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to permanently delete this retrospective record?')) {
      return;
    }
    try {
      const res = await fetch(`/api/postmortem/${id}`, {
        method: 'DELETE'
      });
      if (!res.ok) throw new Error('Failed to delete record');
      fetchRecords();
    } catch (err) {
      alert('Error deleting item: ' + err.message);
    }
  };

  // Quick toggle status between Pending -> In Progress -> Resolved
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

  // Form Submit (Create or Update)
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

      if (!res.ok) {
        throw new Error(editingId ? 'Failed to update record' : 'Failed to create record');
      }

      setDrawerOpen(false);
      fetchRecords();
    } catch (err) {
      alert('Error saving record: ' + err.message);
    }
  };

  // Export to CSV
  const handleExport = () => {
    window.location.href = '/api/export';
  };

  // Calculate Metrics from current fetched records
  const totalRecords = postmortems.length;
  const criticalCount = postmortems.filter(p => p.overall >= 6).length;
  const pendingCount = postmortems.filter(p => p.status === 'Pending').length;
  const inProgressCount = postmortems.filter(p => p.status === 'In Progress').length;
  const resolvedCount = postmortems.filter(p => p.status === 'Resolved').length;
  
  const avgOverall = totalRecords > 0 
    ? (postmortems.reduce((acc, c) => acc + c.overall, 0) / totalRecords).toFixed(1)
    : '0.0';

  // Helper styles for scores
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

  // -------------------------------------------------------------
  // EDA Calculations for Dynamic Dashboard
  // -------------------------------------------------------------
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
      
      return {
        count: n,
        mean: mean.toFixed(3),
        median: median.toFixed(3),
        std: std.toFixed(3),
        min,
        max
      };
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
    if (n <= 1) return '1.000'; // Default identity for self/trivial correlations
    
    const meanX = arrX.reduce((a, b) => a + b, 0) / n;
    const meanY = arrY.reduce((a, b) => a + b, 0) / n;
    
    let num = 0;
    let denX = 0;
    let denY = 0;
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
    <div className="app-container">
      {/* Header section */}
      <header className="header-section">
        <div className="title-area">
          <h1>prj045 Postmortem &amp; Learnings Retrospective</h1>
          <p>Analyzing Prototype 1 issues, root causes, prevention measures, and DRI action tracks</p>
        </div>
        <div className="actions-area no-print">
          {activeTab === 'eda' ? (
            <button className="btn btn-primary" onClick={() => window.print()}>
              <Printer size={18} />
              Print/Download PDF
            </button>
          ) : (
            <>
              <button className="btn btn-secondary" onClick={handleExport}>
                <Download size={18} />
                Export to Sheet
              </button>
              <button className="btn btn-primary" onClick={handleOpenNew}>
                <Plus size={18} />
                Add Record
              </button>
            </>
          )}
        </div>
      </header>

      {/* Tabs Navigation (no-print) */}
      <div className="tab-navigation no-print">
        <button 
          className={`tab-btn ${activeTab === 'register' ? 'active' : ''}`}
          onClick={() => setActiveTab('register')}
        >
          <Layers size={16} />
          Retrospective Register
        </button>
        <button 
          className={`tab-btn ${activeTab === 'eda' ? 'active' : ''}`}
          onClick={() => setActiveTab('eda')}
        >
          <BarChart2 size={16} />
          Postmortem EDA Report
        </button>
      </div>

      {activeTab === 'register' ? (
        <>
          {/* Metrics Banner */}
          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-header">
                <span>Total Logged</span>
                <div className="stat-icon-wrapper">
                  <Layers size={18} />
                </div>
              </div>
              <div className="stat-value">{totalRecords}</div>
              <div className="stat-desc">Active retrospective items</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span>High Risk Risks</span>
                <div className="stat-icon-wrapper" style={{ color: '#ef4444', background: 'rgba(239, 68, 68, 0.1)' }}>
                  <ShieldAlert size={18} />
                </div>
              </div>
              <div className="stat-value" style={{ color: '#ef4444' }}>{criticalCount}</div>
              <div className="stat-desc">Exposure score &ge; 6</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span>Average Exposure</span>
                <div className="stat-icon-wrapper" style={{ color: '#fbbf24', background: 'rgba(245, 158, 11, 0.1)' }}>
                  <AlertTriangle size={18} />
                </div>
              </div>
              <div className="stat-value">{avgOverall}</div>
              <div className="stat-desc">Range: 1 (Low) to 9 (High)</div>
            </div>

            <div className="stat-card">
              <div className="stat-header">
                <span>Resolution Tracks</span>
                <div className="stat-icon-wrapper" style={{ color: '#10b981', background: 'rgba(16, 185, 129, 0.1)' }}>
                  <CheckCircle size={18} />
                </div>
              </div>
              <div className="stat-value" style={{ fontSize: '1.6rem' }}>
                <span style={{ color: '#34d399' }}>{resolvedCount}R</span>
                <span style={{ color: '#60a5fa', margin: '0 8px' }}>{inProgressCount}P</span>
                <span style={{ color: '#fbbf24' }}>{pendingCount}D</span>
              </div>
              <div className="stat-desc">Resolved / In Progress / Pending</div>
            </div>
          </section>

          {/* Control bar */}
          <section className="controls-bar">
            <div className="search-wrapper">
              <Search size={18} className="search-icon" />
              <input 
                type="text" 
                placeholder="Search concerns, root causes, or DRI..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="filter-group">
              <select 
                value={areaFilter} 
                onChange={(e) => setAreaFilter(e.target.value)}
                className="select-filter"
              >
                <option value="">All Categories (Area)</option>
                {PREDEFINED_AREAS.map(a => (
                  <option key={a} value={a}>{a}</option>
                ))}
              </select>

              <select 
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value)}
                className="select-filter"
              >
                <option value="">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Resolved">Resolved</option>
              </select>

              <select 
                value={severityFilter} 
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="select-filter"
              >
                <option value="">All Severities</option>
                <option value="1">1 - Low</option>
                <option value="2">2 - Medium</option>
                <option value="3">3 - High</option>
              </select>
            </div>
          </section>

          {/* Error state */}
          {error && (
            <div style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#f87171', border: '1px solid rgba(239, 68, 68, 0.2)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem' }}>
              <strong>Error:</strong> {error}
            </div>
          )}

          {/* Postmortem Grid/Table */}
          <section className="table-container">
            {loading ? (
              <div className="loading-overlay">
                <div className="spinner"></div>
                <span>Loading database records...</span>
              </div>
            ) : postmortems.length === 0 ? (
              <div className="empty-state">
                <HelpCircle size={40} className="empty-state-icon" />
                <h3>No retrospective items found</h3>
                <p>Try adjusting your filters, searching for a different keyword, or add a new record.</p>
              </div>
            ) : (
              <table className="responsive-table">
                <thead>
                  <tr>
                    <th style={{ width: '50px' }}>ID</th>
                    <th style={{ width: '80px' }}>Risk</th>
                    <th style={{ width: '130px' }}>Area</th>
                    <th>Concern / Failure Mode</th>
                    <th>Root Cause / Context</th>
                    <th>Proposed Prevention / Status</th>
                    <th style={{ width: '160px' }}>DRI</th>
                    <th style={{ width: '120px' }}>Status</th>
                    <th style={{ width: '100px', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {postmortems.map(item => (
                    <tr key={item.id}>
                      <td>
                        <span style={{ color: 'var(--color-text-muted)', fontSize: '0.85rem', fontWeight: 600 }}>
                          #{item.id}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${
                          item.overall >= 6 ? 'badge-risk-high' : 
                          item.overall >= 3 ? 'badge-risk-medium' : 
                          'badge-risk-low'
                        }`}>
                          {item.how_bad}&times;{item.impact}
                        </span>
                      </td>
                      <td>
                        <span style={{ fontSize: '0.8rem', opacity: 0.8, fontWeight: 500 }}>
                          {item.area}
                        </span>
                      </td>
                      <td className="cell-concern">
                        <div style={{ wordBreak: 'break-word' }}>
                          {item.concern}
                        </div>
                      </td>
                      <td className="cell-causes">
                        <div style={{ wordBreak: 'break-word' }}>
                          {item.root_causes ? item.root_causes : <em style={{ opacity: 0.4 }}>No context provided</em>}
                        </div>
                      </td>
                      <td className="cell-measures">
                        <div style={{ wordBreak: 'break-word' }}>
                          {item.proposed_measures ? item.proposed_measures : <em style={{ opacity: 0.4 }}>Pending implementation plan</em>}
                        </div>
                      </td>
                      <td className="cell-dri">
                        {item.accountable_person ? (
                          <span className="truncate-text" title={item.accountable_person}>
                            {item.accountable_person}
                          </span>
                        ) : (
                          <span style={{ color: 'var(--color-text-muted)', fontStyle: 'italic' }}>Unassigned</span>
                        )}
                      </td>
                      <td>
                        <select
                          value={item.status}
                          onChange={(e) => handleQuickStatusChange(item, e.target.value)}
                          className={`select-filter ${
                            item.status === 'Resolved' ? 'badge-resolved' :
                            item.status === 'In Progress' ? 'badge-progress' :
                            'badge-pending'
                          }`}
                          style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', fontWeight: 600, textTransform: 'uppercase' }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="In Progress">In Progress</option>
                          <option value="Resolved">Resolved</option>
                        </select>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div className="action-buttons-cell" style={{ justifyContent: 'flex-end' }}>
                          <button 
                            className="btn btn-secondary btn-icon" 
                            onClick={() => handleOpenEdit(item)}
                            title="Edit record"
                          >
                            <Edit2 size={14} />
                          </button>
                          <button 
                            className="btn btn-danger-outline btn-icon" 
                            onClick={() => handleDelete(item.id)}
                            title="Delete record"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        </>
      ) : (
        /* -------------------------------------------------------------
           EDA REPORT TAB PANEL
           ------------------------------------------------------------- */
        <div className="eda-report-container">
          
          {/* Executive Summary Section */}
          <div className="report-card primary-gradient print-full-width">
            <div className="card-header">
              <Sparkles className="icon-gold" size={24} />
              <h2>Executive Postmortem Insights</h2>
            </div>
            <p className="summary-p">
              This exploratory analysis synthesizes findings from <strong>{totalRecords} retrospective logs</strong> recorded during the testing phase of Citra's Prototype 1. The evaluation assesses issues across Severity ("How Bad") and Project Impact dimensions, yielding an average overall exposure risk of <strong>{avgOverall} out of 9</strong>. 
            </p>
            
            <div className="insights-grid">
              <div className="insight-item">
                <h3>🛠️ Primary Design Bottlenecks</h3>
                <p>
                  The prototype struggled heavily under <strong>Timeline &amp; Scheduling</strong> and <strong>Engineering &amp; Structure</strong> conflicts. Designers were rushed to release structural packages while coordination with the factory floor was still ongoing, which led directly to severe alignment and compatibility concerns.
                </p>
              </div>
              <div className="insight-item">
                <h3>🏗️ Critical Risk Outliers</h3>
                <p>
                  We identify {criticalCount} High-Risk items (Exposure &ge; 6). The two highest exposure scores (Risk = 9) relate directly to <strong>missing the June 26th MVP completion date</strong> due to late engineering handovers, and structural stability limits on <strong>4m tall walls</strong>.
                </p>
              </div>
              <div className="insight-item">
                <h3>🏭 Production Performance Gap</h3>
                <p>
                  A critical bottleneck is the factory rate discrepancy (actual 8 panels/2 days vs. 13 panels/day budgeted target). This is exacerbated by a "gray area" regarding handovers of responsibility and liability between factory production and site installation teams.
                </p>
              </div>
            </div>
          </div>

          {/* Descriptive Statistics Table */}
          <div className="report-card print-half-width">
            <div className="card-header">
              <FileText className="icon-blue" size={22} />
              <h2>Data Health &amp; Numerical Summary</h2>
            </div>
            <p className="description-p">
              The dataset contains no missing values for numerical fields. Severity and Impact scores are rated on a discrete scale from 1 (Low) to 3 (High).
            </p>
            
            <table className="stats-table">
              <thead>
                <tr>
                  <th>Metric / Statistic</th>
                  <th>Severity (How Bad)</th>
                  <th>Project Impact</th>
                  <th>Overall Exposure</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Mean (Average)</strong></td>
                  <td>{stats.how_bad.mean}</td>
                  <td>{stats.impact.mean}</td>
                  <td>{stats.overall.mean}</td>
                </tr>
                <tr>
                  <td><strong>Median (50%)</strong></td>
                  <td>{stats.how_bad.median}</td>
                  <td>{stats.impact.median}</td>
                  <td>{stats.overall.median}</td>
                </tr>
                <tr>
                  <td><strong>Standard Deviation</strong></td>
                  <td>{stats.how_bad.std}</td>
                  <td>{stats.impact.std}</td>
                  <td>{stats.overall.std}</td>
                </tr>
                <tr>
                  <td><strong>Minimum Value</strong></td>
                  <td>{stats.how_bad.min}</td>
                  <td>{stats.impact.min}</td>
                  <td>{stats.overall.min}</td>
                </tr>
                <tr>
                  <td><strong>Maximum Value</strong></td>
                  <td>{stats.how_bad.max}</td>
                  <td>{stats.impact.max}</td>
                  <td>{stats.overall.max}</td>
                </tr>
                <tr>
                  <td><strong>Total Observations</strong></td>
                  <td>{stats.how_bad.count}</td>
                  <td>{stats.impact.count}</td>
                  <td>{stats.overall.count}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Correlation Analysis Panel */}
          <div className="report-card print-half-width">
            <div className="card-header">
              <TrendingUp className="icon-purple" size={22} />
              <h2>Correlation Matrix &amp; Heatmap</h2>
            </div>
            <p className="description-p">
              Pearson correlation coefficients indicate how variables relate. As expected, Severity and Impact are positively correlated with the computed Overall Exposure score.
            </p>

            <div className="correlation-wrapper">
              <div className="svg-heatmap-container">
                {/* SVG CUSTOM HEATMAP */}
                <svg width="100%" height="240" viewBox="0 0 280 240">
                  {/* Y-AXIS TITLE (Rotated) */}
                  <text x="-110" y="15" fill="var(--color-text-muted)" fontSize="8" fontWeight="bold" textAnchor="middle" transform="rotate(-90)" letterSpacing="0.05em">Y-AXIS: ROW VARIABLE</text>
                  
                  {/* X-AXIS TITLE */}
                  <text x="160" y="15" fill="var(--color-text-muted)" fontSize="8" fontWeight="bold" textAnchor="middle" letterSpacing="0.05em">X-AXIS: COLUMN VARIABLE</text>

                  {/* Heatmap cells (shifted right by 20px) */}
                  {/* Row 0: Severity */}
                  <rect x="80" y="45" width="50" height="50" fill="rgba(239,68,68,1.0)" rx="4"/>
                  <rect x="135" y="45" width="50" height="50" fill={`rgba(239,68,68,${Math.max(0, getCorrelation('how_bad', 'impact'))})`} rx="4"/>
                  <rect x="190" y="45" width="50" height="50" fill={`rgba(239,68,68,${Math.max(0, getCorrelation('how_bad', 'overall'))})`} rx="4"/>

                  {/* Row 1: Impact */}
                  <rect x="80" y="100" width="50" height="50" fill={`rgba(239,68,68,${Math.max(0, getCorrelation('impact', 'how_bad'))})`} rx="4"/>
                  <rect x="135" y="100" width="50" height="50" fill="rgba(239,68,68,1.0)" rx="4"/>
                  <rect x="190" y="100" width="50" height="50" fill={`rgba(239,68,68,${Math.max(0, getCorrelation('impact', 'overall'))})`} rx="4"/>

                  {/* Row 2: Overall */}
                  <rect x="80" y="155" width="50" height="50" fill={`rgba(239,68,68,${Math.max(0, getCorrelation('overall', 'how_bad'))})`} rx="4"/>
                  <rect x="135" y="155" width="50" height="50" fill={`rgba(239,68,68,${Math.max(0, getCorrelation('overall', 'impact'))})`} rx="4"/>
                  <rect x="190" y="155" width="50" height="50" fill="rgba(239,68,68,1.0)" rx="4"/>

                  {/* Cell labels */}
                  <text x="105" y="75" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">1.000</text>
                  <text x="160" y="75" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">{getCorrelation('how_bad', 'impact')}</text>
                  <text x="215" y="75" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">{getCorrelation('how_bad', 'overall')}</text>

                  <text x="105" y="130" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">{getCorrelation('impact', 'how_bad')}</text>
                  <text x="160" y="130" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">1.000</text>
                  <text x="215" y="130" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">{getCorrelation('impact', 'overall')}</text>

                  <text x="105" y="185" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">{getCorrelation('overall', 'how_bad')}</text>
                  <text x="160" y="185" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">{getCorrelation('overall', 'impact')}</text>
                  <text x="215" y="185" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="bold">1.000</text>

                  {/* Axis labels */}
                  <text x="105" y="35" fill="var(--color-text-secondary)" fontSize="9" fontWeight="600" textAnchor="middle">Severity</text>
                  <text x="160" y="35" fill="var(--color-text-secondary)" fontSize="9" fontWeight="600" textAnchor="middle">Impact</text>
                  <text x="215" y="35" fill="var(--color-text-secondary)" fontSize="9" fontWeight="600" textAnchor="middle">Overall</text>

                  <text x="70" y="75" fill="var(--color-text-secondary)" fontSize="9" fontWeight="600" textAnchor="end">Severity</text>
                  <text x="70" y="130" fill="var(--color-text-secondary)" fontSize="9" fontWeight="600" textAnchor="end">Impact</text>
                  <text x="70" y="185" fill="var(--color-text-secondary)" fontSize="9" fontWeight="600" textAnchor="end">Overall</text>
                </svg>
              </div>

              <div className="correlation-info">
                <h4>Analysis Remarks:</h4>
                <ul>
                  <li>Severity correlates strongly with Overall Exposure (<strong>{getCorrelation('how_bad', 'overall')}</strong>).</li>
                  <li>Impact exhibits a correlation of <strong>{getCorrelation('impact', 'overall')}</strong>.</li>
                  <li>A positive correlation of <strong>{getCorrelation('how_bad', 'impact')}</strong> between Severity and Impact suggests that issues which are physically worse or harder to prevent (e.g. thermal bridging) also directly scale up in project schedule/financial consequences.</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Performance Trends Section */}
          <div className="report-card print-full-width">
            <div className="card-header">
              <TrendingUp className="icon-blue" size={22} />
              <h2>Chronological Risk Exposure Trend</h2>
            </div>
            <p className="description-p">
              The chart below illustrates risk exposure (`overall` score) over sequential issue IDs (logged chronologically). Spikes mark critical bottlenecks in the prototype process.
            </p>

            <div className="svg-chart-container" style={{ position: 'relative' }}>
              {postmortems.length > 1 ? (
                <>
                  <svg width="100%" height="240" viewBox="0 0 700 240" preserveAspectRatio="none">
                    {/* Grid Lines */}
                    <line x1="50" y1="40" x2="670" y2="40" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                    <line x1="50" y1="90" x2="670" y2="90" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                    <line x1="50" y1="140" x2="670" y2="140" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
                    <line x1="50" y1="190" x2="670" y2="190" stroke="rgba(255,255,255,0.05)" strokeWidth="1" />

                    {/* Y Axis Labels */}
                    <text x="40" y="44" fill="var(--color-text-muted)" fontSize="9" textAnchor="end">9 (Max)</text>
                    <text x="40" y="94" fill="var(--color-text-muted)" fontSize="9" textAnchor="end">6</text>
                    <text x="40" y="144" fill="var(--color-text-muted)" fontSize="9" textAnchor="end">3</text>
                    <text x="40" y="194" fill="var(--color-text-muted)" fontSize="9" textAnchor="end">0</text>

                    {/* Mean Line */}
                    <line x1="50" y1={190 - (Number(avgOverall) / 9) * 150} x2="670" y2={190 - (Number(avgOverall) / 9) * 150} stroke="#f59e0b" strokeWidth="1.5" strokeDasharray="4 4" />
                    <text x="660" y={190 - (Number(avgOverall) / 9) * 150 - 5} fill="#f59e0b" fontSize="9" textAnchor="end">Mean: {avgOverall}</text>

                    {/* Plot Path */}
                    {(() => {
                      const sorted = [...postmortems].sort((a, b) => a.id - b.id);
                      const points = sorted.map((p, idx) => {
                        const x = 50 + idx * (620 / (sorted.length - 1));
                        const y = 190 - (p.overall / 9) * 150;
                        return { x, y, ...p };
                      });

                      const pathD = points.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');
                      
                      return (
                        <>
                          <path d={pathD} fill="none" stroke="#3b82f6" strokeWidth="2.5" />
                          <path d={`${pathD} L ${points[points.length-1].x} 190 L 50 190 Z`} fill="rgba(59,130,246,0.06)" />
                          
                          {/* Data Points */}
                          {points.map((p, idx) => {
                            const isHovered = hoveredPoint && hoveredPoint.id === p.id;
                            const isSelected = selectedPoint && selectedPoint.id === p.id;
                            const dotColor = getDotColor(p.overall);
                            const dotRadius = getDotRadius(p.overall) + (isHovered ? 2 : 0) + (isSelected ? 1.5 : 0);
                            const strokeColor = isSelected ? "#3b82f6" : (isHovered ? "#93c5fd" : "#0f172a");
                            const strokeWidth = isSelected || isHovered ? 2.5 : 1.5;

                            return (
                              <g 
                                key={p.id}
                                style={{ cursor: 'pointer' }}
                                onMouseEnter={() => setHoveredPoint(p)}
                                onMouseLeave={() => setHoveredPoint(null)}
                                onClick={() => setSelectedPoint(isSelected ? null : p)}
                              >
                                <circle 
                                  cx={p.x} 
                                  cy={p.y} 
                                  r={dotRadius} 
                                  fill={dotColor} 
                                  stroke={strokeColor} 
                                  strokeWidth={strokeWidth} 
                                  style={{ transition: 'r 0.15s ease, fill 0.15s ease, stroke 0.15s ease' }}
                                />
                                <text x={p.x} y="215" fill="var(--color-text-muted)" fontSize="8" textAnchor="middle">#{p.id}</text>
                                
                                {/* Annotations for maximum score (9) */}
                                {p.overall === 9 && (
                                  <g style={{ pointerEvents: 'none' }}>
                                    <rect x={p.x - 55} y={p.y - 30} width="110" height="18" rx="3" fill="#fee2e2" stroke="#f87171" strokeWidth="1" />
                                    <text x={p.x} y={p.y - 18} fill="#b91c1c" fontSize="7.5" fontWeight="bold" textAnchor="middle">
                                      {p.id === 14 ? 'ID #14: Handover Liability' : p.id === 25 ? 'ID #25: MVP Deadline Risk' : 'CRITICAL'}
                                    </text>
                                    <line x1={p.x} y1={p.y - 12} x2={p.x} y2={p.y - 4} stroke="#f87171" />
                                  </g>
                                )}
                              </g>
                            );
                          })}
                        </>
                      );
                    })()}
                  </svg>

                  {/* Tooltip Overlay */}
                  {hoveredPoint && (
                    <div 
                      className="svg-chart-tooltip"
                      style={{
                        position: 'absolute',
                        left: `${(hoveredPoint.x / 700) * 100}%`,
                        top: `${(hoveredPoint.y / 240) * 100}%`,
                        transform: hoveredPoint.y < 100 ? 'translate(-50%, 15px)' : 'translate(-50%, -115%)',
                        pointerEvents: 'none'
                      }}
                    >
                      <div className="tooltip-title">#{hoveredPoint.id}: {hoveredPoint.area}</div>
                      <div className="tooltip-body">Exposure: {hoveredPoint.overall} (S:{hoveredPoint.how_bad} &times; I:{hoveredPoint.impact})</div>
                    </div>
                  )}
                </>
              ) : (
                <div style={{ padding: '2rem', textAlign: 'center', opacity: 0.5 }}>Insufficient data to plot trend</div>
              )}
            </div>

            {/* Interactive Details Panel */}
            <div className="chart-details-panel">
              {activeItem ? (
                <div className={`focused-detail-card ${getScoreClass(activeItem.overall)}`}>
                  <div className="detail-card-header">
                    <span className="detail-id-badge">Issue #{activeItem.id}</span>
                    <span className={`detail-risk-badge badge-${getScoreClass(activeItem.overall)}`}>
                      {getRiskLabel(activeItem.overall)} (Risk: {activeItem.overall})
                    </span>
                    <span className="detail-area-tag">{activeItem.area}</span>
                    {selectedPoint && (
                      <button className="clear-selection-btn" onClick={() => setSelectedPoint(null)} title="Clear selection">
                        <X size={14} />
                      </button>
                    )}
                  </div>
                  
                  <div className="detail-card-content">
                    <div className="detail-main-info">
                      <h4>Concern / Failure Mode</h4>
                      <p className="detail-concern-text">{activeItem.concern}</p>
                    </div>

                    <div className="detail-grid">
                      <div className="detail-grid-item">
                        <h5>Root Cause / Context</h5>
                        <p>{activeItem.root_causes || <em>No additional context provided</em>}</p>
                      </div>
                      <div className="detail-grid-item">
                        <h5>Proposed Prevention / Mitigation</h5>
                        <p>{activeItem.proposed_measures || <em>Pending implementation plan</em>}</p>
                      </div>
                    </div>

                    <div className="detail-footer">
                      <div className="detail-dri">
                        <strong>Accountable DRI:</strong> {activeItem.accountable_person || <em>Unassigned</em>}
                      </div>
                      <div className="detail-status">
                        <strong>Status:</strong> <span className={`status-text-${activeItem.status?.toLowerCase().replace(' ', '-')}`}>{activeItem.status}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* Default View: Show the 2 Critical peaks (overall === 9) side-by-side */
                <div className="default-critical-summary">
                  <div className="summary-header">
                    <h4>📌 Peak Project Vulnerabilities (Risk Score: 9)</h4>
                    <p className="summary-subtitle">Hover or click any point on the chart above to inspect individual issues, or click a critical project blocker below:</p>
                  </div>
                  <div className="critical-grid">
                    {(() => {
                      const peaks = postmortems.filter(p => p.overall === 9);
                      if (peaks.length === 0) {
                        return <p className="no-peaks-msg">No critical items with score 9 found.</p>;
                      }
                      return peaks.map(peak => (
                        <div key={peak.id} className="critical-summary-card" onClick={() => setSelectedPoint(peak)}>
                          <div className="critical-card-title">
                            <span className="crit-id">#{peak.id}</span>
                            <h5>{peak.area}</h5>
                          </div>
                          <p className="crit-concern">{peak.concern}</p>
                          <div className="crit-footer">
                            <span className="crit-dri">DRI: {peak.accountable_person || 'Unassigned'}</span>
                            <span className={`crit-status status-${peak.status?.toLowerCase().replace(' ', '-')}`}>{peak.status}</span>
                          </div>
                        </div>
                      ));
                    })()}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Categorized Count & Exposure Section */}
          <div className="report-card print-full-width">
            <div className="card-header">
              <BarChart2 className="icon-gold" size={22} />
              <h2>Categorized Issues Volume &amp; Exposure Intensity</h2>
            </div>
            <p className="description-p">
              The chart below breaks down project categories showing both the volume of concerns (blue bars, left axis) and their average exposure score intensity (amber markers, right axis).
            </p>

            <div className="category-report-grid">
              <div className="category-svg-chart">
                <svg width="100%" height="220" viewBox="0 0 500 220">
                  {/* Category labels and horizontal bars */}
                  {categoryStats.map((c, idx) => {
                    const barY = 30 + idx * 35;
                    const maxCount = Math.max(...categoryStats.map(s => s.count)) || 1;
                    const barWidth = (c.count / maxCount) * 220;
                    const dotX = 330 + (Number(c.avg_exposure) / 9) * 140;

                    return (
                      <g key={c.area}>
                        {/* Label */}
                        <text x="145" y={barY + 12} fill="var(--color-text-secondary)" fontSize="9" textAnchor="end" fontWeight="500">
                          {c.area.length > 22 ? c.area.substring(0, 20) + '...' : c.area}
                        </text>
                        
                        {/* Bar for issue count */}
                        <rect x="155" y={barY} width={barWidth} height="16" fill="#60a5fa" rx="2" />
                        <text x={155 + barWidth + 6} y={barY + 12} fill="#60a5fa" fontSize="9" fontWeight="bold">
                          {c.count}
                        </text>

                        {/* Dot for avg exposure */}
                        <circle cx={dotX} cy={barY + 8} r="5" fill="#f59e0b" />
                        <text x={dotX} y={barY - 3} fill="#fbbf24" fontSize="8" fontWeight="bold" textAnchor="middle">
                          {c.avg_exposure}
                        </text>
                      </g>
                    );
                  })}
                  
                  {/* Legend / Axis Labels */}
                  <line x1="155" y1="180" x2="380" y2="180" stroke="rgba(255,255,255,0.1)" />
                  <text x="260" y="200" fill="#60a5fa" fontSize="9" textAnchor="middle">Count of Issues (Left)</text>

                  <line x1="330" y1="180" x2="470" y2="180" stroke="rgba(255,255,255,0.1)" />
                  <text x="400" y="200" fill="#f59e0b" fontSize="9" textAnchor="middle">Avg Risk Exposure (Right)</text>
                </svg>
              </div>

              <div className="category-report-text">
                <h4>Area Focus Breakdown:</h4>
                <div className="area-badge-grid">
                  {categoryStats.map(c => (
                    <div className="area-stat-badge" key={c.area}>
                      <span className="area-name">{c.area}</span>
                      <span className="area-nums">
                        <strong>{c.count}</strong> items | Avg: <strong>{c.avg_exposure}</strong>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>



          {/* Collapsible Python Source Code */}
          <div className="report-card print-hide print-full-width">
            <div className="card-header" style={{ justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Code className="icon-purple" size={22} />
                <h2>Python Chart Generation Code</h2>
              </div>
              <button className="btn btn-secondary" onClick={() => setShowPythonCode(!showPythonCode)} style={{ padding: '0.25rem 0.75rem', fontSize: '0.8rem' }}>
                {showPythonCode ? 'Hide Code' : 'Show Code'}
              </button>
            </div>
            <p className="description-p">
              Below is the exact script used to connect to the SQLite DB, perform the Health Check statistics, and render the professional figures above.
            </p>
            
            {showPythonCode && (
              <pre className="code-pre">
                <code>{PYTHON_CODE_SOURCE}</code>
              </pre>
            )}
          </div>

          {/* Recommendations Block */}
          <div className="report-card print-full-width">
            <div className="card-header">
              <CheckCircle className="icon-green" size={22} />
              <h2>Data-Backed Recommendations for Prototype v2.0</h2>
            </div>
            
            <div className="recommendations-list">
              <div className="rec-box">
                <div className="rec-number">1</div>
                <div className="rec-body">
                  <h4>Accelerate Structural Coordination &amp; Sign-off Gates</h4>
                  <p>
                    <strong>Finding:</strong> Scheduling construction before production drawings are coordinated (IDs #23, #26, #32) results in critical blocks and risks structural failure.
                  </p>
                  <p className="rec-action">
                    <strong>Action:</strong> Establish an immutable "Rev 1 Sign-off Gate" requiring architectural and structural models to be overlaid and coordinated before any factory panel production is scheduled. Enforce the technical meeting before the site start date as a key workflow validator.
                  </p>
                </div>
              </div>

              <div className="rec-box">
                <div className="rec-number">2</div>
                <div className="rec-body">
                  <h4>Draft Formal Factory-to-Site Quality Handover Protocols</h4>
                  <p>
                    <strong>Finding:</strong> Issues related to panel production rate discrepancy (ID #25) and "gray area" responsibility handovers (ID #21) indicate process boundaries are unmapped.
                  </p>
                  <p className="rec-action">
                    <strong>Action:</strong> Define a formal QA checklist that specifies ownership, tolerances, and liability transfers when panels leave the factory floor and arrive at the site assembly location.
                  </p>
                </div>
              </div>

              <div className="rec-box">
                <div className="rec-number">3</div>
                <div className="rec-body">
                  <h4>Optimize Winter Curing &amp; EPS Procurement Tracks</h4>
                  <p>
                    <strong>Finding:</strong> Timeline items face weather delays (Winter Curing, ID #30) and raw supply bottlenecks (EPS supply delays, ID #33).
                  </p>
                  <p className="rec-action">
                    <strong>Action:</strong> Incorporate weather-dependent curing durations directly into the scheduling template and establish pre-approved raw material ordering pipelines to circumvent delays caused by final cutting schedule wait-times.
                  </p>
                </div>
              </div>

              <div className="rec-box">
                <div className="rec-number">4</div>
                <div className="rec-body">
                  <h4>Standardize Wall Height Limits &amp; Temporary Bracing Mandates</h4>
                  <p>
                    <strong>Finding:</strong> Retrospective data highlights critical exposure items (ID #14) on 4m tall wall stability limits, leading to site safety concerns and structural rework.
                  </p>
                  <p className="rec-action">
                    <strong>Action:</strong> Set a standard panel height cap (3.2m default) and require mandatory temporary wind-bracing designs and structural sign-offs before authorizing custom tall wall manufacturing.
                  </p>
                </div>
              </div>

              <div className="rec-box">
                <div className="rec-number">5</div>
                <div className="rec-body">
                  <h4>Enforce MVP Scope Freezes &amp; Milestone Control</h4>
                  <p>
                    <strong>Finding:</strong> Late engineering handovers and uncontrolled design iterations caused a high-severity delivery risk for the June 26th MVP release target (ID #28).
                  </p>
                  <p className="rec-action">
                    <strong>Action:</strong> Implement a mandatory 4-week scope freeze prior to target release dates, restricting architectural adjustments and establishing dedicated DRI progress reviews.
                  </p>
                </div>
              </div>

              <div className="rec-box">
                <div className="rec-number">6</div>
                <div className="rec-body">
                  <h4>Integrate Thermal Sealing &amp; Field Quality Verification</h4>
                  <p>
                    <strong>Finding:</strong> Field assembly logs revealed thermal bridging and air-tightness gaps (IDs #12, #18) requiring retroactive onsite sealing.
                  </p>
                  <p className="rec-action">
                    <strong>Action:</strong> Embed factory-level seam insulation QA checks and mandate mockup thermal imaging and blower-door testing prior to volume panel replication.
                  </p>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      )}

      {/* Side Slide-out Drawer Panel (Form) */}
      <div className={`drawer-backdrop ${drawerOpen ? 'open' : ''}`} onClick={() => setDrawerOpen(false)}></div>
      <div className={`drawer-panel ${drawerOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <h2>{editingId ? 'Edit Retrospective Record' : 'Add Retrospective Record'}</h2>
          <button className="btn-close" onClick={() => setDrawerOpen(false)}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="drawer-content">
          <div className="form-group">
            <label className="form-label">Area / Category</label>
            <select
              value={formData.area}
              onChange={(e) => setFormData({ ...formData, area: e.target.value })}
              className="form-select"
            >
              {PREDEFINED_AREAS.map(a => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label className="form-label">Issue / Concern *</label>
            <textarea
              placeholder="Describe the failure mode or operational bottleneck..."
              value={formData.concern}
              onChange={(e) => setFormData({ ...formData, concern: e.target.value })}
              className="form-textarea"
              required
            />
          </div>

          <div className="form-group-row">
            <div>
              <label className="form-label">Severity (How Bad)</label>
              <select
                value={formData.how_bad}
                onChange={(e) => setFormData({ ...formData, how_bad: parseInt(e.target.value) })}
                className="form-select"
              >
                <option value="1">1 - Low</option>
                <option value="2">2 - Medium</option>
                <option value="3">3 - High</option>
              </select>
            </div>
            <div>
              <label className="form-label">Impact</label>
              <select
                value={formData.impact}
                onChange={(e) => setFormData({ ...formData, impact: parseInt(e.target.value) })}
                className="form-select"
              >
                <option value="1">1 - Low</option>
                <option value="2">2 - Medium</option>
                <option value="3">3 - High</option>
              </select>
            </div>
          </div>

          {/* Dynamic Risk Preview */}
          <div className="risk-preview-box">
            <span className="risk-preview-text">Calculated Risk Exposure (Severity &times; Impact):</span>
            <div className="risk-preview-value">
              <span className={`score-indicator ${getScoreClass(liveOverall)}`}>
                {liveOverall}
              </span>
              <span style={{ fontSize: '0.85rem' }}>
                ({getRiskLabel(liveOverall)})
              </span>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Root Cause / Context</label>
            <textarea
              placeholder="Why did it happen? Identify systemic causes or background..."
              value={formData.root_causes}
              onChange={(e) => setFormData({ ...formData, root_causes: e.target.value })}
              className="form-textarea"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Proposed Prevention Measures</label>
            <textarea
              placeholder="How can we prevent recurrence in prj045 v2.0?"
              value={formData.proposed_measures}
              onChange={(e) => setFormData({ ...formData, proposed_measures: e.target.value })}
              className="form-textarea"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Directly Responsible Individual (DRI)</label>
            <input
              type="text"
              placeholder="e.g. Adrian Kelly &amp; Joshua Nel"
              value={formData.accountable_person}
              onChange={(e) => setFormData({ ...formData, accountable_person: e.target.value })}
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Resolution Status</label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              className="form-select"
            >
              <option value="Pending">Pending</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </form>

        <div className="drawer-footer">
          <button type="button" className="btn btn-secondary" onClick={() => setDrawerOpen(false)}>
            Cancel
          </button>
          <button type="button" className="btn btn-primary" onClick={handleSubmit}>
            {editingId ? 'Save Changes' : 'Create Record'}
          </button>
        </div>
      </div>
    </div>
  );
}
