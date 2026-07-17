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
The detailed register of parsed issues, severity diagnostics, and actionable prevention measures is maintained in a dedicated file:
* **[Summary of Major Concerns](major_concerns.md)**: Dynamic register of categories, root causes, prevention status, and DRI accountability.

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
