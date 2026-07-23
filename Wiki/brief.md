# Project brief & Sources: Project Management MVP (Project Intelligence App)

This document maps out the essential sources, templates, schemas, and brand assets required to create and refine the **Project Management MVP (Project Intelligence App)** for **prj045 (Wimberley Model Home)**.

---

## 1. Requirements & Spec Sources

### Functional Specifications
- **[PROJECT_BRIEF.md](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/ProjectInteligence/PROJECT_BRIEF.md)**: Defines the core objectives, ingestion flow (Raw Transcripts $\rightarrow$ Extracted Meetings $\rightarrow$ CSV Registers $\rightarrow$ Analytics), and the meeting-to-meeting baseline check logic.
- **[PROJECT_BRIEF_V2.md](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/ProjectInteligence-v2/PROJECT_BRIEF_V2.md)**: Details the structure for processed meeting summaries in markdown/text formats, tracking decisions, actions, risks, issues, dependencies, and change requests.

### Brand Guidelines
- **[BRAND_GUIDELINES.md](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/ProjectInteligence-v2/BRAND_GUIDELINES.md)**: Outlines Citra's UI styling color palette, typography, and logo regulations.
  - **Core Palette**:
    - **Graphite (`#140F0A`)**: Dark background/dark cards.
    - **Plaster (`#FFFFFF`)**: Pure contrast white.
    - **Lemon (`#FFF082`)**: Warm yellow highlight for focus.
    - **Concrete (`#EEECE6`)**: Warm light gray for borders/light cards.
  - **Value Accents**: Secondary indicators for status, categories, and tags (e.g., `#82CBFA` for Transparency, `#782DA5` for Belonging, `#009150` for Respect).

---

## 2. Ingestion Data Sources (Meeting Summaries)

The application ingests raw data from the following **11 chronologically sequenced meeting summaries** located in the `Raw/` folder. They document design freezes, resource allocations, action item tracking, and project risks.

| File Name / Source Link | Meeting Title | Date & Time | Lead/PM | Key Focus Areas |
| :--- | :--- | :--- | :--- | :--- |
| **[Meeting minutes 1](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0/Raw/prj045%20Prototype%201_PM_Meeting%20minutes%201.md)** | Wimberley Project Kick-off | Dec 11, 2025 | Camilo Mogni | Establishing development priorities (US vs SA), structure, prototyping strategies (Prototypes 1 & 2), and kick-off Gantt review. |
| **[Meeting minutes 2](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0/Raw/prj045%20Prototype%201_PM_Meeting%20minutes%202.md)** | US_pro045_Wimberley Summary | Jan 22, 2026, 12:56 SAST | Camilo Mogni | Transitioning from concept to detailed design (Stage 3), preliminary costing review (R1.4M target), and prototype timelines. |
| **[Meeting minutes 3](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0/Raw/prj045%20Prototype%201_PM_Meeting%20minutes%203.md)** | prj045_Wimberley Summary | Feb 4, 2026, 13:01 SAST | Camilo Mogni | Structural concept refinements, QS process updates, and engineering timeline checks. |
| **[Meeting minutes 4](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0/Raw/prj045%20Prototype%201_PM_Meeting%20minutes%204.md)** | US_pro045_Wimberley Status | Feb 25, 2026, 13:58 SAST | Camilo Mogni | Reviewing detailed architecture, structural layouts, and material quantities. |
| **[Meeting minutes 5](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0/Raw/prj045%20Prototype%201_PM_Meeting%20minutes%205.md)** | PM Coordination Meeting | Mar 17, 2026, 09:59 SAST | Camilo Mogni | Coordination of cross-functional tasks, timeline alignments, and resource updates. |
| **[Meeting minutes 6](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0/Raw/prj045%20Prototype%201_PM_Meeting%20minutes%206.md)** | Prototype 1 USA - Structural Design | Mar 24, 2026, 08:59 SAST | Camilo Mogni | Splitting structural design tasks (foundations/walls vs roof), scheduling MEP coordination, and reviewing CPP modeling challenges. |
| **[Meeting minutes 7](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0/Raw/prj045%20Prototype%201_PM_Meeting%20minutes%207.md)** | Production & Construction Planning | Mar 24, 2026, 12:00 SAST | Camilo Mogni | Procurement alignment, establishing a US-sourced material database, and reviewing team resource constraints. |
| **[Meeting minutes 8](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0/Raw/prj045%20Prototype%201_PM_Meeting%20minutes%208.md)** | CVT Tool Workshop Outcome | Mar 31, 2026, 11:28 SAST | Camilo Mogni | Revit family parameters, nested cutting paths logic (Rhino DXF), and introducing a QA/QC automated checking tool. |
| **[Meeting minutes 9](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0/Raw/prj045%20Prototype%201_PM_Meeting%20minutes%209.md)** | Production & Manufacturing Alignment | Apr 1, 2026, 13:29 SAST | Camilo Mogni | Clarifying the CPP tool boundary (exclusive to production), scheduling structural sign-off gates, and updating panel erection milestones. |
| **[Meeting minutes 10](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0/Raw/prj045%20Prototype%201_PM_Meeting%20minutes%2010.md)** | PM Coordination & Update Meeting | Apr 7, 2026, 09:59 SAST | Camilo Mogni | Defining the **April 15th Design Freeze** target, scheduling panel production/installation, and drafting expense approval SOPs. |
| **[Meeting minutes 11](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0/Raw/prj045%20Prototype%201_PM_Meeting%20minutes%2011.md)** | CPP3 (US Prototype) Revit Offtake | Apr 8, 2026, 13:29 SAST | Camilo Mogni | Aligning BIM quantity extraction with structural plans and designating the Quantity Surveyor (Stefan) to apply pricing rates. |

---

## 3. Database Schema & Data Models

### Canonical Entities (`project_pm.db`)
The schema (detailed in **[SCHEMA.md](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045/SCHEMA.md)**) maps unstructured meeting information to these normalized tables:
- **`meetings`**: Chronological records of all sessions (ID, title, date, PM, attendees list).
- **`people`**: Normalized directory of stakeholders, roles, and contacts (e.g. Camilo Mogni, Nicole Vivier, Yanga Mqhatu).
- **`name_aliases`**: Mapping table linking varied names/shorthands (e.g. "yanga", "yanga mahatu") to their canonical person records.
- **`tasks`**: Persistent ledger of action items, tracking descriptions, assignees, deadlines, and current completion status (`Pending`, `In Progress`, `Done`, `Cancelled`).
- **`task_history`**: Audit trail tracing state transitions and updates for action items from meeting to meeting.
- **`decisions`**: Official catalog of project choices sorted into categories:
  - *Architecture & Concept*
  - *Engineering & Structure*
  - *Costing & Budget*
  - *Timeline & Scheduling*
  - *Production*
- **`post_mortem`**: Tracks issues, severity, overall impact, root causes, proposed solutions, and accountable owners.
- **`risks`**: Tracks potential hazards, probability, impact, calculated exposure, mitigations, owners, and statuses.
- **`auto_diagnostics`**: Automated severity classification for each meeting session based on language keywords.

---

## 4. Existing Codebase & Logic References

The creation of the MVP app will adapt and integrate these core scripts and UI layouts:

- **[sync_pm.py](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045/sync_pm.py)**: Python compilation pipeline executing:
  - RegEx extraction patterns for parsing decisions, tasks, assignees, and deadlines.
  - SQLite entity syncing and state transition recording.
  - Automatic wiki page generation for dashboards.
- **[app.py](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/ProjectInteligence/app.py)**: A Python Streamlit backend dashboard connecting database registers, rendering metrics, and displaying parsed summary tables.
- **[app.js & index.html](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/ProjectInteligence-v2/)**: A frontend interface showcasing:
  - Interactive tabs (Dashboard, Risks, Actions, Decisions, Upload).
  - Premium dark-themed UI matching Citra's brand colors.
  - File upload simulation and visual feedback graphs.
