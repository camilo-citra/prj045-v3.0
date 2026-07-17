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
  HelpCircle
} from 'lucide-react';

const PREDEFINED_AREAS = [
  'Architecture & Concept',
  'Costing & Budget',
  'Engineering & Structure',
  'Production',
  'Timeline & Scheduling',
  'Other / General'
];

export default function App() {
  const [postmortems, setPostmortems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filters State
  const [search, setSearch] = useState('');
  const [areaFilter, setAreaFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [severityFilter, setSeverityFilter] = useState('');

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

  return (
    <div className="app-container">
      {/* Header section */}
      <header className="header-section">
        <div className="title-area">
          <h1>prj045 Postmortem &amp; Learnings Retrospective</h1>
          <p>Analyzing Prototype 1 issues, root causes, prevention measures, and DRI action tracks</p>
        </div>
        <div className="actions-area">
          <button className="btn btn-secondary" onClick={handleExport}>
            <Download size={18} />
            Export to Sheet
          </button>
          <button className="btn btn-primary" onClick={handleOpenNew}>
            <Plus size={18} />
            Add Record
          </button>
        </div>
      </header>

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
