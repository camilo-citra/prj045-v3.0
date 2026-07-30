# Risk Register Update & Deduplication Protocol

**Protocol Version**: 1.0  
**Effective Date**: 2026-07-30  
**Governance Scope**: Project Intel Orchestrator, Localhost Administration, Postmortem Retrospectives, Action Items Ledger  

---

## Executive Overview

This protocol establishes standard operating procedures for managing, editing, deduplicating, and cross-syncing Risk Register data across all sections of the Project Intel system (including Localhost operations, Postmortem Retrospective reports, and Action Items ledgers).

---

## 1. Localhost Risk Edit & Cross-Section Linking Protocol

### 1.1 Live Data Synchronization Rules
Whenever a Risk Register entry (`RSK-XXX`) is edited or updated from the Localhost management interface:
1. **Immediate State Mutation**: Updates to **Threat Description**, **Probability (1-5)**, **Impact (1-5)**, **Owner/DRI**, **Mitigation Plan**, or **Status (Open/Closed)** mutate the active Risk Register state and recalculate `Score = P × I`.
2. **Automatic Metric Recalculation**:
   - Recomputes High (12–25), Medium (6–11), and Low (1–5) Exposure totals.
   - Dynamically updates the 5×5 Risk Matrix Heatmap and Executive Dashboard KPI cards.
3. **Cross-Section Sync to Postmortems & Action Items**:
   - **Postmortem Retrospectives (`Wiki/post_mortem.md`)**: Risk mitigation updates automatically sync to linked Postmortem root causes and proposed prevention measures. If a Risk status is set to `Closed`, associated Postmortem items mark their prevention measures as verified.
   - **Action Items Ledger (`Wiki/actions.md`)**: Changing a Risk Owner/DRI or closing a Risk updates linked Action Item assignees and closes corresponding mitigation tasks.
   - **Hyperlink Preservation**: Each Risk entry preserves clickable origin references `[MTG-XXX]` to trace exact meeting minutes source lineage.

---

## 2. Risk Deduplication & Semantic Consolidation Protocol

### 2.1 Ingestion & Direct Creation Pre-Check
To prevent duplicate risk entries when recording new risks (either via raw meeting summary parser ingestion or direct user entry on Localhost):
1. **Semantic Similarity Analysis**: Before adding a new risk, the system executes a token Jaccard and keyword overlap similarity algorithm (`calculateSemanticSimilarity`).
2. **Matching Threshold**:
   - **Score < 0.40**: Classified as a unique new risk; assigned a new ID (`RSK-XXX`).
   - **Score ≥ 0.40**: Identified as a potential duplicate.
3. **Automated Deduplication Action**:
   - **Direct UI Entry**: Alerts the user with the existing matching Risk ID (`RSK-XXX`) and offers single-click consolidation.
   - **Meeting Summary Ingestion**: Automatically merges meeting notes into the existing risk entry, updating the mitigation history and adding the meeting ID to `originMeetings`.

### 2.2 Periodic & On-Demand Register Consolidation
Users can trigger the **"Consolidate Similar Risks"** workflow from the Risk Register toolbar:
1. **Semantic Scan**: Scans all active risk entries for identical wording, intent, or structural meaning.
2. **Consolidation Strategy**:
   - **Probability & Impact**: Retains the highest `P` and `I` ratings to maintain maximum risk visibility.
   - **Mitigation Strategy**: Concatenates distinct mitigation actions into a unified response plan.
   - **Audit Trail**: Logs merged risk IDs and similarity confidence metrics (e.g. *RSK-009 merged into RSK-002 [Score 84.5%]*).

---

## 3. Team Normalization & Quality Control Protocol

### 3.1 Compound Name Disaggregation Rules
To enforce high data quality when reading meeting summaries and listing project team members:
1. **Mandatory Separation of Joint Assignees**:
   - Compound strings representing multiple individuals (e.g. `Lana De Jongh & Daniel Mnthambala`, `Joshua Nel & Adrian Kelly`, `Yanga Mqhatu / Adrien Gesulfo`) **MUST NOT** be recorded as single compound entries in the team directory or action registers.
   - When reading summary meeting minutes, the parser **MUST** automatically disaggregate joint strings using delimiters (`&`, `and`, `,`, `/`, `+`) into individual unique person names.
2. **Individual Workload Attribution**:
   - Tasks, action items, and risks assigned to a joint string are split and attributed to each individual person named (e.g. an item assigned to `Lana De Jongh & Daniel Mnthambala` is split to attribute 1 completed/active task to `Lana De Jongh` and 1 to `Daniel Mnthambala`).
3. **Directory Uniqueness**:
   - The compiled team member directory ([`Wiki/people.md`](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v3.0/Wiki/people.md)) MUST list ONLY unique individual person names, eliminating duplicate compound entries.

---

## 4. Implementation Checklists & Verification

- [x] **Localhost Live Edit Modal**: Integrated into [`src/App.jsx`](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v3.0/src/App.jsx#L1975).
- [x] **Semantic Similarity Engine**: Implemented in [`src/riskProtocol.js`](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v3.0/src/riskProtocol.js#L1).
- [x] **Risk-to-Postmortem Linkage**: Integrated into [`src/PostmortemView.jsx`](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v3.0/src/PostmortemView.jsx#L1).
- [x] **Deduplication Toolbar Trigger**: Available in the Consolidated Registers Ledger Risk tab.
- [x] **Team Normalization Engine**: Implemented in [`src/parser.js`](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v3.0/src/parser.js) (`normalizeAndSplitAssignees`) and [`Wiki/people.md`](file:///Users/camilomogni/Library/CloudStorage/GoogleDrive-camilo.mogni@citra.build/My%20Drive/MyAntigravity/prj045%20v3.0/Wiki/people.md).

---
*Maintained by the System Administrator / LocalOps Bot.*
