# Project Directory & Member Assignments

This directory contains the canonical list of team members, their roles, and their direct task statistics based on the compiled meeting minutes.

---

## 🛡️ Quality Control & Team Normalization Protocol

### Protocol Mandate
To ensure data integrity across meeting summary ingestion, action item tracking, and team directory logging:

1. **Mandatory Name Separation Rule**:
   - Multi-person joint strings (e.g. `Lana De Jongh & Daniel Mnthambala`, `Adrian Kelly & Joshua Nel`, `Yanga Mqhatu / Adrien Gesulfo`) **MUST NOT** be recorded as single compound entities in the project directory or database registers.
   - When ingesting meeting summaries or action item assignees, compound strings **MUST** be automatically split using delimiters (`&`, `and`, `,`, `/`, `+`) into separate unique team member entries.

2. **Attribute & Workload Distribution**:
   - Action items, risks, and concerns assigned to a joint string are split and credited individually to each unique team member named.
   - Generic organizational placeholders (e.g. `Engineering`, `Architects`, `Group`) are mapped to `All Team Members` or specific department leads.

3. **Unique Name Enforcement**:
   - The team directory MUST contain ONLY individual, unique names. No joint or compound name combinations are permitted in the directory.

---

## Project Members (Normalized Unique List)

| Member Name | Role | Email | Active Tasks | Completed Tasks |
| :--- | :--- | :--- | :---: | :---: |
| **Adrian Kelly** | Architect | `adrian.kelly@citra.build` | 0 | 8 |
| **Adrien Gesulfo** | BIM Support / Swiss Engineering Lead | `adrien.gesulfo@citra.build` | 1 | 4 |
| **All Team Members** | Project Stakeholders | `all@citra.build` | 0 | 11 |
| **Busisiwe Mgwenya** | BIM Manager | `busisiwe.mgwenya@citra.build` | 0 | 2 |
| **Camilo Mogni** | Project Manager / Lead | `camilo.mogni@citra.build` | 6 | 12 |
| **Cheryl Hillman** | Operations / Technology | `cheryl.hillman@citra.build` | 0 | 0 |
| **Daniel Mnthambala** | Engineer | `daniel.mnthambala@citra.build` | 0 | 7 |
| **Dwayne Jacobs** | Construction / Contractor | `dwayne.jacobs@citra.build` | 0 | 5 |
| **Etumeleng Maloma** | Engineering Team | `etumeleng.maloma@citra.build` | 0 | 2 |
| **Jacques Kruger** | Construction / Engineering | `jacques.kruger@citra.build` | 0 | 1 |
| **Joel Baur** | Stakeholder / Director | `joel.baur@citra.build` | 0 | 0 |
| **Joshua Nel** | Architect | `joshua.nel@citra.build` | 0 | 9 |
| **Junior** | External Coordinator | `junior@citra.build` | 0 | 0 |
| **Keegan Murray** | Team Member | `keegan.murray@citra.build` | 0 | 0 |
| **Kirsten Wall** | Production Department | `kirsten.wall@citra.build` | 1 | 4 |
| **Kofi** | Production Team | `kofi.donkor@citra.build` | 0 | 1 |
| **Lana De Jongh** | Team Member / Operations | `lana.dejongh@citra.build` | 0 | 4 |
| **Lindani** | Team Member | `lindani@citra.build` | 0 | 1 |
| **Lisha Klopper** | Team Member | `lisha.klopper@citra.build` | 0 | 0 |
| **Nicole Vivier** | Architect / Engineer | `nicole.vivier@citra.build` | 2 | 4 |
| **Reo** | Contracts Manager | `reo@citra.build` | 0 | 0 |
| **Ryno Van Den Berg** | Production Team | `ryno.vandenberg@citra.build` | 0 | 9 |
| **Stacey Farrant** | Structural Engineer | `stacey.farrant@citra.build` | 0 | 11 |
| **Stefan Pienaar** | Engineering / Design | `stefan.pienaar@citra.build` | 0 | 5 |
| **Yanga Mqhatu** | Production CSA / Operations | `yanga.mqhatu@citra.build` | 1 | 21 |

---
*Note: This page is compiled automatically by the PM Agent Environment. All compound assignee entries are normalized to unique individuals per the Team Normalization Protocol.*
