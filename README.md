# prj045 Postmortem & Learnings Retrospective
> **Wimberley Model Home Project**  
> A dedicated workspace to analyze project bottlenecks, root causes, prevention measures, and key takeaways from the Prototype 1 lifecycle.

---

## 1. Project Background
The **prj045 (Prototype and Model Home)** project serves as Citra’s pioneering prototype and the base for mass production system implementation in the US market. The project transitioned from concept (Stage 3) to detailed design and manufacturing, exposing several operational friction points. 

This repository (**prj045 Postmortem**) aggregates all retrospectively parsed issues, severity diagnostics, and process improvements to ensure subsequent iterations (specifically **prj045 v2.0**) run with maximum efficiency and minimal rework.

---

## 2. Key Postmortem Insights & Concerns

Based on analysis of meeting records from ** project coordination sessions** (spanning `2025-12-11` to `2026-04-08`), the following core issues were identified across functional areas:

### Summary of Major Concerns

| Area / Category | Issue / Concern | Root Cause / Context | Prev. Measure / Status | Accountable |
| :--- | :--- | :--- | :--- | :--- |
| **Architecture & Concept** | Drawings misalignment with production specs | Design teams and production factory had mismatched detail levels for electrical/indicative layout. | Issue electrical layout in drawings | Adrian Kelly & Joshua Nel |
| **Costing & Budget** | Autodesk Construction Cloud (ACC) lockout | The QS and factory teams lacked permissions, causing manual workarounds. | **Resolved** | Stefan / Admin |
| **Costing & Budget** | Unclear expense approval workflow | Lack of clear project authorization gates for expense lines against the R1.747m budget. | Finalize expense approval SOP (Pending) | Camilo Mogni & Yanga Mqhatu |
| **Engineering** | Code-level authentication blockages | Camilo was locked out of key Google group links due to authentication code errors. | Fix Google group routing (Pending) | Busisiwe Mgwenya |
| **Engineering & Structure** | Concrete column thermal bridging | Concrete columns matching the full wall thickness created thermal bridges. | Exclude HVAC EPS openings from Proto-1 | Adrian Kelly & Joshua Nel |
| **Engineering & Structure** | Delay in architectural final design overlay | Architectural docs delayed due to late overlay of the structural design models. | Set rigid structural handover gates | Stacey Farrant |
| **Engineering & Structure** | Modeling tool constraints (CPP) | CPP modeling tool only supported frames and did not follow roof slopes. | Document challenges and review | Lindani & Adrian |
| **Production** | Handover liability "Gray Area" | Unclear boundary of responsibility between factory production and site installation teams. | Draft formal QA/QC liability SOP | All Team Members |
| **Production** | Production Knowledge Silos | Factory team was unaware of existing CPP3 workflows, attempting redundant setups. | Centralize Confluence wiki / manuals | Adrien Gesulfo |
| **Timeline** | Draft Program Misalignment | Initial schedule put manufacturing/construction before production drawings were approved. | **Resolved** (Re-sequenced timeline) | PM / Scheduler |

---

## 3. Postmortem Data Schema

All postmortem and retrospective items are tracked systematically within `project_pm.db` under the `post_mortem` table:

```sql
CREATE TABLE post_mortem (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    how_bad INTEGER DEFAULT 2,          -- Severity Score (1-5)
    impact INTEGER DEFAULT 2,           -- Impact Score (1-5)
    overall INTEGER DEFAULT 4,          -- Calculated Risk Exposure
    area TEXT NOT NULL,                 -- Category (e.g., Engineering, Production)
    concern TEXT NOT NULL,              -- Description of the failure mode
    raised_by TEXT DEFAULT 'Team',      -- Source of issue
    root_causes TEXT,                   -- Why it happened
    proposed_measures TEXT,             -- How to prevent recurrence
    action_items TEXT,                  -- Remedial tasks
    accountable_person TEXT,            -- Directly Responsible Individual (DRI)
    status TEXT DEFAULT 'Pending',      -- Status (Pending, In Progress, Resolved)
    meeting_id INTEGER,                 -- Reference meeting ID
    FOREIGN KEY(meeting_id) REFERENCES meetings(id)
);
```

---

## 4. Operational Ecosystem Links

This repository acts in conjunction with surrounding workspaces:
* **[prj045 v2.0](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0)**: The active development environment running the React + Vite frontend application dashboard.

---
*Created on 2026-07-17 by Antigravity PM Agent.*
