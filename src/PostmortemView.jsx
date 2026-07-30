import React, { useState, useEffect } from 'react';
import { syncRiskToRelatedSections } from './riskProtocol';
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

const generate5WhysSuggestion = (area, concern) => {
  const c = (concern || '').toLowerCase();
  
  if (c.includes('permission') || c.includes('access') || c.includes('blocker') || c.includes('auth') || c.includes('lock')) {
    return 'User access credentials locked -> Access request unrouted -> Lack of centralized permissions matrix -> Downstream team isolated in data silo -> Cross-functional software onboarding process missing';
  }
  if (c.includes('delay') || c.includes('schedule') || c.includes('late') || c.includes('program') || c.includes('time')) {
    return 'Schedule milestone delayed -> Dependency inputs delivered late -> Prerequisite coordination session omitted -> PM schedule unaligned with technical leads -> Lack of formal sign-off gates prior to execution';
  }
  if (c.includes('cost') || c.includes('budget') || c.includes('expense') || c.includes('approval') || c.includes('rate')) {
    return 'Expense approval stalled -> Budget holder unassigned in financial software -> Cost code workflow unmapped -> Finance & Operations approval policies disconnected -> Missing automated procurement authorization matrix';
  }
  if (c.includes('thermal') || c.includes('crack') || c.includes('code') || c.includes('drawing') || c.includes('detail') || c.includes('mesh')) {
    return 'Technical spec non-compliance -> Design detail unreviewed against building code -> Late structural overlay handover -> Disconnected design freeze between architecture & engineering -> Lack of early constructability review gate';
  }
  if (c.includes('panel') || c.includes('factory') || c.includes('transit') || c.includes('damage') || c.includes('mix') || c.includes('yield')) {
    return 'Physical damage / quality defect during transport -> Manual handling methods used for heavy elements -> Transport & offloading procedure undefined -> Factory & site liability boundary uncoordinated -> Quality management checklist missing for logistics';
  }

  switch (area) {
    case 'Costing & Budget':
      return 'Budget tracking variance -> Cost estimation workflow unmapped -> Procurement executed off assumptions -> Lack of real-time expense tracking -> Absence of centralized financial governance';
    case 'Engineering & Structure':
      return 'Engineering detail mismatch -> Handover documentation incomplete -> Structural & architectural model overlay delayed -> Rushed Rev 0 issuance -> Pre-fabrication technical review gate missing';
    case 'Production':
      return 'Factory floor bottleneck -> Assembly workflow uncoordinated -> Machine floor space clash -> Factory team unonboarded to CPP workflow -> Lack of concurrent production engineering review';
    case 'Timeline & Scheduling':
      return 'Critical path delay -> Baseline schedule sequence out of order -> Prerequisite sign-offs skipped -> Disconnected leadership discussions -> Absence of centralized PM milestone gates';
    case 'Architecture & Concept':
      return 'Design drawing misalignment -> Factory detail requirements omitted from architectural model -> Downstream constructability review omitted -> Design freeze uncoordinated -> Lack of integrated design-to-production workflow';
    default:
      return 'Symptom identified on site/factory -> Immediate cause unaddressed -> Operational process flaw -> Inter-departmental coordination gap -> Systemic root cause requiring procedural prevention';
  }
};

// Extracted directly from backend/project_pm.db with Phase 1-5 enhancements
const INITIAL_POSTMORTEM_DATA = [
  {"id":1,"how_bad":2,"impact":2,"overall":4,"area":"Costing & Budget","concern":"Autodesk Permissions Blocker","raised_by":"Team","root_causes":"ACC platform access locked -> QS & factory teams isolated -> manual workarounds required -> data silos created","proposed_measures":"Ensure the BIM design support team creates a master permissions table to grant appropriate access to consultants and downstream users.","action_items":"","accountable_person":"Adrien Gesulfo","status":"Pending","meeting_id":null,"estimated_cost_impact":15000,"estimated_days_delayed":3,"score_justification":"Workarounds consumed QS time and delayed cost estimates."},
  {"id":2,"how_bad":2,"impact":1,"overall":2,"area":"Costing & Budget","concern":"Unclear project approval workflow for expenses, which could delay material procurement and skew cost tracking against the R1.747m estimate.","raised_by":"Team","root_causes":"Approval process unmapped -> procurement stalled -> budget holder unassigned","proposed_measures":"Camilo and Yanga will meet outside of this session to finalize the approval workflow. Yanga will engage Finance to set up the dedicated project code.","action_items":"","accountable_person":"Yanga Mqhatu","status":"Pending","meeting_id":null,"estimated_cost_impact":8000,"estimated_days_delayed":2,"score_justification":"Delay in expense routing creates float consumption."},
  {"id":3,"how_bad":2,"impact":2,"overall":4,"area":"Costing & Budget","concern":"System Approval Blocker. Materials cannot be procured until the budget holder is identified and the 3-tier approval workflow is set up in Zero/Max.","raised_by":"Team","root_causes":"Budget holder unassigned -> Zero/Max workflow locked -> procurement stalled","proposed_measures":"Camilo is actively resolving the budget holder designation to unlock the system.","action_items":"","accountable_person":"Camilo Mogni","status":"Pending","meeting_id":null,"estimated_cost_impact":25000,"estimated_days_delayed":5,"score_justification":"Stalls material orders for Wimberly prototype."},
  {"id":4,"how_bad":3,"impact":2,"overall":6,"area":"Engineering & Structure","concern":"Project Access. Camilo is locked out of project links due to authentication code errors.","raised_by":"Team","root_causes":"Auth code errors -> PM locked out of Google Group projects -> BIM extraction templates delayed","proposed_measures":"Stefan will provide past project data (EOT and US Prototype) and detailed rate buildups so the BIM team can fine-tune their extraction templates and benchmark results side-by-side.","action_items":"","accountable_person":"Busisiwe Mgwenya","status":"Pending","meeting_id":null,"estimated_cost_impact":12000,"estimated_days_delayed":4,"score_justification":"Blocks PM oversight across past benchmark data."},
  {"id":5,"how_bad":3,"impact":2,"overall":6,"area":"Engineering & Structure","concern":"Concrete columns that match the full wall thickness create a thermal bridge from the exterior to the interior.","raised_by":"Team","root_causes":"250mm rib spacing -> column matching full wall thickness -> uninsulated thermal bridge -> energy code failure risk","proposed_measures":"Remove HVAC EPS openings from Prototype 1; test via a separate, smaller side task.","action_items":"","accountable_person":"Adrian Kelly","status":"Pending","meeting_id":null,"estimated_cost_impact":50000,"estimated_days_delayed":7,"score_justification":"Physical structural/thermal code compliance risk requiring redesign."},
  {"id":6,"how_bad":2,"impact":2,"overall":4,"area":"Architecture & Concept","concern":"Potential misalignment between the drawings provided by the design teams and the specific details required by the production factory.","raised_by":"Team","root_causes":"Architectural models issued -> production factory details omitted -> constructability disconnect","proposed_measures":"Joshua and Adrian will utilize tomorrow's prototype session to conduct a thorough coordination review with the production and site teams (including Reo and Kirsten).","action_items":"","accountable_person":"Adrian Kelly","status":"Pending","meeting_id":null,"estimated_cost_impact":18000,"estimated_days_delayed":4,"score_justification":"Risk of factory drawing rework."},
  {"id":7,"how_bad":2,"impact":2,"overall":4,"area":"Engineering & Structure","concern":"The delay in roof production drawings requires a structured approach to coordination before panel production begins.","raised_by":"Team","root_causes":"Roof design pending -> coordination delayed -> panel manufacturing blocked","proposed_measures":"Project Team: Hold a coordination meeting on or shortly after April 2nd, once structural documentation is finalized.","action_items":"","accountable_person":"Stacey Farrant","status":"Pending","meeting_id":null,"estimated_cost_impact":22000,"estimated_days_delayed":6,"score_justification":"Delays factory start date for roof panels."},
  {"id":8,"how_bad":2,"impact":2,"overall":4,"area":"Engineering & Structure","concern":"Architectural technical documentation is delayed. Structural model overlay needed for new steel columns.","raised_by":"Team","root_causes":"Structural model unfinalized -> steel column overlay missing -> architectural documentation stalled","proposed_measures":"Yanga and Dwayne to hold a dedicated planning session (Thursday) to draft the sequence.","action_items":"","accountable_person":"Stacey Farrant","status":"Pending","meeting_id":null,"estimated_cost_impact":15000,"estimated_days_delayed":5,"score_justification":"Blocks fascia and roof sheeting details."},
  {"id":9,"how_bad":2,"impact":2,"overall":4,"area":"Engineering & Structure","concern":"Adrian's modeling tool, CPP, only supports frame elements and does not follow the roof slope.","raised_by":"Team","root_causes":"Legacy CPP tool limitations -> frame elements only -> roof slope unsupported -> manual drafting workarounds","proposed_measures":"Drafting Unit (Lindani): Compile a list of challenges with the CPP tool and review them with Adrian.","action_items":"","accountable_person":"Lindani","status":"Pending","meeting_id":null,"estimated_cost_impact":10000,"estimated_days_delayed":3,"score_justification":"Forces manual adjustments for angled roof elements."},
  {"id":10,"how_bad":2,"impact":1,"overall":2,"area":"Engineering & Structure","concern":"Incomplete Information. Connection details between webs and beams are missing from the engineering handover.","raised_by":"Team","root_causes":"Engineering handover issued -> connection details omitted -> assembly questions unaddressed","proposed_measures":"Ryno is reviewing the package to compile a consolidated list of questions for the engineers by Friday.","action_items":"","accountable_person":"Ryno Van Den Berg","status":"Pending","meeting_id":null,"estimated_cost_impact":5000,"estimated_days_delayed":2,"score_justification":"RFI process required before fabrication."},
  {"id":11,"how_bad":3,"impact":2,"overall":6,"area":"Engineering & Structure","concern":"Wall Stability. 4-meter high non-loadbearing walls may crack under wind loads or foundation movement without sufficient top bracing.","raised_by":"Team","root_causes":"4m wall height -> unbraced top edge -> wind/foundation flexing -> cracking risk","proposed_measures":"Engineering to review the structural solution for the prototype to assess the need for additional lateral connections (hoop iron).","action_items":"","accountable_person":"Adrian Kelly","status":"Pending","meeting_id":null,"estimated_cost_impact":35000,"estimated_days_delayed":4,"score_justification":"Structural integrity risk if unbraced."},
  {"id":12,"how_bad":2,"impact":1,"overall":2,"area":"Engineering & Structure","concern":"Drafting ambiguity on structural drawings regarding the use of Mesh 156 versus glass fiber mesh around openings.","raised_by":"Team","root_causes":"Drawing notes ambiguous -> Mesh 156 vs glass fiber unclarified -> BOQ pricing uncertainty","proposed_measures":"Production and Architectural teams to formally request clarification from the structural engineers (Stacey).","action_items":"","accountable_person":"Yanga Mqhatu","status":"Resolved","meeting_id":null,"estimated_cost_impact":3000,"estimated_days_delayed":0,"score_justification":"Clarified in engineering review."},
  {"id":13,"how_bad":2,"impact":2,"overall":4,"area":"Engineering & Structure","concern":"Thermal bridging failure. The current 250mm rib spacing fails to meet US ICC thermal codes without adding expensive, supplemental insulation layers.","raised_by":"Team","root_causes":"250mm rib spacing -> high thermal transfer -> US ICC code failure -> supplemental insulation required","proposed_measures":"Prioritize design and testing of thinner ribs for Prototype 2 / MVP.","action_items":"","accountable_person":"Adrian Kelly","status":"Resolved","meeting_id":null,"estimated_cost_impact":45000,"estimated_days_delayed":0,"score_justification":"Resolved for Prototype 1 baseline."},
  {"id":14,"how_bad":3,"impact":3,"overall":9,"area":"Production","concern":"A critical \"gray area\" currently exists regarding the handover of responsibility and liability between factory production and on-site assembly.","raised_by":"Team","root_causes":"Unclear handover boundary -> factory vs site liability undefined -> quality checks uncoordinated","proposed_measures":"Develop a clear, formal procedure for on-site and factory quality control to mitigate liabilities across the teams.","action_items":"","accountable_person":"Camilo Mogni","status":"Pending","meeting_id":null,"estimated_cost_impact":60000,"estimated_days_delayed":8,"score_justification":"High commercial and operational liability risk across units."},
  {"id":15,"how_bad":2,"impact":2,"overall":4,"area":"Production","concern":"Knowledge Silos in Production. Factory team unaware of existing CPP3 workflow and creating redundant processes.","raised_by":"Team","root_causes":"Documentation uncentralized -> factory unaware of CPP3 workflow -> redundant process creation","proposed_measures":"Accelerate completion of Confluence wiki page to centralize documentation between engineering and factory.","action_items":"","accountable_person":"Adrien Gesulfo","status":"Pending","meeting_id":null,"estimated_cost_impact":15000,"estimated_days_delayed":3,"score_justification":"Duplicated labor hours on factory floor."},
  {"id":16,"how_bad":2,"impact":2,"overall":4,"area":"Production","concern":"Draft Program Misalignment. Current management program is out of sequence, scheduling manufacturing before production drawings are finalized.","raised_by":"Team","root_causes":"Out-of-sequence schedule -> manufacturing planned before drawings -> rushing & error risk","proposed_measures":"Camilo to immediately revise the schedule (adjusting line items 29/30) to include coordination periods and sign-off gates.","action_items":"","accountable_person":"Camilo Mogni","status":"Pending","meeting_id":null,"estimated_cost_impact":40000,"estimated_days_delayed":6,"score_justification":"High risk of site assembly errors and rushed production."},
  {"id":17,"how_bad":3,"impact":2,"overall":6,"area":"Production","concern":"Resource / Space Clashes. Competing priorities between R&D lab testing and production manufacturing could bottleneck factory space.","raised_by":"Team","root_causes":"Factory floor unassigned -> R&D testing vs production clash -> space bottleneck","proposed_measures":"Ryno is meeting with Jared to map out the exact sequence of lab testing vs production to allocate floor space effectively.","action_items":"","accountable_person":"Yanga Mqhatu","status":"Resolved","meeting_id":null,"estimated_cost_impact":20000,"estimated_days_delayed":0,"score_justification":"Space allocated during schedule alignment."},
  {"id":18,"how_bad":2,"impact":2,"overall":4,"area":"Production","concern":"Production Rate Discrepancy. Factory producing 8 panels every 2 days, trailing the 13 panels/day budgeted assumption.","raised_by":"Team","root_causes":"Manual assembly workflow -> space constraints -> production rate (4 panels/day) vs budget (13 panels/day)","proposed_measures":"Implement stacking methodologies and mandate daily factory labor tracking to refine US costing rates.","action_items":"","accountable_person":"Etumeleng Maloma","status":"Pending","meeting_id":null,"estimated_cost_impact":55000,"estimated_days_delayed":10,"score_justification":"Direct labor overrun and schedule drag against target."},
  {"id":19,"how_bad":2,"impact":2,"overall":4,"area":"Timeline & Scheduling","concern":"Impending delivery of structural design (April 2nd) requires immediate cross-referencing to prevent interferences.","raised_by":"Team","root_causes":"Structural delivery date -> cross-referencing pending -> interference check needed","proposed_measures":"Architects and engineers to hold technical coordination meeting before April 7th.","action_items":"","accountable_person":"Dwayne Jacobs","status":"Resolved","meeting_id":null,"estimated_cost_impact":10000,"estimated_days_delayed":0,"score_justification":"Coordination session held."},
  {"id":20,"how_bad":2,"impact":2,"overall":4,"area":"Timeline & Scheduling","concern":"Sealant Material Limitations. 20mm soft joint gap may cause sealant to fail if it exceeds manufacturer max gap specs.","raised_by":"Team","root_causes":"20mm joint gap -> spec threshold exceeded -> sealant failure risk","proposed_measures":"Engineering (Dan) to verify exact product specifications for the chosen sealant.","action_items":"","accountable_person":"Daniel Mnthambala","status":"Pending","meeting_id":null,"estimated_cost_impact":14000,"estimated_days_delayed":2,"score_justification":"Requires product spec verification to avoid water ingress."},
  {"id":21,"how_bad":2,"impact":2,"overall":4,"area":"Timeline & Scheduling","concern":"Site Manager capacity constraint. Mr. Kofi tied up with other critical engineering work, risking planning delays.","raised_by":"Team","root_causes":"Site manager dual allocation -> planning bandwidth bottleneck","proposed_measures":"Yanga managing info collation so Mr. Kofi can execute upon availability.","action_items":"","accountable_person":"Yanga Mqhatu","status":"Resolved","meeting_id":null,"estimated_cost_impact":8000,"estimated_days_delayed":0,"score_justification":"Resolved via Interim collation."},
  {"id":22,"how_bad":2,"impact":2,"overall":4,"area":"Timeline & Scheduling","concern":"Stakeholder uncertainty regarding the site start date and project timeline.","raised_by":"Team","root_causes":"Schedule updates uncommunicated -> stakeholder uncertainty","proposed_measures":"Deliver comprehensive construction project plan bundle.","action_items":"","accountable_person":"Yanga Mqhatu","status":"Resolved","meeting_id":null,"estimated_cost_impact":5000,"estimated_days_delayed":0,"score_justification":"Resolved via plan issue."},
  {"id":23,"how_bad":3,"impact":2,"overall":6,"area":"Timeline & Scheduling","concern":"Winter Concrete Curing Times. Standard 7-day curing time insufficient due to winter weather, delaying unpropping.","raised_by":"Team","root_causes":"Winter cold temperatures -> slow concrete curing -> premature unpropping risk -> chemical anchor drilling delay","proposed_measures":"Specify minimum curing times and weather tolerances in QM documentation. Lana on-site 3 days/week.","action_items":"","accountable_person":"Ryno Van Den Berg","status":"Pending","meeting_id":null,"estimated_cost_impact":30000,"estimated_days_delayed":7,"score_justification":"Work stoppage (>4h) and weather-dependent curing constraint."},
  {"id":24,"how_bad":2,"impact":2,"overall":4,"area":"Timeline & Scheduling","concern":"Design vs. Construction Timeline Disconnect. Design teams felt rushed to issue Rev 0 while coordination ongoing.","raised_by":"Team","root_causes":"Rushed Rev 0 issue -> coordination ongoing -> disconnect between design freeze and production","proposed_measures":"Lean on RFI process to bridge Rev 0 to Rev 1 gap without stalling site establishment.","action_items":"","accountable_person":"Yanga Mqhatu","status":"Pending","meeting_id":null,"estimated_cost_impact":18000,"estimated_days_delayed":4,"score_justification":"Managed via RFI process to preserve site start date."},
  {"id":25,"how_bad":3,"impact":3,"overall":9,"area":"Timeline & Scheduling","concern":"Project will miss June 26th MVP completion date if finalized construction drawings are not issued by engineering immediately.","raised_by":"Team","root_causes":"Construction drawings delayed -> working off assumptions -> structural failure liability risk -> June 26 MVP date threatened","proposed_measures":"Formally demand For Construction documentation from engineering/architectural teams.","action_items":"","accountable_person":"Kirsten Wall","status":"Pending","meeting_id":null,"estimated_cost_impact":95000,"estimated_days_delayed":14,"score_justification":"High severity (structural compliance risk) & high impact (pushes MVP completion date)."},
  {"id":26,"how_bad":2,"impact":2,"overall":4,"area":"Timeline & Scheduling","concern":"EPS supply delays could halt panel production if ordering waits for final cutting schedules.","raised_by":"Team","root_causes":"Cutting schedule wait -> EPS order delayed -> factory panel production halt","proposed_measures":"Bypass wait and amend existing EPS order immediately for MVP coverage.","action_items":"","accountable_person":"Ryno Van Den Berg","status":"Resolved","meeting_id":null,"estimated_cost_impact":12000,"estimated_days_delayed":0,"score_justification":"Bypassed order delay by expanding existing PO."},
  {"id":28,"how_bad":2,"impact":3,"overall":6,"area":"Production","concern":"3 120kg mixes only made 15 of these elements, less than half the desired elements in 1 day.","raised_by":"Team","root_causes":"Material setting up rapidly -> production line bottleneck -> low element yield per batch","proposed_measures":"Procure 2 additional mixers and assign 2 teams to mix 3x120L concurrently.","action_items":"","accountable_person":"Kirsten Wall","status":"Pending","meeting_id":null,"estimated_cost_impact":24000,"estimated_days_delayed":5,"score_justification":"Consumes float and increases material setup waste."}
];

export default function PostmortemView({ riskList = [] }) {
  const [postmortems, setPostmortems] = useState(INITIAL_POSTMORTEM_DATA);

  useEffect(() => {
    if (riskList && riskList.length > 0) {
      setPostmortems(prev => {
        let current = [...prev];
        riskList.forEach(r => {
          const { updatedPostmortems } = syncRiskToRelatedSections(r, current, []);
          current = updatedPostmortems;
        });
        return current;
      });
    }
  }, [riskList]);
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

  // Form Fields State (Phases 1-4)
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
    status: 'Pending',
    estimated_cost_impact: 0,
    estimated_days_delayed: 0,
    score_justification: ''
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

  // Client-side filtering over postmortems (sorted starting from ID #1 ascending)
  const filteredPostmortems = postmortems
    .filter(item => {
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
    })
    .sort((a, b) => (Number(a.id) || 0) - (Number(b.id) || 0));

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
      accountable_person: PEOPLE_OPTIONS[0] || '',
      status: 'Pending',
      estimated_cost_impact: 0,
      estimated_days_delayed: 0,
      score_justification: ''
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
      status: item.status || 'Pending',
      estimated_cost_impact: item.estimated_cost_impact !== undefined ? Number(item.estimated_cost_impact) : 0,
      estimated_days_delayed: item.estimated_days_delayed !== undefined ? Number(item.estimated_days_delayed) : 0,
      score_justification: item.score_justification || ''
    });
    setDrawerOpen(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this retrospective record?')) return;
    setPostmortems(prev => prev.filter(p => p.id !== id));
    try {
      const res = await fetch(`/api/postmortem/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        fetchRecords();
      }
    } catch (err) {
      console.error('Error deleting record via API:', err);
    }
  };

  const handleQuickStatusChange = async (item, newStatus) => {
    setPostmortems(prev => prev.map(p => p.id === item.id ? { ...p, status: newStatus } : p));
    try {
      const res = await fetch(`/api/postmortem/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus })
      });
      if (res.ok) {
        fetchRecords();
      }
    } catch (err) {
      console.error('Error updating status via API:', err);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.concern.trim()) {
      alert('Please fill out the Concern field.');
      return;
    }
    if (!formData.accountable_person || formData.accountable_person.toLowerCase().includes('all team')) {
      alert('A single Directly Responsible Individual (DRI) is required. Generic team assignments are prohibited.');
      return;
    }

    const payload = {
      ...formData,
      how_bad: Number(formData.how_bad) || 2,
      impact: Number(formData.impact) || 2,
      overall: (Number(formData.how_bad) || 2) * (Number(formData.impact) || 2),
      estimated_cost_impact: Number(formData.estimated_cost_impact) || 0,
      estimated_days_delayed: Number(formData.estimated_days_delayed) || 0
    };

    // Optimistically update local state so UI reflects changes instantly
    if (editingId) {
      setPostmortems(prev => prev.map(p => p.id === editingId ? { ...p, ...payload, id: editingId } : p));
    } else {
      const newId = Math.max(...postmortems.map(p => p.id), 0) + 1;
      setPostmortems(prev => [...prev, { id: newId, ...payload }]);
    }

    try {
      const url = editingId ? `/api/postmortem/${editingId}` : '/api/postmortem';
      const method = editingId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        await fetchRecords();
      }
    } catch (err) {
      console.error('Error saving record via API:', err);
    }
    setDrawerOpen(false);
  };

  // Phase 5 Metrics Calculations
  const totalRecords = filteredPostmortems.length;
  const criticalCount = filteredPostmortems.filter(p => p.overall >= 6).length;
  const pendingCount = filteredPostmortems.filter(p => p.status === 'Pending').length;
  const inProgressCount = filteredPostmortems.filter(p => p.status === 'In Progress').length;
  const resolvedCount = filteredPostmortems.filter(p => p.status === 'Resolved').length;
  
  const totalCostImpact = filteredPostmortems.reduce((acc, c) => acc + (Number(c.estimated_cost_impact) || 0), 0);
  const totalDaysDelayed = filteredPostmortems.reduce((acc, c) => acc + (Number(c.estimated_days_delayed) || 0), 0);
  
  const avgOverall = totalRecords > 0 
    ? (filteredPostmortems.reduce((acc, c) => acc + c.overall, 0) / totalRecords).toFixed(1)
    : '0.0';

  const getCategoryStats = () => {
    const counts = {};
    const sums = {};
    const costs = {};
    const delays = {};
    filteredPostmortems.forEach(p => {
      counts[p.area] = (counts[p.area] || 0) + 1;
      sums[p.area] = (sums[p.area] || 0) + Number(p.overall || 0);
      costs[p.area] = (costs[p.area] || 0) + Number(p.estimated_cost_impact || 0);
      delays[p.area] = (delays[p.area] || 0) + Number(p.estimated_days_delayed || 0);
    });
    return Object.keys(counts).map(area => ({
      area,
      count: counts[area],
      avg_exposure: (sums[area] / counts[area]).toFixed(2),
      cost_impact: costs[area],
      days_delayed: delays[area]
    })).sort((a, b) => b.count - a.count);
  };

  const categoryStats = getCategoryStats();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Sub Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--bg-card)', padding: '1rem 1.5rem', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
        <div>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 700, margin: 0, color: 'var(--text-main)' }}>Postmortem &amp; Risk Register (Phases 1–5 SLA Engine)</h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>5 Whys Root Cause Analysis · Calibrated Risk Matrix · Single DRI · Variance Tracking</p>
        </div>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button onClick={handleOpenNew} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '0.5rem 1rem', borderRadius: '8px', background: '#eab308', color: '#0f172a', fontWeight: 600, border: 'none', cursor: 'pointer' }}>
            <Plus size={16} /> Add Retrospective Record
          </button>
        </div>
      </div>

      {/* Sub Tabs */}
      <div style={{ display: 'flex', gap: '1rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.5rem' }}>
        <button 
          style={{ background: activeSubTab === 'register' ? 'rgba(234, 179, 8, 0.15)' : 'transparent', color: activeSubTab === 'register' ? '#eab308' : 'var(--text-muted)', border: activeSubTab === 'register' ? '1px solid rgba(234, 179, 8, 0.3)' : '1px solid transparent', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
          onClick={() => setActiveSubTab('register')}
        >
          <Layers size={16} /> Retrospective Register ({totalRecords})
        </button>
        <button 
          style={{ background: activeSubTab === 'eda' ? 'rgba(234, 179, 8, 0.15)' : 'transparent', color: activeSubTab === 'eda' ? '#eab308' : 'var(--text-muted)', border: activeSubTab === 'eda' ? '1px solid rgba(234, 179, 8, 0.3)' : '1px solid transparent', padding: '0.5rem 1rem', borderRadius: '8px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}
          onClick={() => setActiveSubTab('eda')}
        >
          <BarChart2 size={16} /> Executive Variance &amp; DRI Analysis
        </button>
      </div>

      {activeSubTab === 'register' ? (
        <>
          {/* Stats Grid with Phase 5 Metrics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            <div style={{ background: 'var(--bg-card)', padding: '1.25rem', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
              <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Total Logged</span>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-main)', margin: '0.5rem 0' }}>{totalRecords}</div>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Postmortem Issues</span>
            </div>
            <div style={{ background: 'rgba(239,68,68,0.05)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(239,68,68,0.2)' }}>
              <span style={{ fontSize: '0.8rem', color: '#f87171', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Est. Cost Exposure</span>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#ef4444', margin: '0.5rem 0' }}>R{totalCostImpact.toLocaleString()}</div>
              <span style={{ fontSize: '0.75rem', color: '#f87171' }}>Financial Variance Sum</span>
            </div>
            <div style={{ background: 'rgba(245,158,11,0.05)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(245,158,11,0.2)' }}>
              <span style={{ fontSize: '0.8rem', color: '#fbbf24', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Est. Days Delayed</span>
              <div style={{ fontSize: '1.75rem', fontWeight: 700, color: '#fbbf24', margin: '0.5rem 0' }}>{totalDaysDelayed} Days</div>
              <span style={{ fontSize: '0.75rem', color: '#fbbf24' }}>Schedule Drag Sum</span>
            </div>
            <div style={{ background: 'rgba(16,185,129,0.05)', padding: '1.25rem', borderRadius: '10px', border: '1px solid rgba(16,185,129,0.2)' }}>
              <span style={{ fontSize: '0.8rem', color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Lifecycle SLA Status</span>
              <div style={{ fontSize: '1.05rem', fontWeight: 700, margin: '0.5rem 0' }}>
                <span style={{ color: '#34d399' }}>{resolvedCount} Resolved</span> · <span style={{ color: '#0284c7' }}>{inProgressCount} Active</span> · <span style={{ color: '#d97706' }}>{pendingCount} Pending</span>
              </div>
              <span style={{ fontSize: '0.75rem', color: '#34d399' }}>48h Ack / 7d Escalation Engine</span>
            </div>
          </div>

          {/* Filters */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
            <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
              <input 
                type="text" 
                placeholder="Search concern, 5 Whys root causes, or DRI..." 
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                style={{ width: '100%', padding: '0.6rem 0.6rem 0.6rem 2.2rem', borderRadius: '8px', background: 'var(--input-bg)', border: '1px solid var(--input-border)', color: 'var(--input-text)' }}
              />
            </div>
            <select value={areaFilter} onChange={(e) => setAreaFilter(e.target.value)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', background: 'var(--select-bg)', border: '1px solid var(--input-border)', color: 'var(--input-text)' }}>
              <option value="">All Categories</option>
              {PREDEFINED_AREAS.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', background: 'var(--select-bg)', border: '1px solid var(--input-border)', color: 'var(--input-text)' }}>
              <option value="">All Statuses</option>
              <option value="Pending">Pending (48h SLA)</option>
              <option value="In Progress">In Progress (7d SLA)</option>
              <option value="Resolved">Resolved</option>
            </select>
            <select value={severityFilter} onChange={(e) => setSeverityFilter(e.target.value)} style={{ padding: '0.6rem 1rem', borderRadius: '8px', background: 'var(--select-bg)', border: '1px solid var(--input-border)', color: 'var(--input-text)' }}>
              <option value="">All Severities</option>
              <option value="1">1 - Low (Admin friction)</option>
              <option value="2">2 - Medium (Work stopped &gt;4h)</option>
              <option value="3">3 - High (Physical damage / Code failure)</option>
            </select>
          </div>

          {/* Enhanced Table */}
          <div style={{ overflowX: 'auto', background: 'var(--bg-card)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--text-main)', fontSize: '0.875rem' }}>
              <thead>
                <tr style={{ background: 'var(--table-header-bg)', textAlign: 'left', borderBottom: '1px solid var(--border-light)' }}>
                  <th style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>ID</th>
                  <th style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>Matrix</th>
                  <th style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>Area</th>
                  <th style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>Concern &amp; 5 Whys Root Cause Chain</th>
                  <th style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>Variance ($ / Days)</th>
                  <th style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>Single DRI</th>
                  <th style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)' }}>Status / SLA</th>
                  <th style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPostmortems.map(item => (
                  <tr key={item.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                    <td style={{ padding: '0.75rem 1rem', color: 'var(--text-muted)', fontWeight: 600 }}>#{item.id}</td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <span style={{ 
                        padding: '0.2rem 0.5rem', 
                        borderRadius: '6px', 
                        fontSize: '0.75rem', 
                        fontWeight: 700,
                        background: item.overall >= 6 ? 'rgba(239,68,68,0.2)' : item.overall >= 3 ? 'rgba(245,158,11,0.2)' : 'rgba(59,130,246,0.2)',
                        color: item.overall >= 6 ? '#ef4444' : item.overall >= 3 ? '#d97706' : '#0284c7'
                      }} title={item.score_justification || `Severity: ${item.how_bad}, Impact: ${item.impact}`}>
                        {item.how_bad}×{item.impact} ({item.overall})
                      </span>
                    </td>
                    <td style={{ padding: '0.75rem 1rem', color: 'var(--text-main)' }}>{item.area}</td>
                    <td style={{ padding: '0.75rem 1rem', maxWidth: '320px' }}>
                      <div style={{ fontWeight: 600, color: 'var(--text-main)', marginBottom: '4px' }}>
                        {item.concern ? item.concern.replace(/\s*\*\*+\s*$/g, '').replace(/\*\*/g, '').trim() : ''}
                      </div>
                      {item.root_causes && item.root_causes.trim() ? (
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', background: 'var(--code-bg)', padding: '4px 8px', borderRadius: '4px', borderLeft: '2px solid #eab308' }}>
                          <strong style={{ color: '#d97706' }}>5 Whys:</strong> {item.root_causes.replace(/\s*\*\*+\s*$/g, '').replace(/\*\*/g, '').trim()}
                        </div>
                      ) : (
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontStyle: 'italic' }}>
                          <strong style={{ color: '#d97706' }}>5 Whys:</strong> Pending Root Cause Analysis
                        </div>
                      )}
                    </td>
                    <td style={{ padding: '0.75rem 1rem', whiteSpace: 'nowrap' }}>
                      <div style={{ color: '#ef4444', fontWeight: 600 }}>R{(Number(item.estimated_cost_impact) || 0).toLocaleString()}</div>
                      <div style={{ fontSize: '0.75rem', color: '#d97706' }}>+{item.estimated_days_delayed || 0} days</div>
                    </td>
                    <td style={{ padding: '0.75rem 1rem', color: '#0284c7', fontWeight: 600 }}>
                      {item.accountable_person && !item.accountable_person.toLowerCase().includes('all team') ? item.accountable_person : <span style={{ color: '#ef4444' }}>Assign DRI</span>}
                    </td>
                    <td style={{ padding: '0.75rem 1rem' }}>
                      <select 
                        value={item.status} 
                        onChange={(e) => handleQuickStatusChange(item, e.target.value)}
                        style={{ padding: '0.25rem 0.5rem', borderRadius: '6px', background: 'var(--select-bg)', color: item.status === 'Resolved' ? '#059669' : item.status === 'In Progress' ? '#0284c7' : '#d97706', border: '1px solid var(--border-light)', fontSize: '0.75rem', fontWeight: 600 }}
                      >
                        <option value="Pending">Pending (48h Ack)</option>
                        <option value="In Progress">In Progress (7d SLA)</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                    <td style={{ padding: '0.75rem 1rem', textAlign: 'right' }}>
                      <button onClick={() => handleOpenEdit(item)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', marginRight: '8px' }} title="Edit">
                        <Edit2 size={15} />
                      </button>
                      <button onClick={() => handleDelete(item.id)} style={{ background: 'transparent', border: 'none', color: '#ef4444', cursor: 'pointer' }} title="Delete">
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
        /* EDA & DRI Analysis View with Heatmaps */
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div style={{ background: 'var(--bg-card)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
              <Sparkles size={20} color="#eab308" />
              <h3 style={{ margin: 0, color: 'var(--text-main)', fontSize: '1.2rem' }}>Executive Variance &amp; Heatmap Analysis</h3>
            </div>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, margin: 0, fontSize: '0.9rem' }}>
              Combined heat map visualizations evaluating <strong>{totalRecords} postmortem issues</strong> across risk exposure levels, financial impact (<strong style={{ color: '#ef4444' }}>R{totalCostImpact.toLocaleString()}</strong> total), and DRI accountability per domain.
            </p>
          </div>

          {/* Dual Heatmap Grid Container */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(420px, 1fr))', gap: '1.5rem' }}>
            
            {/* Heatmap 1: Calibrated 3x3 Severity vs Impact Risk Matrix */}
            <div style={{ background: 'var(--bg-card)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h4 style={{ margin: '0 0 4px 0', color: '#d97706', fontSize: '1rem', fontWeight: 700 }}>1. 3×3 Risk Matrix Heatmap (Severity × Impact)</h4>
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Cell values depict issue count &amp; total cost impact (R)</p>
              </div>

              {(() => {
                const grid = Array(3).fill(null).map(() => Array(3).fill(null).map(() => ({ count: 0, cost: 0 })));
                filteredPostmortems.forEach(item => {
                  const s = Math.min(Math.max(item.how_bad || 2, 1), 3) - 1; // 0..2
                  const i = Math.min(Math.max(item.impact || 2, 1), 3) - 1;  // 0..2
                  grid[s][i].count += 1;
                  grid[s][i].cost += (Number(item.estimated_cost_impact) || 0);
                });

                const maxCellCost = Math.max(...grid.flatMap(row => row.map(cell => cell.cost)), 1);

                return (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '80px repeat(3, 1fr)', gap: '8px', textAlign: 'center', fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>
                      <div>Sev \ Imp</div>
                      <div>1 - Low (Minor)</div>
                      <div>2 - Med (Float)</div>
                      <div>3 - High (MVP Date)</div>
                    </div>

                    {[2, 1, 0].map(sevIdx => (
                      <div key={sevIdx} style={{ display: 'grid', gridTemplateColumns: '80px repeat(3, 1fr)', gap: '8px', alignItems: 'center' }}>
                        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: sevIdx === 2 ? '#ef4444' : sevIdx === 1 ? '#d97706' : '#0284c7' }}>
                          {sevIdx === 2 ? '3 - High' : sevIdx === 1 ? '2 - Medium' : '1 - Low'}
                        </div>
                        {[0, 1, 2].map(impIdx => {
                          const cell = grid[sevIdx][impIdx];
                          const score = (sevIdx + 1) * (impIdx + 1);
                          const intensity = cell.cost > 0 ? Math.min(cell.cost / maxCellCost, 1) : 0;
                          
                          let bg = 'var(--code-bg)';
                          let border = '1px solid var(--border-light)';
                          let textColor = 'var(--text-muted)';

                          if (cell.count > 0) {
                            if (score >= 6) {
                              bg = `rgba(239, 68, 68, ${0.25 + intensity * 0.55})`;
                              border = '1px solid rgba(239, 68, 68, 0.6)';
                              textColor = '#ef4444';
                            } else if (score >= 3) {
                              bg = `rgba(245, 158, 11, ${0.25 + intensity * 0.45})`;
                              border = '1px solid rgba(245, 158, 11, 0.5)';
                              textColor = '#d97706';
                            } else {
                              bg = `rgba(59, 130, 246, ${0.2 + intensity * 0.4})`;
                              border = '1px solid rgba(59, 130, 246, 0.4)';
                              textColor = '#0284c7';
                            }
                          }

                          return (
                            <div 
                              key={impIdx} 
                              style={{ 
                                background: bg, 
                                border, 
                                borderRadius: '8px', 
                                padding: '0.75rem 0.5rem', 
                                textAlign: 'center', 
                                display: 'flex', 
                                flexDirection: 'column', 
                                justifyContent: 'center', 
                                alignItems: 'center',
                                minHeight: '60px',
                                transition: 'all 0.2s ease'
                              }}
                            >
                              <span style={{ fontSize: '1.1rem', fontWeight: 800, color: textColor }}>{cell.count}</span>
                              <span style={{ fontSize: '0.7rem', color: cell.count > 0 ? textColor : 'var(--text-muted)', opacity: 0.9 }}>
                                {cell.cost > 0 ? `R${cell.cost >= 1000 ? (cell.cost/1000).toFixed(0) + 'k' : cell.cost}` : 'No Cost'}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                );
              })()}
            </div>

            {/* Heatmap 2: DRI vs Domain Financial Variance Matrix */}
            <div style={{ background: 'var(--bg-card)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <h4 style={{ margin: '0 0 4px 0', color: '#0284c7', fontSize: '1rem', fontWeight: 700 }}>2. DRI Accountability vs Domain Financial Exposure Heatmap</h4>
                <p style={{ margin: 0, fontSize: '0.75rem', color: 'var(--text-muted)' }}>Total cost exposure (R) per Single DRI across project categories</p>
              </div>

              {(() => {
                const dris = Array.from(new Set(filteredPostmortems.map(p => p.accountable_person || 'Unassigned')))
                  .filter(d => d && !d.toLowerCase().includes('all team'))
                  .sort();
                
                const matrix = {};
                dris.forEach(dri => {
                  matrix[dri] = {};
                  PREDEFINED_AREAS.forEach(area => { matrix[dri][area] = { count: 0, cost: 0 }; });
                });

                let maxDriCost = 1;

                filteredPostmortems.forEach(item => {
                  const dri = (item.accountable_person && !item.accountable_person.toLowerCase().includes('all team')) ? item.accountable_person : 'Unassigned';
                  if (!matrix[dri]) {
                    matrix[dri] = {};
                    PREDEFINED_AREAS.forEach(area => { matrix[dri][area] = { count: 0, cost: 0 }; });
                  }
                  if (matrix[dri][item.area]) {
                    matrix[dri][item.area].count += 1;
                    const costVal = Number(item.estimated_cost_impact) || 0;
                    matrix[dri][item.area].cost += costVal;
                    if (matrix[dri][item.area].cost > maxDriCost) {
                      maxDriCost = matrix[dri][item.area].cost;
                    }
                  }
                });

                return (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '4px', fontSize: '0.75rem' }}>
                      <thead>
                        <tr>
                          <th style={{ textAlign: 'left', color: 'var(--text-muted)', padding: '4px 8px' }}>DRI</th>
                          {PREDEFINED_AREAS.map(a => (
                            <th key={a} style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '4px', width: '70px' }}>
                              {a.split(' ')[0]}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {dris.map(dri => (
                          <tr key={dri}>
                            <td style={{ fontWeight: 600, color: '#0284c7', padding: '4px 8px', whiteSpace: 'nowrap' }}>{dri}</td>
                            {PREDEFINED_AREAS.map(area => {
                              const cell = matrix[dri][area] || { count: 0, cost: 0 };
                              const intensity = cell.cost > 0 ? Math.min(cell.cost / maxDriCost, 1) : 0;
                              
                              let cellBg = 'var(--code-bg)';
                              let cellBorder = '1px solid var(--border-light)';
                              let cellColor = 'var(--text-muted)';

                              if (cell.count > 0) {
                                cellBg = `rgba(239, 68, 68, ${0.2 + intensity * 0.6})`;
                                cellBorder = '1px solid rgba(239, 68, 68, 0.5)';
                                cellColor = '#ef4444';
                              }

                              return (
                                <td 
                                  key={area}
                                  style={{ 
                                    background: cellBg, 
                                    border: cellBorder, 
                                    borderRadius: '6px', 
                                    textAlign: 'center', 
                                    padding: '6px 4px', 
                                    color: cellColor,
                                    fontWeight: cell.count > 0 ? 700 : 400
                                  }}
                                  title={`${dri} - ${area}: ${cell.count} issue(s), R${cell.cost.toLocaleString()}`}
                                >
                                  {cell.count > 0 ? (
                                    <div>
                                      <div>{cell.count}</div>
                                      <div style={{ fontSize: '0.65rem', opacity: 0.85 }}>
                                        {cell.cost >= 1000 ? `R${(cell.cost/1000).toFixed(0)}k` : `R${cell.cost}`}
                                      </div>
                                    </div>
                                  ) : '—'}
                                </td>
                              );
                            })}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                );
              })()}
            </div>
          </div>

          {/* Domain Breakdown Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginTop: '0.5rem' }}>
            {categoryStats.map(c => (
              <div key={c.area} style={{ background: 'var(--bg-card)', padding: '1.25rem', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
                <h4 style={{ margin: '0 0 0.5rem 0', color: '#0284c7', fontSize: '0.95rem' }}>{c.area}</h4>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Issues Count: <strong>{c.count}</strong></div>
                <div style={{ fontSize: '0.85rem', color: '#ef4444', marginTop: '4px' }}>Cost Impact: <strong>R{c.cost_impact.toLocaleString()}</strong></div>
                <div style={{ fontSize: '0.85rem', color: '#d97706', marginTop: '4px' }}>Schedule Delay: <strong>{c.days_delayed} Days</strong></div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '4px' }}>Avg Exposure Score: <strong>{c.avg_exposure} / 9</strong></div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Drawer Form Modal with Phase 1-4 Inputs */}
      {drawerOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', zIndex: 1000, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ width: '460px', background: 'var(--modal-bg)', borderLeft: '1px solid var(--border-light)', padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ color: 'var(--text-main)', margin: 0 }}>{editingId ? 'Edit Retrospective Record' : 'Add Retrospective Record'}</h3>
              <button onClick={() => setDrawerOpen(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Area / Category *</label>
                <select value={formData.area} onChange={(e) => setFormData({ ...formData, area: e.target.value })} style={{ width: '100%', padding: '0.5rem', background: 'var(--select-bg)', color: 'var(--input-text)', border: '1px solid var(--input-border)', borderRadius: '6px' }}>
                  {PREDEFINED_AREAS.map(a => <option key={a} value={a}>{a}</option>)}
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Issue / Concern Description *</label>
                <textarea value={formData.concern} onChange={(e) => setFormData({ ...formData, concern: e.target.value })} required placeholder="Describe the failure mode or concern..." style={{ width: '100%', padding: '0.5rem', background: 'var(--input-bg)', color: 'var(--input-text)', border: '1px solid var(--input-border)', borderRadius: '6px', minHeight: '70px' }} />
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <label style={{ fontSize: '0.8rem', color: '#d97706', fontWeight: 600 }}>Phase 1: 5 Whys Root Cause Chain *</label>
                  <button
                    type="button"
                    onClick={() => {
                      const suggestion = generate5WhysSuggestion(formData.area, formData.concern);
                      setFormData(prev => ({ ...prev, root_causes: suggestion }));
                    }}
                    style={{
                      background: 'rgba(234, 179, 8, 0.15)',
                      border: '1px solid rgba(234, 179, 8, 0.4)',
                      color: '#d97706',
                      fontSize: '0.75rem',
                      padding: '3px 8px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontWeight: 600
                    }}
                    title="Auto-generate 5 Whys Root Cause analysis chain based on concern & category"
                  >
                    <Sparkles size={13} /> Suggest 5 Whys Analysis
                  </button>
                </div>
                <textarea 
                  value={formData.root_causes} 
                  onChange={(e) => setFormData({ ...formData, root_causes: e.target.value })} 
                  placeholder="Symptom -> Direct Cause -> Process Flaw -> Systemic Root Cause" 
                  style={{ width: '100%', padding: '0.5rem', background: 'var(--input-bg)', color: 'var(--input-text)', border: '1px solid var(--input-border)', borderRadius: '6px', minHeight: '75px' }} 
                />
                {/* 5 Whys Quick Templates */}
                <div style={{ display: 'flex', gap: '6px', marginTop: '6px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', alignSelf: 'center' }}>Quick Templates:</span>
                  {[
                    { label: 'Access / Auth', text: 'User credentials locked -> Access request unrouted -> Permissions matrix missing -> Downstream team isolated in data silo' },
                    { label: 'Schedule Delay', text: 'Milestone delayed -> Dependency inputs delivered late -> Coordination session omitted -> PM schedule unaligned' },
                    { label: 'Technical Spec', text: 'Technical non-compliance -> Design detail unreviewed -> Late model handover -> Constructability review gate missing' },
                    { label: 'Factory / Logistics', text: 'Quality defect during transport -> Manual handling methods -> Transport procedure undefined -> Liability boundary uncoordinated' }
                  ].map(tpl => (
                    <button
                      key={tpl.label}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, root_causes: tpl.text }))}
                      style={{
                        background: 'var(--badge-bg)',
                        border: '1px solid var(--border-light)',
                        color: 'var(--text-main)',
                        fontSize: '0.68rem',
                        padding: '2px 6px',
                        borderRadius: '4px',
                        cursor: 'pointer'
                      }}
                    >
                      + {tpl.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Phase 2: Calibrated Risk Matrix */}
              <div style={{ background: 'var(--bg-card)', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 700, color: '#0284c7' }}>Phase 2: Calibrated Diagnostic Risk Matrix</span>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Severity (1-3)</label>
                    <select value={formData.how_bad} onChange={(e) => setFormData({ ...formData, how_bad: parseInt(e.target.value) })} style={{ width: '100%', padding: '0.5rem', background: 'var(--select-bg)', color: 'var(--input-text)', border: '1px solid var(--input-border)', borderRadius: '6px', fontSize: '0.8rem' }}>
                      <option value="1">1 - Low (Admin friction)</option>
                      <option value="2">2 - Medium (Work stopped &gt;4h)</option>
                      <option value="3">3 - High (Physical damage / Code failure)</option>
                    </select>
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Impact (1-3)</label>
                    <select value={formData.impact} onChange={(e) => setFormData({ ...formData, impact: parseInt(e.target.value) })} style={{ width: '100%', padding: '0.5rem', background: 'var(--select-bg)', color: 'var(--input-text)', border: '1px solid var(--input-border)', borderRadius: '6px', fontSize: '0.8rem' }}>
                      <option value="1">1 - Low (No MVP date or budget impact)</option>
                      <option value="2">2 - Medium (Float consumed / &lt;$1k cost)</option>
                      <option value="3">3 - High (MVP date pushed / Major overrun)</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Quantifiable Score Justification</label>
                  <input type="text" value={formData.score_justification} onChange={(e) => setFormData({ ...formData, score_justification: e.target.value })} placeholder="Justify why this score was assigned..." style={{ width: '100%', padding: '0.5rem', background: 'var(--input-bg)', color: 'var(--input-text)', border: '1px solid var(--input-border)', borderRadius: '6px', fontSize: '0.8rem' }} />
                </div>
              </div>

              {/* Financial & Schedule Variance */}
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: '#ef4444', marginBottom: '4px', fontWeight: 600 }}>Est. Cost Impact (R/$)</label>
                  <input type="number" value={formData.estimated_cost_impact} onChange={(e) => setFormData({ ...formData, estimated_cost_impact: parseFloat(e.target.value) || 0 })} style={{ width: '100%', padding: '0.5rem', background: 'var(--input-bg)', color: 'var(--input-text)', border: '1px solid var(--input-border)', borderRadius: '6px' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontSize: '0.8rem', color: '#d97706', marginBottom: '4px', fontWeight: 600 }}>Est. Days Delayed</label>
                  <input type="number" value={formData.estimated_days_delayed} onChange={(e) => setFormData({ ...formData, estimated_days_delayed: parseInt(e.target.value) || 0 })} style={{ width: '100%', padding: '0.5rem', background: 'var(--input-bg)', color: 'var(--input-text)', border: '1px solid var(--input-border)', borderRadius: '6px' }} />
                </div>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Proposed Prevention Measures</label>
                <textarea value={formData.proposed_measures} onChange={(e) => setFormData({ ...formData, proposed_measures: e.target.value })} style={{ width: '100%', padding: '0.5rem', background: 'var(--input-bg)', color: 'var(--input-text)', border: '1px solid var(--input-border)', borderRadius: '6px', minHeight: '50px' }} />
              </div>

              {/* Phase 3: Single DRI Selection */}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: '#0284c7', marginBottom: '4px', fontWeight: 600 }}>Phase 3: Single Directly Responsible Individual (DRI) *</label>
                {!isCustomPerson ? (
                  <select 
                    value={PEOPLE_OPTIONS.includes(formData.accountable_person) ? formData.accountable_person : (formData.accountable_person ? '__custom_val__' : '')} 
                    onChange={(e) => {
                      if (e.target.value === '__custom__') {
                        setIsCustomPerson(true);
                      } else {
                        setFormData({ ...formData, accountable_person: e.target.value });
                      }
                    }} 
                    required
                    style={{ width: '100%', padding: '0.5rem', background: 'var(--select-bg)', color: 'var(--input-text)', border: '1px solid var(--input-border)', borderRadius: '6px' }}
                  >
                    <option value="">-- Select Single Person DRI --</option>
                    {PEOPLE_OPTIONS.map(person => (
                      <option key={person} value={person}>{person}</option>
                    ))}
                    {formData.accountable_person && !PEOPLE_OPTIONS.includes(formData.accountable_person) && (
                      <option value="__custom_val__">{formData.accountable_person} (Current)</option>
                    )}
                    <option value="__custom__">+ Enter Custom Individual Name...</option>
                  </select>
                ) : (
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input 
                      type="text" 
                      value={formData.accountable_person} 
                      onChange={(e) => setFormData({ ...formData, accountable_person: e.target.value })} 
                      placeholder="Enter single accountable individual..."
                      required
                      style={{ flex: 1, padding: '0.5rem', background: 'var(--input-bg)', color: 'var(--input-text)', border: '1px solid var(--input-border)', borderRadius: '6px' }} 
                    />
                    <button 
                      type="button" 
                      onClick={() => setIsCustomPerson(false)}
                      style={{ padding: '0.5rem 0.75rem', background: 'var(--badge-bg)', color: 'var(--text-muted)', border: '1px solid var(--border-light)', borderRadius: '6px', cursor: 'pointer', fontSize: '0.8rem' }}
                    >
                      List
                    </button>
                  </div>
                )}
              </div>

              {/* Phase 4: Lifecycle & SLA Status */}
              <div>
                <label style={{ display: 'block', fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '4px' }}>Phase 4: Lifecycle Status &amp; SLA Rules</label>
                <select value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value })} style={{ width: '100%', padding: '0.5rem', background: 'var(--select-bg)', color: 'var(--input-text)', border: '1px solid var(--input-border)', borderRadius: '6px' }}>
                  <option value="Pending">Pending (SLA: Must Ack within 48 Hours)</option>
                  <option value="In Progress">In Progress (SLA: Complete within 7 Days)</option>
                  <option value="Resolved">Resolved (Requires linked closure note)</option>
                </select>
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button type="button" onClick={() => setDrawerOpen(false)} style={{ flex: 1, padding: '0.5rem', background: 'transparent', color: 'var(--text-muted)', border: '1px solid var(--border-light)', borderRadius: '6px', cursor: 'pointer' }}>Cancel</button>
                <button type="submit" style={{ flex: 1, padding: '0.5rem', background: '#eab308', color: '#0f172a', fontWeight: 600, border: 'none', borderRadius: '6px', cursor: 'pointer' }}>{editingId ? 'Save Retrospective' : 'Create Retrospective'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
