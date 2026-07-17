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

## 3. Postmortem Data Schema & Registration Criteria

All postmortem and retrospective items are tracked systematically within `project_pm.db` under the `post_mortem` table:

```sql
CREATE TABLE post_mortem (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    how_bad INTEGER DEFAULT 2,          -- Severity Score (1-3: 1=Low, 2=Medium, 3=High)
    impact INTEGER DEFAULT 2,           -- Impact Score (1-3: 1=Low, 2=Medium, 3=High)
    overall INTEGER DEFAULT 4,          -- Calculated Risk Exposure (how_bad * impact, range 1-9)
    area TEXT NOT NULL,                 -- Category (strict predefined set)
    concern TEXT NOT NULL,              -- Description of the failure mode
    raised_by TEXT DEFAULT 'Team',      -- Source of issue
    root_causes TEXT,                   -- Why it happened
    proposed_measures TEXT,             -- How to prevent recurrence
    action_items TEXT,                  -- Remedial tasks
    accountable_person TEXT,            -- Directly Responsible Individual (DRI) (multiple allowed)
    status TEXT DEFAULT 'Pending',      -- Status (Pending, In Progress, Resolved)
    meeting_id INTEGER,                 -- Reference meeting ID
    FOREIGN KEY(meeting_id) REFERENCES meetings(id)
);
```

### Registration Guidelines & Criteria

To ensure data consistency and accuracy across the environment, please adhere to the following definitions when registering postmortem entries:

#### 1. Severity Score (`how_bad`)
*   **1 (Low):** Minor operational friction or documentation gaps that cause inconvenience but do not halt progress or require physical rework (e.g., software permission issues, minor supplier data coordination).
*   **2 (Medium):** Process or coordination blockers, tool/modeling constraints, or workflow ambiguity that slows down progress (e.g., CPP modeling tool limitations, unclear expense workflows).
*   **3 (High):** Major structural design flaws, physical code compliance failures, material limitations, or critical engineering risks (e.g., concrete columns causing thermal bridging, wall cracking risks under wind loads).

#### 2. Impact Score (`impact`)
*   **1 (Low):** Fixable within standard day-to-day operations; zero impact on the budget or project schedule.
*   **2 (Medium):** Causes moderate delay (less than 1 week), requires dedicated team coordination meetings, or leads to minor rework.
*   **3 (High):** Directly threatens the MVP completion date, impacts project costs significantly, or creates severe operational liability (e.g., factory-to-site responsibility handovers, concrete curing delays).

#### 3. Overall Risk Exposure (`overall`)
Calculated dynamically as a straight multiplication: `how_bad * impact` (range: 1 to 9).
*   🟢 **Low Risk (1–2):** Acceptable operational risk.
*   🟡 **Medium Risk (3–4):** Requires active mitigation and clear DRI accountability.
*   🔴 **High Risk (6–9):** Critical blocker requiring immediate escalation and active monitoring.

#### 4. Area / Category (`area`)
Must align strictly with the predefined set:
*   `Architecture & Concept`
*   `Costing & Budget`
*   `Engineering & Structure`
*   `Production`
*   `Timeline & Scheduling`
*   `Other / General`

#### 5. Accountable Person (DRI)
*   Multiple individuals can be designated as accountable (e.g., `Adrian Kelly & Joshua Nel`).

#### 6. Status Criteria
*   **Pending:** Issue identified, but long-term prevention measures are not yet verified.
*   **In Progress:** Active work is underway to resolve the concern or implement the prevention workflow.
*   **Resolved:** Closed only when long-term proposed prevention measures are fully integrated and verified in active projects.

---

## 4. Operational Ecosystem Links

This repository acts in conjunction with surrounding workspaces:
<!-- START_REF_LINK -->
* **[prj045 v2.0](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v2.0)**: The active development environment running the React + Vite frontend application dashboard.
<!-- END_REF_LINK -->

---
*Created on 2026-07-17 by Antigravity PM Agent.*
