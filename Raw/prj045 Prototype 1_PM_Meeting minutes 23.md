# **prj045 \- Prototype 1 \- US Post Mortem Session (1)**

## **Meeting Details**

* **Title**: prj045 \- Prototype 1 \- US Post Mortem Session (1)  
* **Date**: 2026-07-22  
* Date: July 22, 2026  
* **Location**: Google Meet (Online)  
* **Project Manager**: Camilo Mogni

## **Metadata**

* **Project ID**: PRJ-045  
* **Meeting ID**: MTG-20260722  
* **Facilitator**: Camilo Mogni  
* **Status**: Approved  
* **Transcript link:** [https://docs.google.com/document/d/1O\_GL7-VgT9SiC5gog0UTilfuu\_YE5qWrypBWukBK4fE/edit?usp=sharing](https://docs.google.com/document/d/1O_GL7-VgT9SiC5gog0UTilfuu_YE5qWrypBWukBK4fE/edit?usp=sharing)  
* 

## **Participants**

* Camilo Mogni  
* Nicole Vivier  
* Dwayne Jacobs  
* Yanga Mqhatu  
* Kirsten Wall  
* Daniel Mnthambala  
* Phillip Nezandonyi  
* Stacey Farrant  
* Joel Baur  
* Adrien Gesulfo  
* Alan  
* Lana de Jongh  
* Kofi Donkor  
* Ryno Van Den Berg

### **1\. Meeting Objective / Purpose**

The objective of this post-mortem evaluation meeting was to review the complete development lifecycle of Prototype 1 (US)—spanning initial design concepts, structural engineering, production drawing outputs, factory fabrication, and site erection—to extract key learnings, optimize cross-departmental processes, and implement structural gate protocols for upcoming projects like Pinebrook and Prototype 2\.

### **2\. Executive Summary**

The session systematically evaluated high-impact challenges and operational bottlenecks encountered during Prototype 1\. Key conclusions centered on establishing a centralized project communication protocol managed strictly by the Project Manager to eliminate fragmented discussions with leadership, integrating the production team during early architectural and engineering design stages, and instituting weekly sprint-based design workshops. Technically, the team analyzed panel transport damage, heavy roof web complexities, and HVAC integration, agreeing to pivot toward mechanical crane truck handling on-site and value-engineer panel webs for mass production scalability.

### **3\. Agenda Items & Discussion Notes**

#### **1\. Stakeholder Communication & CEO Alignment**

* **Discussion**: Nicole Vivier and Dwayne Jacobs highlighted that late-stage changes to the beam construction sequence created confusion and required drawing rework. These changes arose from disconnected side discussions with CEO Joel Baur.  
* **Outcome**: The team agreed that milestone review gates must be structured into the project schedule by the PM. All strategic input from executive leadership must flow back through the PM to ensure cross-functional alignment.

#### **2\. Early Production Unit Integration**

* **Discussion**: Production was brought into Prototype 1 after architecture and engineering had already coordinated models, placing severe pressure on the production team and forcing significant rework.  
* **Outcome**: Stacey Farrant, Nicole Vivier, and Kirsten Wall emphasized that architecture, engineering, and production must collaborate from project inception to build early concept models and evaluate constructability upfront.

#### **3\. Design Methodology & Meeting Cadence**

* **Discussion**: Camilo Mogni noted the inefficiency of holding separate, fragmented meetings across disciplines due to poor calendar availability.  
* **Outcome**: Proposed a sprint-based design methodology where team members reserve dedicated weekly workshop slots (e.g., Fridays). Fixed meeting cadences will be locked in calendar schedules during project kickoff.

#### **4\. Accountability & Sign-Off Protocols**

* **Discussion**: Gaps were identified in verifying whether team members review meeting minutes and formally approve production models before manufacturing begins.  
* **Outcome**: Nicole Vivier demonstrated a checkbox-based minute sign-off template. Kirsten Wall and Camilo Mogni agreed to establish formal digital sign-off gates prior to generating assembly drawings and running Control, Planning, and Production (CPP) plugins.

#### **5\. Roof Panel Design, Heavy Webs & Value Engineering**

* **Discussion**: Kirsten Wall and Daniel Mnthambala reported that current roof panel webs are oversized, heavy, and impractical for mass manufacturing. Cutting notches into 10mm webs invites structural cracking.  
* **Outcome**: The team will explore value engineering solutions (e.g., castellated beam concepts, thinner webs, or dedicated HVAC pathways) during upcoming Prototype 2 design workshops.

#### **6\. Handling, Transport Logistics & On-Site Erection**

* **Discussion**: Dwayne Jacobs reported that 5 panels suffered breakages during transport due to weight and manual handling limitations.  
* **Outcome**: Camilo Mogni and Dwayne Jacobs confirmed a strategic shift toward mechanical crane truck offloading and sequence-based erection on-site. Production will also test trolley and kayak-style storage racks to minimize panel flexing.

## **Decisions Made**

* **Decision 1**: Centralized project communication protocol established under the Project Manager to manage CEO/executive alignment and eliminate fragmented side discussions.  
* **Decision 2**: Production unit integration required from project inception across all future phases to ensure constructability and prevent downstream rework.  
* **Decision 3**: Standardized project meeting cadence and weekly sprint-based design workshops established at project kickoff.  
* **Decision 4**: Implementation of a mandatory formal production model sign-off gate between engineering and production before generating assembly drawings.  
* **Decision 5**: Acceptance of mechanical crane truck handling as a core system strategy for heavy element transport, offloading, and erection.  
* **Decision 6**: Integration of software updates with database-connected incremental numbering for element and panel type identification to resolve volume variance bugs.

## **Risk Register**

| Risk Name | Description | Mitigation |
| :---- | :---- | :---- |
| Panel Transport Breakage (High) | Heavy roof and wall panels experiencing cracking and structural damage during transport and handling. (Occurred: 5 panels damaged during transit, logged as Concern #30). | Deploy crane trucks for mechanical handling and implement trolley/rack storage systems to protect panels. |
| Unaligned CEO Sequence Changes (High) | Late-stage changes to construction sequences causing rework in cutting schedules and assembly models. (Occurred: Late beam sequence changes required drawing rework, logged as Concern #27). | Schedule formal PM-led milestone reviews with executive leadership and enforce centralized communication protocols. |
| Unengineered Roof Web Complexity (Medium) | Oversized 10mm thick webs with sharp notches invite cracking, increase material costs, and impede HVAC routing. | Value-engineer roof panels using castellated beam concepts and involve HVAC specialists early in design sprints. |
| Unacknowledged Information Gates (Low) | Critical design updates and meeting decisions unread by key team members leading to execution gaps. | Deploy digital reading registers and checkbox sign-off templates for meeting minutes and production gates. |

## **Issue Register**

* Issue: [Occurrence of Risk #14] Late change in beam construction sequence required rework on production models and cutting schedules. **Root Cause**: Disconnected discussions with executive leadership without PM-centralized alignment or early detailed construction programs. **Proposed Solution**: Consolidated with Risk #14. Mitigated via centralizing all scope discussions through the PM and introducing CEO milestone review gates.  
* Issue: Production team experienced severe workload pressure and rework during assembly drawing creation. **Root Cause**: Late onboarding of the production unit after architectural and structural engineering coordination was already finalized. **Proposed Solution**: Involve production specialists from project kickoff to model concepts and review constructability concurrently.  
* Issue: Panel identification codes output inconsistently by software during production export. **Root Cause**: Volume rounding variances and improper profile ID nesting during nest-and-cut website exports. **Proposed Solution**: Deploy updated software release with database-connected incremental numbering for elements and panels.  
* Issue: [Occurrence of Risk #13] Five panels damaged during transit from factory to site. **Root Cause**: Excessive panel weight, web flexing, and reliance on manual offloading methods. **Proposed Solution**: Consolidated with Risk #13. Mitigated via crane trucks for mechanical offloading/erection and kayak-style storage racks.

## **Action Items**

| ID | Task Description | Assignee | Deadline | Status |
| :---- | :---- | :---- | :---- | :---- |
| ACT-001 | Implement Milestone Reviews: Schedule regular interim reviews with the CEO to align on major project decisions and communicate updates to the team. | Camilo Mogni | 2026-08-01 | Pending |
| ACT-002 | Setup Meeting Cadence: Define a recurring meeting cadence during the initial project kickoff phase as standing calendar appointments. | Group | 2026-07-29 | Pending |
| ACT-003 | Review Minutes Template: Examine newly proposed meeting minutes template containing checkbox sign-off features. | Group | 2026-07-31 | Pending |
| ACT-004 | Implement Meeting Register: Research software tools or processes to implement a formal meeting reading register to track acknowledgment of meeting notes. | Camilo Mogni | 2026-08-07 | Pending |
| ACT-005 | Define Design Workshops: Establish consistent weekly design workshop times (e.g., Fridays) to ensure cross-functional coordination. | Camilo Mogni | 2026-07-31 | Pending |
| ACT-006 | Formalize Sign Off Protocol: Develop formal sign-off protocol for production models between engineering and construction divisions as a required gate before assembly drawings. | Camilo Mogni | 2026-08-05 | Pending |
| ACT-007 | Update element codes: Locate all components and reassign the correct element type identification codes using the new software release. | Kirsten Wall | 2026-07-27 | Pending |
| ACT-008 | Arrange reconstructability meeting: Schedule a discussion session regarding fiber reconstructability and design feasibility. | Nicole Vivier | 2026-07-27 | Closed |
| ACT-009 | Align quantities: Meet to reconcile model takeoff quantities with quantity surveyor measurements. | Yanga Mqhatu, Adrien Gesulfo | 2026-07-24 | Pending |
| ACT-010 | Address roof challenges: Consult with engineering and production teams to identify solutions for roof design complexities and web optimization. | Nicole Vivier | 2026-08-03 | Closed |
| ACT-011 | Consult ventilation specialists: Engage HVAC experts to evaluate panel integration possibilities and ducting pathways. | Group | 2026-08-10 | Pending |
| ACT-012 | Review approvals: Process project bills and vendor invoices to ensure payment continuity. | Camilo Mogni | 2026-07-25 | Pending |
| ACT-013 | Include design specialists: Involve Kirsten Wall and Alan in early design stages to identify structural and manufacturing complexities. | Camilo Mogni | 2026-07-31 | Closed |

## **Dependency Register**

| ID | Description | Predecessor | Successor | Status |
| :---- | :---- | :---- | :---- | :---- |
| DEP-001 | Production Assembly Drawings | Formal Production Model Sign-Off | Factory Fabrication | Active |
| DEP-002 | Model Quantity Takeoffs | Model Reconciled with QS Measurements | Commercial Cost Estimates | Active |
| DEP-003 | On-Site Panel Erection | Crane Truck Testing & Delivery | Structural Assembly | Active |

## **Assumption Register**

| ID | Description | Impact | Status |
| :---- | :---- | :---- | :---- |
| ASM-001 | Transitioning to crane truck handling will reduce panel breakage and lower site erection labor requirements. | High | Open |
| ASM-002 | Reserving dedicated weekly design workshop slots will eliminate scheduling bottlenecks and discipline silos. | High | Open |

## **Team Schedule**

| ID | Task | Phase | Start | End | Owner | Status | Notes |
| :---- | :---- | :---- | :---- | :---- | :---- | :---- | :---- |
| SCH-001 | Prototype 1 Erection & Post-Mortem | Execution | 2026-07-22 | 2026-08-05 | Dwayne Jacobs | Open | On-site erection underway |
| SCH-002 | Quantity Surveying Reconciliation | Commercial | 2026-07-24 | 2026-07-24 | Yanga Mqhatu | Open | Friday meeting scheduled |
| SCH-003 | Fiber & Constructability Workshop | Design | 2026-07-27 | 2026-07-27 | Nicole Vivier | Open | Design alignment session |

## **Metrics**

* **BPI**: 0.92  
* **SPI**: 0.88  
* **Progress**: 85

## **Tags**

* PostMortem, Prototype1, US, DesignSprint, Constructability, PanelErection, CraneHandling, ProductionModel

