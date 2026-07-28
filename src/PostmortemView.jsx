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
import peopleRaw from '../Wiki/people.md?raw';

const PREDEFINED_AREAS = [
  'Architecture & Concept',
  'Costing & Budget',
  'Engineering & Structure',
  'Production',
  'Timeline & Scheduling',
  'Other / General'
];

function parsePeopleFromMarkdown(mdContent) {
  if (!mdContent) return [];
  const lines = mdContent.split('\n');
  const people = [];
  const genericGroups = ['group', 'all team members', 'architects / engineers', 'engineering', 'project team'];
  let inTable = false;

  for (const line of lines) {
    if (line.includes('| Member Name |')) {
      inTable = true;
      continue;
    }
    if (inTable) {
      if (line.trim().startsWith('| :---') || line.trim().startsWith('|---')) continue;
      if (!line.trim().startsWith('|')) break;
      const parts = line.split('|');
      if (parts.length >= 2) {
        let rawName = parts[1].trim().replace(/\*\*/g, '').trim();
        if (!rawName) continue;

        // Split joint pairings (e.g., "Yanga Mqhatu & Adrien Gesulfo") into individual people
        const names = rawName.split('&').map(n => n.trim()).filter(Boolean);

        for (const name of names) {
          const lower = name.toLowerCase();
          if (genericGroups.includes(lower)) continue;
          if (!people.includes(name)) {
            people.push(name);
          }
        }
      }
    }
  }
  return people.sort((a, b) => a.localeCompare(b));
}

const PEOPLE_OPTIONS = parsePeopleFromMarkdown(peopleRaw);

// Extracted directly from backend/project_pm.db (27 records)
const INITIAL_POSTMORTEM_DATA = [
  {"id":1,"how_bad":2,"impact":2,"overall":4,"area":"Costing & Budget","concern":"Autodesk Permissions Blocker","raised_by":"Team","root_causes":"The QS and factory teams lack access to the ACC platform, leading to data silos and manual workarounds.","proposed_measures":"Ensure the BIM design support team creates a master permissions table to grant appropriate access to consultants and downstream users.","action_items":"","accountable_person":"Adrien Gesulfo","status":"Pending","meeting_id":null},
  {"id":2,"how_bad":2,"impact":1,"overall":2,"area":"Costing & Budget","concern":"Unclear project approval workflow for expenses, which could delay material procurement and skew cost tracking against the R1.747m estimate.","raised_by":"Team","root_causes":"","proposed_measures":"Camilo and Yanga will meet outside of this session to finalize the approval workflow. Yanga will engage Finance to set up the dedicated project code.","action_items":"","accountable_person":"Yanga Mqhatu","status":"Pending","meeting_id":null},
  {"id":3,"how_bad":2,"impact":2,"overall":4,"area":"Costing & Budget","concern":"System Approval Blocker. Materials cannot be procured until the budget holder is identified and the 3-tier approval workflow is set up in Zero/Max.","raised_by":"Team","root_causes":"","proposed_measures":"Camilo is actively resolving the budget holder designation to unlock the system.","action_items":"","accountable_person":"Camilo Mogni","status":"Pending","meeting_id":null},
  {"id":4,"how_bad":3,"impact":2,"overall":6,"area":"Engineering & Structure","concern":"Project Access. Camilo is locked out of project links due to authentication code errors.","raised_by":"Team","root_causes":"","proposed_measures":"Stefan will provide past project data (EOT and US Prototype) and detailed rate buildups so the BIM team can fine-tune their extraction templates and benchmark results side-by-side.","action_items":"","accountable_person":"Busisiwe Mgwenya","status":"Pending","meeting_id":null},
  {"id":5,"how_bad":3,"impact":2,"overall":6,"area":"Engineering & Structure","concern":"Concrete columns that match the full wall thickness create a thermal bridge from the exterior to the interior.","raised_by":"Team","root_causes":"","proposed_measures":"Remove HVAC EPS openings from Prototype 1; test via a separate, smaller side task.","action_items":"","accountable_person":"Adrian Kelly & Joshua Nel","status":"Pending","meeting_id":null},
  {"id":6,"how_bad":2,"impact":2,"overall":4,"area":"Architecture & Concept","concern":"Potential misalignment between the drawings provided by the design teams and the specific details required by the production factory.","raised_by":"Team","root_causes":"","proposed_measures":"Joshua and Adrian will utilize tomorrow's prototype session to conduct a thorough coordination review with the production and site teams (including Reo and Kirsten).","action_items":"","accountable_person":"Joshua Nel & Adrian Kelly","status":"Pending","meeting_id":null},
  {"id":7,"how_bad":2,"impact":2,"overall":4,"area":"Engineering & Structure","concern":"The delay in roof production drawings requires a structured approach to coordination before panel production begins.","raised_by":"Team","root_causes":"","proposed_measures":"Project Team: Hold a coordination meeting on or shortly after April 2nd, once structural documentation is finalized.","action_items":"","accountable_person":"All Team Members","status":"Pending","meeting_id":null},
  {"id":8,"how_bad":2,"impact":2,"overall":4,"area":"Engineering & Structure","concern":"Architectural technical documentation is delayed. While minor details like roof sheeting and fascias are still being workshopped with suppliers, the primary blocker is the need to overlay the finalized structural model to accurately depict the new steel columns.","raised_by":"Team","root_causes":"","proposed_measures":"Yanga and Dwayne to hold a dedicated planning session (Thursday) to draft the sequence.","action_items":"","accountable_person":"Stacey Farrant","status":"Pending","meeting_id":null},
  {"id":9,"how_bad":2,"impact":2,"overall":4,"area":"Engineering & Structure","concern":"Adrian's modeling tool, CPP, only supports frame elements and does not follow the roof slope.","raised_by":"Team","root_causes":"","proposed_measures":"Drafting Unit (Lindani): Compile a list of challenges with the CPP tool and review them with Adrian.","action_items":"","accountable_person":"Lindani","status":"Pending","meeting_id":null},
  {"id":10,"how_bad":2,"impact":1,"overall":2,"area":"Engineering & Structure","concern":"Incomplete Information. Connection details between webs and beams are missing from the engineering handover.","raised_by":"Team","root_causes":"","proposed_measures":"Ryno is reviewing the package to compile a consolidated list of questions for the engineers by Friday.","action_items":"","accountable_person":"Ryno Van Den Berg","status":"Pending","meeting_id":null},
  {"id":11,"how_bad":3,"impact":2,"overall":6,"area":"Engineering & Structure","concern":"Wall Stability. 4-meter high non-loadbearing walls may crack under wind loads or foundation movement without sufficient top bracing.","raised_by":"Team","root_causes":"","proposed_measures":"Engineering to review the structural solution for the prototype to assess the need for additional lateral connections (hoop iron).","action_items":"","accountable_person":"Adrian Kelly","status":"Pending","meeting_id":null},
  {"id":12,"how_bad":2,"impact":1,"overall":2,"area":"Engineering & Structure","concern":"Drafting ambiguity on structural drawings regarding the use of Mesh 156 versus glass fiber mesh around openings.","raised_by":"Team","root_causes":"","proposed_measures":"Production and Architectural teams to formally request clarification from the structural engineers (Stacey).","action_items":"","accountable_person":"Yanga Mqhatu & Etumeleng Maloma","status":"Resolved","meeting_id":null},
  {"id":13,"how_bad":2,"impact":2,"overall":4,"area":"Engineering & Structure","concern":"Thermal bridging failure. The current 250mm rib spacing fails to meet US ICC thermal codes without adding expensive, supplemental insulation layers.","raised_by":"Team","root_causes":"","proposed_measures":"","action_items":"","accountable_person":"","status":"Resolved","meeting_id":null},
  {"id":14,"how_bad":3,"impact":3,"overall":9,"area":"Production","concern":"A critical \"gray area\" currently exists regarding the handover of responsibility and liability between factory production and on-site assembly.","raised_by":"Team","root_causes":"","proposed_measures":"The team must develop a clear, formal procedure for on-site and factory quality control to mitigate liabilities across the teams.","action_items":"","accountable_person":"All Team Members","status":"Pending","meeting_id":null},
  {"id":15,"how_bad":2,"impact":2,"overall":4,"area":"Production","concern":"Knowledge Silos in Production","raised_by":"Team","root_causes":"The factory team is unaware of the existing CPP3 workflow and is attempting to create redundant processes.","proposed_measures":"Accelerate the completion of the Confluence wiki page to centralize all documentation, bridging the gap between engineering and the factory floor.","action_items":"","accountable_person":"Adrien Gesulfo","status":"Pending","meeting_id":null},
  {"id":16,"how_bad":2,"impact":2,"overall":4,"area":"Production","concern":"Draft Program Misalignment","raised_by":"Team","root_causes":"The current management program is out of sequence, scheduling construction/manufacturing to start before production drawings and coordination are fully finalized, risking severe on-site errors and rushing.","proposed_measures":"Camilo to immediately revise the schedule (specifically adjusting line items 29 and 30) to include the new coordination periods, sign-off gates, and concrete curing times.","action_items":"","accountable_person":"Camilo Mogni","status":"Pending","meeting_id":null},
  {"id":17,"how_bad":3,"impact":2,"overall":6,"area":"Production","concern":"Resource / Space Clashes. Competing priorities between R&D lab testing and production manufacturing could bottleneck factory space.","raised_by":"Team","root_causes":"","proposed_measures":"Ryno is meeting with Jared to map out the exact sequence of lab testing vs. production to allocate floor space effectively.","action_items":"","accountable_person":"Yanga Mqhatu","status":"Resolved","meeting_id":null},
  {"id":18,"how_bad":2,"impact":2,"overall":4,"area":"Production","concern":"Production Rate Discrepancy. The factory is currently producing 8 panels every 2 days, which severely trails the 13 panels/day budgeted assumption.","raised_by":"Team","root_causes":"","proposed_measures":"Implement stacking methodologies to save space and mandate daily factory labor tracking (Etumeleng/Kofi) to refine our baseline rates for US costing.","action_items":"","accountable_person":"Etumeleng Maloma & Kofi","status":"Pending","meeting_id":null},
  {"id":19,"how_bad":2,"impact":2,"overall":4,"area":"Timeline & Scheduling","concern":"The impending delivery of the structural design (April 2nd) requires immediate cross-referencing to prevent interferences and delays.","raised_by":"Team","root_causes":"","proposed_measures":"Early discussions are required with the Engineering team to define the exact timing and format of the information handover. Camilo emphasized that the architects and engineers *must* hold a technical coordination meeting before April 7th.","action_items":"","accountable_person":"Dwayne Jacobs & Yanga Mqhatu","status":"Resolved","meeting_id":null},
  {"id":20,"how_bad":2,"impact":2,"overall":4,"area":"Timeline & Scheduling","concern":"Sealant Material Limitations. The proposed 20mm soft joint gap may cause the sealant to fail if it exceeds the manufacturer's maximum gap specifications.","raised_by":"Team","root_causes":"","proposed_measures":"Engineering (Dan) to verify exact product specifications for the chosen sealant.","action_items":"","accountable_person":"Daniel Mnthambala","status":"Pending","meeting_id":null},
  {"id":21,"how_bad":2,"impact":2,"overall":4,"area":"Timeline & Scheduling","concern":"Site Manager capacity constraint. Mr. Kofi is currently tied up with other critical engineering work, which risks delaying focused planning for this project.","raised_by":"Team","root_causes":"","proposed_measures":"","action_items":"","accountable_person":"","status":"Resolved","meeting_id":null},
  {"id":22,"how_bad":2,"impact":2,"overall":4,"area":"Timeline & Scheduling","concern":"Stakeholder uncertainty regarding the site start date and project timeline.","raised_by":"Team","root_causes":"","proposed_measures":"","action_items":"","accountable_person":"","status":"Resolved","meeting_id":null},
  {"id":23,"how_bad":3,"impact":2,"overall":6,"area":"Timeline & Scheduling","concern":"Winter Concrete Curing Times","raised_by":"Team","root_causes":"Standard 7-day curing times may be insufficient due to approaching winter weather, potentially delaying the unpropping of the roof and the drilling for chemical anchors.","proposed_measures":"Engineering (Daniel/Lana) to explicitly specify minimum curing times and weather-dependent tolerances in the official Quality Management (QM) documentation. Lana will also be on-site ~3 days a week for physical inspections.","action_items":"","accountable_person":"Ryno Van Den Berg","status":"Pending","meeting_id":null},
  {"id":24,"how_bad":2,"impact":2,"overall":4,"area":"Timeline & Scheduling","concern":"Design vs. Construction Timeline Disconnect. Design teams felt rushed to issue Rev 0 while minor coordination with production is ongoing.","raised_by":"Team","root_causes":"","proposed_measures":"Moving forward, the team will lean entirely on the RFI process to bridge the gap between Rev 0 and Rev 1 without stalling site establishment.","action_items":"","accountable_person":"Yanga Mqhatu","status":"Pending","meeting_id":null},
  {"id":25,"how_bad":3,"impact":3,"overall":9,"area":"Timeline & Scheduling","concern":"The project will miss the June 26th MVP completion date if finalized construction drawings are not issued by the engineering team immediately. Working off assumptions risks structural failure and liability.","raised_by":"Team","root_causes":"","proposed_measures":"Kirsten and Ryno will formally demand \"For Construction\" documentation from the engineering/architectural teams today.","action_items":"","accountable_person":"Kirsten","status":"Pending","meeting_id":null},
  {"id":26,"how_bad":2,"impact":2,"overall":4,"area":"Timeline & Scheduling","concern":"EPS supply delays could halt panel production if ordering waits for the final cutting schedules.","raised_by":"Team","root_causes":"","proposed_measures":"Ryno is bypassing the wait and amending the existing EPS order to ensure sufficient MVP coverage immediately.","action_items":"","accountable_person":"Ryno Van Den Berg","status":"Resolved","meeting_id":null},
  {"id":28,"how_bad":2,"impact":3,"overall":6,"area":"Production","concern":"3 120kg mixes only made 15 of these elements, less than half the desired elements in 1 day ","raised_by":"Team","root_causes":"Material setting up and production line","proposed_measures":"get 2 more mixers and 2 more teams to mix 3 120l at a time","action_items":"","accountable_person":"Kirsten","status":"Pending","meeting_id":null}
];

export default function PostmortemView() {
  const [postmortems, setPostmortems] = useState(INITIAL_POSTMORTEM_DATA);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // App Tabs State: 'register' or 'eda'
  const [activeSubTab, setActiveSubTab] = useState('register');

  // Filters State
  const [search, setSearch] = useState('');
  const [areaFilter, setAreaFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [severityFilter, setSeverityFilter] = useState('');

  // Drawer Form State
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [isCustomPerson, setIsCustomPerson] = useState(false);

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

  const fetchRecords = async () => {
    try {
      const params = new URLSearchParams();
      if (search) params.append('search', search);
      if (areaFilter) params.append('area', areaFilter);
      if (statusFilter) params.append('status', statusFilter);
      if (severityFilter) params.append('severity', severityFilter);

      const response = await fetch(`/api/postmortem?${params.toString()}`);
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setPostmortems(data);
          setError(null);
          return;
        }
      }
    } catch (err) {
      console.log("API server not active, using local extracted database records.");
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [search, areaFilter, statusFilter, severityFilter]);

  // Client-side filtering over postmortems
  const filteredPostmortems = postmortems.filter(item => {
    if (areaFilter && item.area !== areaFilter) return false;
    if (statusFilter && item.status !== statusFilter) return false;
    if (severityFilter && item.how_bad !== parseInt(severityFilter)) return false;
    if (search) {
      const q = search.toLowerCase();
      const matchConcern = item.concern?.toLowerCase().includes(q);
      const matchCauses = item.root_causes?.toLowerCase().includes(q);
      const matchMeasures = item.proposed_measures?.toLowerCase().includes(q);
      const matchPerson = item.accountable_person?.toLowerCase().includes(q);
      return matchConcern || matchCauses || matchMeasures || matchPerson;
    }
    return true;
  });

  const handleOpenNew = () => {
    setEditingId(null);
    setIsCustomPerson(false);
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
    const person = item.accountable_person || '';
    setIsCustomPerson(Boolean(person && !PEOPLE_OPTIONS.includes(person)));
    setFormData({
      area: item.area,
      concern: item.concern,
      how_bad: item.how_bad,
      impact: item.impact,
      raised_by: item.raised_by || 'Team',
      root_causes: item.root_causes || '',
      proposed_measures: item.proposed_measures || '',
      action_items: item.action_items || '',
      accountable_person: person,
      status: item.status || 'Pending'
    });
    setDrawerOpen(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm('Are you sure you want to delete this retrospective record?')) return;
    setPostmortems(prev => prev.filter(p => p.id !== id));
  };

  const handleQuickStatusChange = (item, newStatus) => {
    setPostmortems(prev => prev.map(p => p.id === item.id ? { ...p, status: newStatus } : p));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.concern.trim()) {
      alert('Please fill out the Concern field.');
      return;
    }
    if (editingId) {
      setPostmortems(prev => prev.map(p => p.id === editingId ? { ...p, ...formData, overall: formData.how_bad * formData.impact } : p));
    } else {
      const newId = Math.max(...postmortems.map(p => p.id), 0) + 1;
      setPostmortems(prev => [...prev, { id: newId, ...formData, overall: formData.how_bad * formData.impact }]);
    }
    setDrawerOpen(false);
  };

  const totalRecords = filteredPostmortems.length;
  const criticalCount = filteredPostmortems.filter(p => p.overall >= 6).length;
  const pendingCount = filteredPostmortems.filter(p => p.status === 'Pending').length;
  const inProgressCount = filteredPostmortems.filter(p => p.status === 'In Progress').length;
  const resolvedCount = filteredPostmortems.filter(p => p.status === 'Resolved').length;
  const avgOverall = totalRecords > 0 
    ? (filteredPostmortems.reduce((acc, c) => acc + c.overall, 0) / totalRecords).toFixed(1)
    : '0.0';

  const getCategoryStats = () => {
    const counts = {};
    const sums = {};
    filteredPostmortems.forEach(p => {
      counts[p.area] = (counts[p.area] || 0) + 1;
      sums[p.area] = (sums[p.area] || 0) + Number(p.overall || 0);
    });
    return Object.keys(counts).map(area => ({
      area,
      count: counts[area],
      avg_exposure: (sums[area] / counts[area]).toFixed(2)
    })).sort((a, b) => b.count - a.count);
  };

  const categoryStats = getCategoryStats();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Sub Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(255,255,255,0.03)', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: '#fff' }}>Postmortem &amp; Risk Register</h2>
          <p style={{ fontSize: '0.85rem', color: '#94a3b8', margin: '4px 0 0 0' }}>Populated with 27 items extracted from prj045 v3.0 database</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={handleOpenNew} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '0.5rem 1rem', borderRadius: '8px', background: '#eab308', color: '#0f172a', fontWeight: 600, border: 'none', cursor: 'pointer' }}>
            <Plus size={16} /> Add Record
          </button>
        </div>
      </div>

      {/* Sub Tabs */}
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '0.5rem' }}>
        <button 
          style={{ background: activeSubTab === 'register' ? 'rgba(234, 179, 8, 0.15)' : 'transparent', color: activeSubTab === 'register' ? '#eab308' : '#94a3b8', border: activeSubTab === 'register' ? '1px solid rgba(234, 179, 8, 0.3)' : '1px solid transparent', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
          onClick={() => setActiveSubTab('register')}
        >
          <Layers size={16} /> Retrospective Register ({totalRecords})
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
              <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Database records</span>
            </div>
            <div style={{ background: 'rgba(239,68,68,0.05)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(239,68,68,0.2)' }}>
              <span style={{ fontSize: '0.8rem', color: '#f87171', textTransform: 'uppercase', letterSpacing: '0.05em' }}>High Risk Risks</span>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#ef4444', margin: '0.5rem 0' }}>{criticalCount}</div>
              <span style={{ fontSize: '0.75rem', color: '#f87171' }}>Exposure score ≥ 6</span>
            </div>
            <div style={{ background: 'rgba(245,158,11,0.05)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(245,158,11,0.2)' }}>
              <span style={{ fontSize: '0.8rem', color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Average Exposure</span>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fbbf24', margin: '0.5rem 0' }}>{avgOverall}</div>
              <span style={{ fontSize: '0.75rem', color: '#fbbf24' }}>Scale 1 to 9</span>
            </div>
            <div style={{ background: 'rgba(16,185,129,0.05)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(16,185,129,0.2)' }}>
              <span style={{ fontSize: '0.8rem', color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Resolution Tracks</span>
              <div style={{ fontSize: '1.1rem', fontWeight: 700, margin: '0.5rem 0' }}>
                <span style={{ color: '#34d399' }}>{resolvedCount} Resolved</span> · <span style={{ color: '#60a5fa' }}>{inProgressCount} Progress</span> · <span style={{ color: '#fbbf24' }}>{pendingCount} Pending</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: '#34d399' }}>Database status tracks</span>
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
                {filteredPostmortems.map(item => (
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
                    <td style={{ padding: '0.75rem 1rem', maxWidth: '280px' }}>{item.concern}</td>
                    <td style={{ padding: '0.75rem 1rem', maxWidth: '280px', color: '#94a3b8' }}>{item.proposed_measures || 'Pending'}</td>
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
              Analysis of <strong>{totalRecords} database items</strong> evaluated across Severity ("How Bad") and Impact dimensions with average risk exposure of <strong>{avgOverall} / 9</strong>.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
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
                {!isCustomPerson ? (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <select 
                      value={PEOPLE_OPTIONS.includes(formData.accountable_person) ? formData.accountable_person : (formData.accountable_person ? '__custom_val__' : '')} 
                      onChange={(e) => {
                        if (e.target.value === '__custom__') {
                          setIsCustomPerson(true);
                        } else if (e.target.value === '__custom_val__') {
                          // Keep existing custom value
                        } else {
                          setFormData({ ...formData, accountable_person: e.target.value });
                        }
                      }} 
                      style={{ width: '100%', padding: '0.5rem', background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px' }}
                    >
                      <option value="">-- Select Accountable Person --</option>
                      {PEOPLE_OPTIONS.map(person => (
                        <option key={person} value={person}>{person}</option>
                      ))}
                      {formData.accountable_person && !PEOPLE_OPTIONS.includes(formData.accountable_person) && (
                        <option value="__custom_val__">{formData.accountable_person} (Current)</option>
                      )}
                      <option value="__custom__">+ Enter Custom Name...</option>
                    </select>
                  </div>
                ) : (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input 
                      type="text" 
                      value={formData.accountable_person} 
                      onChange={(e) => setFormData({ ...formData, accountable_person: e.target.value })} 
                      placeholder="Enter custom accountable person..."
                      style={{ flex: 1, padding: '0.5rem', background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '6px' }} 
                    />
                    <button 
                      type="button" 
                      onClick={() => setIsCustomPerson(false)}
                      style={{ padding: '0.5rem 0.75rem', background: 'rgba(255,255,255,0.1)', color: '#94a3b8', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem' }}
                      title="Select from list"
                    >
                      Select List
                    </button>
                  </div>
                )}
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
