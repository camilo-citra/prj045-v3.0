# **US Prototype / EOT \- US Prototype modelling \- workshop outcome**

**Date & Time:** March 31, 2026, 11:28 AM SAST  
**Location/Link:** Online Meeting (Switzerland / South Africa)  
**Project Manager:** Camilo Mogni  
**Attendees:** Camilo Mogni, Adrien Gesulfo  
**Apologies / Absentees:** Nicole Vivier (Invited)

**Attachments/Links:** \* ACC Platform / Prototype Revit Model

* CPP3 Workflow Document  
* Nest & Cut Export Manuals

### **1\. Meeting Objective / Purpose**

To review the operational outcomes of the recent CVT tool workshop, align on the upcoming US and EOT prototype production schedules, and establish strategies to improve data extraction accuracy and inter-departmental system access.

### **2\. Executive Summary**

The CVT workshop successfully onboarded the engineering team to the parametric Revit families, allowing them to manage complex geometries and prep files for CNC production. The project timelines for the EOT and US prototypes are confirmed, bolstered by Adrien providing on-site support in South Africa from mid-April to mid-June. A critical operational bottleneck was identified regarding outdated, manual Quantity Surveyor (QS) practices and Autodesk platform access issues. The team agreed to a strict benchmarking exercise to transition QS processes entirely to Revit-derived data, ensuring the high precision required for the industrial production phase.

### **3\. Agenda Items & Discussion Notes**

**Agenda Item 1: Prototype Schedules & Physical Support**

* **Note/Discussion Point:** Adrien will travel from Switzerland to South Africa to provide physical oversight for the US and EOT prototype production phases from mid-April to mid-June.  
* **Note/Discussion Point:** EOT prototype timeline established: Engineers will work on the first prototype from April 10th to 22nd. Final design is due April 24th, with production documentation slated for May 15th. The production model is expected to be released in June.  
* **Note/Discussion Point:** Roof design work specifications (WS) will start being issued this Thursday, with design completion targeted for the end of April.

**Agenda Item 2: CVT Tool Workshop & Technical Workflow**

* **Note/Discussion Point:** The workshop successfully demonstrated how to set up the CVT tool, extract data via DXF, and nest the resulting models. The engineers now understand how to use the CVT parametric library families.  
* **Note/Discussion Point:** Tackled complex geometries, such as walls curved in two directions. Addressed the CNC machine's physical limitation (1.2m maximum length) by strategically segmenting the wall cuts.  
* **Note/Discussion Point:** Established the production pipeline: Model Elements \-\> Select into Panels (Revit Assembly) \-\> Export to Google Sheets \-\> Nest & Cut \-\> Rhino (for continuous hot wire tool path generation).

**Agenda Item 3: Information Silos & Autodesk Platform Accessibility**

* **Note/Discussion Point:** Camilo raised concerns that the QS and construction personnel are struggling to access necessary models via the Autodesk Construction Cloud (ACC). Adrien noted this is a permissions management issue that the BIM support team needs to streamline.  
* **Note/Discussion Point:** Factory personnel have been attempting to "reinvent the wheel" due to a lack of visibility on the established workflows. Adrien is actively building a centralized Confluence Wiki to house all tutorial videos and how-to articles to bridge this gap.

**Agenda Item 4: Quantity Surveyor Accuracy & Benchmarking**

* **Note/Discussion Point:** The QS is currently using manual "thumb-suck" processes and PDFs for takeoffs, which is highly inaccurate and unacceptable for the precision required in prototype production.  
* **Note/Discussion Point:** All necessary volume and material data already exists natively within the Revit model metadata.

### **4\. Decisions Made**

* **Decision 1:** QS data extraction will immediately transition away from manual PDF takeoffs. The standard practice will be to generate quantity schedules directly from the Revit model.  
* **Decision 2:** A benchmarking exercise will be conducted to validate the new workflow. Kirsten will compare the legacy manual Bill of Quantities (BoQ) against the new Revit-extracted quantities.

### **5\. Risks, Issues, & Roadblocks**

* **Risk/Issue:** **Autodesk Permissions Blocker.** The QS and factory teams lack access to the ACC platform, leading to data silos and manual workarounds.  
  * **Mitigation/Next Step:** Ensure the BIM design support team creates a master permissions table to grant appropriate access to consultants and downstream users.  
* **Risk/Issue:** **Knowledge Silos in Production.** The factory team is unaware of the existing CPP3 workflow and is attempting to create redundant processes.  
  * **Mitigation/Next Step:** Accelerate the completion of the Confluence wiki page to centralize all documentation, bridging the gap between engineering and the factory floor.

### **6\. Action Items (Task List)**

| Task / Action Item | Assignee(s) | Deadline | Status |
| :---- | :---- | :---- | :---- |
| **Model Progress Updates:** Keep PM updated on the wall modeling progress with Kirsten and the engineering team. | Adrien Gesulfo | Ongoing | In Progress |
| **QS Benchmarking Exercise:** Assign Kirsten to compare manual BoQ numbers with extracted Revit model quantities. | Camilo Mogni | TBD | Pending |
| **Wall Deadline Follow-up:** Check in with the wall modeling team to review progress and ensure deadlines are met. | Adrien Gesulfo | April 6, 2026 | Pending |
| **Roof Setup Workshop:** Initiate the new Revit setup and conduct a workshop for the roof development. | Adrien Gesulfo | Next Week | Pending |
| **Publish Confluence Wiki:** Complete and publish the centralized wiki page containing manuals, videos, and workflow guides to align the factory team. | Adrien Gesulfo | TBD | In Progress |

### **7\. Parking Lot**

* **QA/QC Automated Checking Tool:** Adrien briefly mentioned a secondary backend project aimed at automating QA/QC management for draftspersons before drawing issuance.  
* **Data Warehouse Integration:** Future plan to automate the "nest and cut" process via API and track all physical elements in the Google Cloud data warehouse from model to physical erection.

### **8\. Next Meeting Details**

**Date & Time:** Next Monday (April 6, 2026\) / TBD

**Proposed Focus:** Follow up with the wall modeling team on the deadline, review the QS benchmarking progress, and initiate the roof setup workshop.

