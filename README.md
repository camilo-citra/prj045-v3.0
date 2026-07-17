# prj045 Postmortem & Learnings Retrospective
> **Wimberley Model Home Project**  
> A dedicated workspace to analyze project bottlenecks, root causes, prevention measures, and key takeaways from the Prototype 1 lifecycle.

---

## 1. Project Background
The **prj045 (Prototype and Model Home)** project serves as Citra’s pioneering prototype and the base for mass production system implementation in the US market. The project transitioned from concept (Stage 3) to detailed design and manufacturing, exposing several operational friction points. 

This repository (**prj045 Postmortem**) aggregates all retrospectively parsed issues, severity diagnostics, and process improvements to ensure subsequent iterations (specifically **prj045 v2.0**) run with maximum efficiency and minimal rework.

---

## 2. Key Postmortem Insights & Concerns

Based on analysis of meeting records from ** project coordination sessions** (spanning <!-- START_DATES -->`2025-12-11` to `2026-04-08`<!-- END_DATES -->), the following core issues were identified across functional areas:

### Summary of Major Concerns

<!-- START_CONCERNS -->
| Area / Category | Issue / Concern | Root Cause / Context | Prev. Measure / Status | Accountable |
| :--- | :--- | :--- | :--- | :--- |
| **Architecture & Concept** | Potential misalignment between the drawings provided by the design teams and the specific details required by the production factory. | - | Export, issue, and publish drawings including indicative electrical points; email Stacey. (Pending) | Joshua Nel & Adrian Kelly |
| **Costing & Budget** | Autodesk Permissions Blocker | The QS and factory teams lack access to the ACC platform, leading to data silos and manual workarounds. | **Resolved** | - |
| **Costing & Budget** | Unclear project approval workflow for expenses, which could delay material procurement and skew cost tracking against the R1.747m estimate. | - | Finalize project approval workflow for expenses (offline discussion). (Pending) | Camilo Mogni & Yanga Mqhatu |
| **Engineering** | Project Access. Camilo is locked out of project links due to authentication code errors. | - | Resolve Project Access: Fix email access code routing to allow Camilo into deleted Google group projects. (Pending) | Busisiwe Mgwenya |
| **Engineering & Structure** | Concrete columns that match the full wall thickness create a thermal bridge from the exterior to the interior. | - | Remove HVAC EPS openings from Prototype 1; test via a separate, smaller side task. | Adrian Kelly & Joshua Nel |
| **Engineering & Structure** | Architectural technical documentation is delayed. While minor details like roof sheeting and fascias are still being workshopped with suppliers, the primary blocker is the need to overlay the finalized structural model to accurately depict the new steel columns. | - | Yanga and Dwayne to hold a dedicated planning session (Thursday) to draft the sequence. | Stacey Farrant |
| **Engineering & Structure** | The delay in roof production drawings requires a structured approach to coordination before panel production begins. | - | Project Team: Hold a coordination meeting on or shortly after April 2nd, once structural documentation is finalized. (Pending) | All Team Members |
| **Engineering & Structure** | Adrian's modeling tool, CPP, only supports frame elements and does not follow the roof slope. | - | Drafting Unit (Lindani): Compile a list of challenges with the CPP tool and review them with Adrian. (Pending) | Lindani |
| **Production** | A critical "gray area" currently exists regarding the handover of responsibility and liability between factory production and on-site assembly. | - | The team must develop a clear, formal procedure for on-site and factory quality control to mitigate liabilities across the teams. | All Team Members |
| **Production** | Knowledge Silos in Production | The factory team is unaware of the existing CPP3 workflow and is attempting to create redundant processes. | Publish Confluence Wiki: Complete and publish the centralized wiki page containing manuals, videos, and workflow guides to align the factory team. (Pending) | Adrien Gesulfo |
| **Production** | Draft Program Misalignment | The current management program is out of sequence, scheduling construction/manufacturing to start before production drawings and coordination are fully finalized, risking severe on-site errors and rushing. | **Resolved** | - |
| **Timeline & Scheduling** | The impending delivery of the structural design (April 2nd) requires immediate cross-referencing to prevent interferences and delays. | - | Early discussions are required with the Engineering team to define the exact timing and format of the information handover. Camilo emphasized that the architects and engineers *must* hold a technical coordination meeting before April 7th. | Dwayne Jacobs & Yanga Mqhatu |
<!-- END_CONCERNS -->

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
<!-- START_REF_LINK -->
* **[prj045 v2.0](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0)**: The active development environment running the React + Vite frontend application dashboard.
<!-- END_REF_LINK -->

---
*Created on 2026-07-17 by Antigravity PM Agent.*
