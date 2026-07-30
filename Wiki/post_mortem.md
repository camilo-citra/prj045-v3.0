# Post Mortem & Learnings Register

This register compiles key project issues, problems, root causes, and learnings identified during meetings. These items are parsed automatically from meeting minutes and synced to their corresponding action items to distribute as persistent project knowledge.

---

## Architecture & Concept

### Potential misalignment between the drawings provided by the design teams and the specific details required by the production factory.

- **Description**: Potential misalignment between the drawings provided by the design teams and the specific details required by the production factory.
- **Assumed Root Causes**: 4m wall height -> unbraced top edge -> wind/foundation flexing -> cracking risk
- **Proposed Measures (Prevention)**: Joshua and Adrian will utilize tomorrow's prototype session to conduct a thorough coordination review with the production and site teams (including Reo and Kirsten Wall).
- **Specific Action Item**: Export, issue, and publish drawings including indicative electrical points; email Stacey.
- **Accountable Person**: Joshua Nel & Adrian Kelly
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

## Costing & Budget

### Testing edit variance

- **Description**: Testing edit variance
- **Assumed Root Causes**: ACC platform access locked -> QS & factory teams isolated -> manual workarounds required -> data silos created
- **Proposed Measures (Prevention)**: Remove HVAC EPS openings from Prototype 1; test via a separate, smaller side task. |
- **Specific Action Item**: **Thermal Bridge Markups:** Adrian Kelly and Joshua Nel to mark up all thermal bridges on the model and share with Engineering.
- **Accountable Person**: Adrien Gesulfo
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 1, Impact = 1 (Overall Score = 1)

### Autodesk Permissions Blocker. The QS and factory teams lack access to the ACC platform, leading to data silos and manual workarounds.

- **Description**: Autodesk Permissions Blocker. The QS and factory teams lack access to the ACC platform, leading to data silos and manual workarounds.
- **Assumed Root Causes**: Roof design pending -> coordination delayed -> panel manufacturing blocked
- **Proposed Measures (Prevention)**: Ensure the BIM design support team creates a master permissions table to grant appropriate access to consultants and downstream users.
- **Specific Action Item**: **Wall Deadline Follow-up:** Check in with the wall modeling team to review progress and ensure deadlines are met.
- **Accountable Person**: Adrien Gesulfo
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

### Unclear project approval workflow for expenses, which could delay material procurement and skew cost tracking against the R1.747m estimate.

- **Description**: Unclear project approval workflow for expenses, which could delay material procurement and skew cost tracking against the R1.747m estimate.
- **Assumed Root Causes**: Engineering handover issued -> connection details omitted -> assembly questions unaddressed
- **Proposed Measures (Prevention)**: Camilo and Yanga will meet outside of this session to finalize the approval workflow. Yanga will engage Finance to set up the dedicated project code.
- **Specific Action Item**: Set up the project code in the finance/approval system.
- **Accountable Person**: Yanga Mqhatu
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

### System Approval Blocker. Materials cannot be procured until the budget holder is identified and the 3-tier approval workflow is set up in Zero/Max.

- **Description**: System Approval Blocker. Materials cannot be procured until the budget holder is identified and the 3-tier approval workflow is set up in Zero/Max.
- **Assumed Root Causes**: 250mm rib spacing -> high thermal transfer -> US ICC code failure -> supplemental insulation required
- **Proposed Measures (Prevention)**: Camilo is actively resolving the budget holder designation to unlock the system.
- **Specific Action Item**: **Procurement Workflow:** Finalize the budget holder and set up the 3-person approval workflow for "Wimberly Prototypes" in Zero/Max.
- **Accountable Person**: Camilo Mogni
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

## Engineering

### Project Access. Camilo is locked out of project links due to authentication code errors.

- **Description**: Project Access. Camilo is locked out of project links due to authentication code errors.
- **Assumed Root Causes**: Drawing notes ambiguous -> Mesh 156 vs glass fiber unclarified -> BOQ pricing uncertainty
- **Proposed Measures (Prevention)**: Stefan will provide past project data (EOT and US Prototype) and detailed rate buildups so the BIM team can fine-tune their extraction templates and benchmark results side-by-side.
- **Specific Action Item**: **Resolve Project Access:** Fix email access code routing to allow Camilo into deleted Google group projects.
- **Accountable Person**: Busisiwe Mgwenya
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

## Engineering & Structure

### Architectural technical documentation is delayed. While minor details like roof sheeting and fascias are still being workshopped with suppliers, the primary blocker is the need to overlay the finalized structural model to accurately depict the new steel columns.

- **Description**: Architectural technical documentation is delayed. While minor details like roof sheeting and fascias are still being workshopped with suppliers, the primary blocker is the need to overlay the finalized structural model to accurately depict the new steel columns.
- **Assumed Root Causes**: Downstream team isolated in data silo -> Cross-functional software onboarding process missing
- **Proposed Measures (Prevention)**: Architecture team to hold a dedicated planning session to draft the sequence.
- **Specific Action Item**: Structural Model Handover: Stacey Farrant to issue the accurate structural final design model to the team on March 18th.
- **Accountable Person**: Stacey Farrant
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 1, Impact = 1 (Overall Score = 1)

### The delay in roof production drawings requires a structured approach to coordination before panel production begins.

- **Description**: The delay in roof production drawings requires a structured approach to coordination before panel production begins.
- **Assumed Root Causes**: Schedule milestone delayed -> Dependency inputs delivered late -> Prerequisite coordination session omitted -> PM schedule unaligned with technical leads -> Lack of formal sign-off gates prior to execution
- **Specific Action Item**: Project Team: Hold a coordination meeting on or shortly after April 2nd, once structural documentation is finalized.
- **Accountable Person**: Kirsten Wall
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 3, Impact = 3 (Overall Score = 9)

### Adrian's modeling tool, CPP, only supports frame elements and does not follow the roof slope.

- **Description**: Adrian's modeling tool, CPP, only supports frame elements and does not follow the roof slope.
- **Assumed Root Causes**: Auth code errors -> PM locked out of Google Group projects -> BIM extraction templates delayed
- **Specific Action Item**: Drafting Unit (Lindani): Compile a list of challenges with the CPP tool and review them with Adrian.
- **Accountable Person**: Adrien Gesulfo
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 1, Impact = 2 (Overall Score = 2)

### Incomplete Information. Connection details between webs and beams are missing from the engineering handover.

- **Description**: Incomplete Information. Connection details between webs and beams are missing from the engineering handover.
- **Assumed Root Causes**: Documentation uncentralized -> factory unaware of CPP3 workflow -> redundant process creation
- **Proposed Measures (Prevention)**: Ryno is reviewing the package to compile a consolidated list of questions for the engineers by Friday.
- **Specific Action Item**: **Review Engineering Package:** Generate questions/clarifications regarding missing details (e.g., web-to-beam connections) and present them.
- **Accountable Person**: Ryno Van Den Berg
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

### *Wall Stability.* 4-meter high non-loadbearing walls may crack under wind loads or foundation movement without sufficient top bracing.

- **Description**: *Wall Stability.* 4-meter high non-loadbearing walls may crack under wind loads or foundation movement without sufficient top bracing.
- **Assumed Root Causes**: Factory floor unassigned -> R&D testing vs production clash -> space bottleneck
- **Proposed Measures (Prevention)**: Engineering to review the structural solution for the prototype to assess the need for additional lateral connections (hoop iron).
- **Specific Action Item**: **Issue Electricals:** Issue non-loadbearing wall drawings accommodating the 3-4 electrical boxes.
- **Accountable Person**: Adrian Kelly
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

### Drafting ambiguity on structural drawings regarding the use of Mesh 156 versus glass fiber mesh around openings.

- **Description**: Drafting ambiguity on structural drawings regarding the use of Mesh 156 versus glass fiber mesh around openings.
- **Assumed Root Causes**: Construction drawings delayed -> working off assumptions -> structural failure liability risk -> June 26 MVP date threatened
- **Proposed Measures (Prevention)**: Production and Architectural teams to formally request clarification from the structural engineers (Stacey).
- **Specific Action Item**: **Finalize BOQ:** Incorporate the latest notes from structural engineers (Stacey) to finalize the Bill of Quantities.
- **Accountable Person**: Etumeleng Maloma
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 1, Impact = 1 (Overall Score = 1)

### Thermal bridging failure. The current 250mm rib spacing fails to meet US ICC thermal codes without adding expensive, supplemental insulation layers.

- **Description**: Thermal bridging failure. The current 250mm rib spacing fails to meet US ICC thermal codes without adding expensive, supplemental insulation layers.
- **Assumed Root Causes**: Cutting schedule wait -> EPS order delayed -> factory panel production halt
- **Proposed Measures (Prevention)**: Proceed as-is for Prototype 1, but prioritize the design and testing of thinner ribs or alternative spacing for Prototype 2 / MVP.
- **Accountable Person**: Nicole Vivier
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 2, Impact = 3 (Overall Score = 6)

## Production

### A critical "gray area" currently exists regarding the handover of responsibility and liability between factory production and on-site assembly.

- **Description**: A critical "gray area" currently exists regarding the handover of responsibility and liability between factory production and on-site assembly.
- **Assumed Root Causes**: Architectural models issued -> production factory details omitted -> constructability disconnect
- **Proposed Measures (Prevention)**: The team must develop a clear, formal procedure for on-site and factory quality control to mitigate liabilities across the teams.
- **Specific Action Item**: **Team:** Develop a formal Quality Control procedure defining liabilities between the factory and the site.
- **Accountable Person**: Kirsten Wall
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 1, Impact = 2 (Overall Score = 2)

### Knowledge Silos in Production. The factory team is unaware of the existing CPP3 workflow and is attempting to create redundant processes.

- **Description**: Knowledge Silos in Production. The factory team is unaware of the existing CPP3 workflow and is attempting to create redundant processes.
- **Assumed Root Causes**: Structural model unfinalized -> steel column overlay missing -> architectural documentation stalled
- **Proposed Measures (Prevention)**: Accelerate the completion of the Confluence wiki page to centralize all documentation, bridging the gap between engineering and the factory floor.
- **Specific Action Item**: **Model Progress Updates:** Keep PM updated on the wall modeling progress with Kirsten Wall and the engineering team.
- **Accountable Person**: Adrien Gesulfo
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

### Draft Program Misalignment. The current management program is out of sequence, scheduling construction/manufacturing to start before production drawings and coordination are fully finalized, risking severe on-site errors and rushing.

- **Description**: Draft Program Misalignment. The current management program is out of sequence, scheduling construction/manufacturing to start before production drawings and coordination are fully finalized, risking severe on-site errors and rushing.
- **Assumed Root Causes**: Legacy CPP tool limitations -> frame elements only -> roof slope unsupported -> manual drafting workarounds
- **Proposed Measures (Prevention)**: Camilo to immediately revise the schedule (specifically adjusting line items 29 and 30) to include the new coordination periods, sign-off gates, and concrete curing times.
- **Specific Action Item**: **Revise Project Program:** Update the overall schedule to fix misalignments, adjust line items 29/30, and add the two new sign-off gates.
- **Accountable Person**: Camilo Mogni
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

### Resource / Space Clashes. Competing priorities between R&D lab testing and production manufacturing could bottleneck factory space.

- **Description**: Resource / Space Clashes. Competing priorities between R&D lab testing and production manufacturing could bottleneck factory space.
- **Assumed Root Causes**: Unclear handover boundary -> factory vs site liability undefined -> quality checks uncoordinated
- **Proposed Measures (Prevention)**: Ryno is meeting with Jared to map out the exact sequence of lab testing vs. production to allocate floor space effectively.
- **Specific Action Item**: **Cost Production Tracking:** Implement a measurement plan during production to calculate time, waste, and exact material usage.
- **Accountable Person**: Yanga Mqhatu
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

### Production Rate Discrepancy. The factory is currently producing 8 panels every 2 days, which severely trails the 13 panels/day budgeted assumption.

- **Description**: Production Rate Discrepancy. The factory is currently producing 8 panels every 2 days, which severely trails the 13 panels/day budgeted assumption.
- **Assumed Root Causes**: Rushed Rev 0 issue -> coordination ongoing -> disconnect between design freeze and production
- **Proposed Measures (Prevention)**: Implement stacking methodologies to save space and mandate daily factory labor tracking (Etumeleng/Kofi) to refine our baseline rates for US costing.
- **Specific Action Item**: **Track Factory Labor:** Monitor factory labor usage daily (from EPS procurement to final quality check) to establish accurate US costing rates.
- **Accountable Person**: Kirsten Wall
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 3, Impact = 3 (Overall Score = 9)

### Production team experienced severe workload pressure and rework during assembly drawing creation.

- **Description**: Production team experienced severe workload pressure and rework during assembly drawing creation.
- **Assumed Root Causes**: Late onboarding of the production unit after architectural and structural engineering coordination was already finalized.
- **Proposed Measures (Prevention)**: Involve production specialists from project kickoff to model concepts and review constructability concurrently.
- **Specific Action Item**: Implement Milestone Reviews: Schedule regular interim reviews with the CEO to align on major project decisions and communicate updates to the team.
- **Accountable Person**: Dwayne Jacobs
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 3, Impact = 3 (Overall Score = 9)

### Panel identification codes output inconsistently by software during production export.

- **Description**: Panel identification codes output inconsistently by software during production export.
- **Assumed Root Causes**: Volume rounding variances and improper profile ID nesting during nest-and-cut website exports.
- **Proposed Measures (Prevention)**: Deploy updated software release with database-connected incremental numbering for elements and panels.
- **Specific Action Item**: Update element codes: Locate all components and reassign the correct element type identification codes using the new software release.
- **Accountable Person**: Kirsten Wall
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 1, Impact = 2 (Overall Score = 2)

### [Occurrence of Risk #13] Five panels damaged during transit from factory to site.

- **Description**: [Occurrence of Risk #13] Five panels damaged during transit from factory to site.
- **Assumed Root Causes**: Excessive panel weight, web flexing, and reliance on manual offloading methods.
- **Proposed Measures (Prevention)**: Consolidated with Risk #13. Mitigated via crane trucks for mechanical offloading/erection and kayak-style storage racks.
- **Accountable Person**: Kirsten Wall
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 2, Impact = 3 (Overall Score = 6)

## Timeline & Scheduling

### The impending delivery of the structural design (April 2nd) requires immediate cross-referencing to prevent interferences and delays.

- **Description**: The impending delivery of the structural design (April 2nd) requires immediate cross-referencing to prevent interferences and delays.
- **Assumed Root Causes**: 250mm rib spacing -> column matching full wall thickness -> uninsulated thermal bridge -> energy code failure risk
- **Proposed Measures (Prevention)**: Early discussions are required with the Engineering team to define the exact timing and format of the information handover. Camilo emphasized that the architects and engineers *must* hold a technical coordination meeting before April 7th.
- **Specific Action Item**: **Dwayne & Yanga:** Push the Architects and Engineers to hold their technical coordination meeting between April 2nd and April 7th.
- **Accountable Person**: Daniel Mnthambala
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 3, Impact = 2 (Overall Score = 6)

### *Sealant Material Limitations.* The proposed 20mm soft joint gap may cause the sealant to fail if it exceeds the manufacturer's maximum gap specifications.

- **Description**: *Sealant Material Limitations.* The proposed 20mm soft joint gap may cause the sealant to fail if it exceeds the manufacturer's maximum gap specifications.
- **Assumed Root Causes**: Out-of-sequence schedule -> manufacturing planned before drawings -> rushing & error risk
- **Proposed Measures (Prevention)**: Engineering (Dan) to verify exact product specifications for the chosen sealant.
- **Specific Action Item**: **Review Sealant Specs:** Confirm if the selected sealant can handle the 20mm gap tolerance.
- **Accountable Person**: Daniel Mnthambala
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

### Site Manager capacity constraint. Mr. Coffee is currently tied up with other critical engineering work, which risks delaying focused planning for this project.

- **Description**: Site Manager capacity constraint. Mr. Coffee is currently tied up with other critical engineering work, which risks delaying focused planning for this project.
- **Assumed Root Causes**: Manual assembly workflow -> space constraints -> production rate (4 panels/day) vs budget (13 panels/day)
- **Proposed Measures (Prevention)**: His current tasks are strictly scheduled to end next week. Yanga is managing the collation of information in the interim so Mr. Coffee can hit the ground running.
- **Accountable Person**: Ryno Van Den Berg
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 1, Impact = 3 (Overall Score = 3)

### Stakeholder uncertainty regarding the site start date and project timeline.

- **Description**: Stakeholder uncertainty regarding the site start date and project timeline.
- **Assumed Root Causes**: Structural delivery date -> cross-referencing pending -> interference check needed
- **Proposed Measures (Prevention)**: Yanga and Ryno have committed to delivering a comprehensive construction project plan bundle to Camilo early next week to provide full visibility.
- **Accountable Person**: Camilo Mogni
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 1, Impact = 1 (Overall Score = 1)

### Winter Concrete Curing Times. Standard 7-day curing times may be insufficient due to approaching winter weather, potentially delaying the unpropping of the roof and the drilling for chemical anchors.

- **Description**: Winter Concrete Curing Times. Standard 7-day curing times may be insufficient due to approaching winter weather, potentially delaying the unpropping of the roof and the drilling for chemical anchors.
- **Assumed Root Causes**: 20mm joint gap -> spec threshold exceeded -> sealant failure risk
- **Proposed Measures (Prevention)**: Engineering (Daniel/Lana) to explicitly specify minimum curing times and weather-dependent tolerances in the official Quality Management (QM) documentation. Lana will also be on-site ~3 days a week for physical inspections.
- **Specific Action Item**: **Develop Project-Specific QC:** Meet with Tea (Engineering) to convert generic checklists into project-specific tolerances.
- **Accountable Person**: Ryno Van Den Berg
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

### Design vs. Construction Timeline Disconnect. Design teams felt rushed to issue Rev 0 while minor coordination with production is ongoing.

- **Description**: Design vs. Construction Timeline Disconnect. Design teams felt rushed to issue Rev 0 while minor coordination with production is ongoing.
- **Assumed Root Causes**: Site manager dual allocation -> planning bandwidth bottleneck
- **Proposed Measures (Prevention)**: Moving forward, the team will lean entirely on the RFI process to bridge the gap between Rev 0 and Rev 1 without stalling site establishment.
- **Specific Action Item**: **Issue Updated BoQ:** Distribute the updated Bill of Quantities for team review.
- **Accountable Person**: Yanga Mqhatu
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

### The project will miss the June 26th MVP completion date if finalized construction drawings are not issued by the engineering team immediately. Working off assumptions risks structural failure and liability.

- **Description**: The project will miss the June 26th MVP completion date if finalized construction drawings are not issued by the engineering team immediately. Working off assumptions risks structural failure and liability.
- **Assumed Root Causes**: Schedule updates uncommunicated -> stakeholder uncertainty
- **Proposed Measures (Prevention)**: Kirsten Wall and Ryno will formally demand "For Construction" documentation from the engineering/architectural teams today.
- **Specific Action Item**: Clarify exact start and completion dates for MVP boards/roof program with Adam.
- **Accountable Person**: Kirsten Wall
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

### EPS supply delays could halt panel production if ordering waits for the final cutting schedules.

- **Description**: EPS supply delays could halt panel production if ordering waits for the final cutting schedules.
- **Assumed Root Causes**: Winter cold temperatures -> slow concrete curing -> premature unpropping risk -> chemical anchor drilling delay
- **Proposed Measures (Prevention)**: Ryno is bypassing the wait and amending the existing EPS order to ensure sufficient MVP coverage immediately.
- **Specific Action Item**: Amend existing EPS material order to ensure sufficient coverage for the MVP.
- **Accountable Person**: Ryno Van Den Berg
- **Action Item Status**: **Pending**
- **Severity**: How Bad = 2, Impact = 2 (Overall Score = 4)

### [Occurrence of Risk #14] Late change in beam construction sequence required rework on production models and cutting schedules.

- **Description**: [Occurrence of Risk #14] Late change in beam construction sequence required rework on production models and cutting schedules.
- **Assumed Root Causes**: Disconnected discussions with executive leadership without PM-centralized alignment or early detailed construction programs.
- **Proposed Measures (Prevention)**: Consolidated with Risk #14. Mitigated via centralizing all scope discussions through the PM and introducing CEO milestone review gates.
- **Specific Action Item**: Implement Milestone Reviews: Schedule regular interim reviews with the CEO to align on major project decisions and communicate updates to the team.
- **Accountable Person**: Camilo Mogni
- **Action Item Status**: **Resolved**
- **Severity**: How Bad = 3, Impact = 3 (Overall Score = 9)

---
*Note: This page is compiled automatically by the PM Agent Environment. Do not modify this page directly.*
