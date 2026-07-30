// High-fidelity pre-compiled project meetings data representing minutes 1 to 11

export const PRE_COMPILED_MEETINGS = [
  {
    meeting: {
      title: "Wimberley Project Kick-off",
      date: "2025-12-11",
      time: "10:00 AM SAST",
      location: "Hybrid / Boardroom"
    },
    metadata: {
      projectId: "WIMBERLEY-PROT-1",
      meetingId: "MTG-001",
      facilitator: "Camilo Mogni",
      status: "Approved"
    },
    participants: [
      "Camilo Mogni (Project Manager)",
      "Nicole Vivier (SA Development)",
      "Joel Baur (US Representative)",
      "Jacques Kruger (Construction Lead)",
      "Yanga Mqhatu (Operations Coordinator)"
    ],
    decisions: [
      {
        id: "DEC-001",
        decision: "Confirmed US Wimberley project as the primary development focus.",
        approver: "Sarah Jenkins / Clara Lopez",
        date: "2025-12-11",
        status: "Active",
        category: "Timeline & Scheduling",
        dependsOn: []
      },
      {
        id: "DEC-002",
        decision: "The team committed to reviewing the full proposed Gantt chart and providing feedback/sign-off on the committed schedule by January 16th, 2026.",
        approver: "Project Team",
        date: "2025-12-11",
        status: "Active",
        category: "Timeline & Scheduling",
        dependsOn: []
      },
      {
        id: "DEC-003",
        decision: "Camilo Mogni will revise the prototype design early next year to simplify it and focus primarily on testing the production process, material quantities, and performance, rather than complex design details like valleys and roof edges.",
        approver: "Camilo Mogni",
        date: "2025-12-11",
        status: "Active",
        category: "Timeline & Scheduling",
        dependsOn: []
      },
      {
        id: "DEC-004",
        decision: "Department heads are requested to fill in the names of the responsible individuals below these main sections in the shared organizational chart to streamline future meetings and accountability.",
        approver: "Department Heads",
        date: "2025-12-11",
        status: "Active",
        category: "Other / General",
        dependsOn: []
      }
    ],
    actionItems: [
      {
        id: "ACT-001",
        description: "Gantt Chart Review & Sign-off",
        assignee: "All Team Members",
        deadline: "2026-01-16",
        status: "Done"
      },
      {
        id: "ACT-002",
        description: "Confirm ePod Priority",
        assignee: "Nicole Vivier",
        deadline: "ASAP",
        status: "Done"
      },
      {
        id: "ACT-003",
        description: "Schedule Parallel Resources",
        assignee: "Jacques Kruger & Yanga Mqhatu",
        deadline: "2026-01-16",
        status: "Done"
      },
      {
        id: "ACT-004",
        description: "Establish Dedicated Prototype Team",
        assignee: "Yanga Mqhatu",
        deadline: "2026-01-16",
        status: "Done"
      },
      {
        id: "ACT-005",
        description: "Revise Prototype 1 Design Scope",
        assignee: "Camilo Mogni",
        deadline: "2026-01-16",
        status: "Done"
      },
      {
        id: "ACT-006",
        description: "Follow-up Meeting",
        assignee: "All Team Members",
        deadline: "2026-01-16",
        status: "Done"
      }
    ],
    risks: [
      {
        id: "RSK-001",
        description: "Regulatory Risk (High): Whether the building inspector in Wimberley will accept Citra’s technology without special approvals.",
        probability: 4,
        impact: 4,
        owner: "Unassigned",
        mitigation: "Requires confirmation once land acquisition is complete. The current assumption is favorable regulation (similar to Hayes County).",
        status: "Open"
      },
      {
        id: "RSK-002",
        description: "Resource Bottleneck: The construction division's resources, production of 'webs' (slower than MGO production), and limited factory space are constraints.",
        probability: 3,
        impact: 3,
        owner: "Yanga Mqhatu",
        mitigation: "Construction team will assemble a dedicated team and program for prototype construction to determine required resources.",
        status: "Open"
      },
      {
        id: "RSK-003",
        description: "Delay Risk: The planned move of the factory to Building A of Upper Camp next year may cause a delay of approximately one month.",
        probability: 3,
        impact: 3,
        owner: "Unassigned",
        mitigation: "Yanga Mqhatu to advise on a finalized timeline for the move as soon as the building designs are complete.",
        status: "Open"
      },
      {
        id: "RSK-004",
        description: "Design Shift Risk: Structural sign-off from US engineers (after March 2026) could completely change the design and potentially invalidate prior prototyping.",
        probability: 3,
        impact: 3,
        owner: "All Team Members",
        mitigation: "Proceed with SA-focused R&D first, and wait until the system is defined before committing to external engineering review.",
        status: "Open"
      }
    ],
    metrics: {
      bpi: 1.0,
      spi: 1.0,
      progress: 0
    },
    schedule: [
      {
        id: "SCH-001",
        task: "Prototype 1 (SA Factory / Test Yard)",
        phase: "Prototyping Strategy",
        start: "2026-01-28",
        end: "2026-02-28",
        owner: "All Team Members",
        status: "Completed",
        notes: "Focus on production process, cutting, assembly, and materials."
      },
      {
        id: "SCH-002",
        task: "Mock Model 2 (US Site)",
        phase: "Prototyping Strategy",
        start: "2026-03-11",
        end: "2026-04-07",
        owner: "All Team Members",
        status: "Completed",
        notes: "US Supply Chain, local trades, assembly test."
      },
      {
        id: "SCH-003",
        task: "Model Home Wimberley",
        phase: "Production Build",
        start: "2026-05-01",
        end: "2026-10-13",
        owner: "All Team Members",
        status: "Open",
        notes: "Final Build & Launch (October 13, 2026)."
      }
    ],
    tags: ["Kickoff", "Baseline", "Gantt", "Prototyping"]
  },
  {
    meeting: {
      title: "Stage 3 Design Definition",
      date: "2026-01-22",
      time: "12:56 SAST",
      location: "Online / Google Meet"
    },
    metadata: {
      projectId: "WIMBERLEY-PROT-1",
      meetingId: "MTG-002",
      facilitator: "Camilo Mogni",
      status: "Approved"
    },
    participants: [
      "Camilo Mogni", "Nicole Vivier", "Stefan Pienaar", "Lisha Klopper", "Jacques Kruger",
      "Dwayne Jacobs", "Yanga Mqhatu", "Joel Baur", "Cheryl Hillman", "Stacey Farrant", "Adrian Kelly"
    ],
    decisions: [
      {
        id: "DEC-005",
        decision: "The team agreed to accelerate the design development process, despite concerns about moving too quickly from concept to final design, and to bring the prototype construction date forward to gather essential data for the US rollout.",
        approver: "Camilo Mogni",
        date: "2026-01-22",
        status: "Active",
        category: "Architecture & Concept",
        dependsOn: ["DEC-001"]
      },
      {
        id: "DEC-006",
        decision: "The prototype foundation must mimic the specific US foundation detail (specifically the joint between the wall and foundation) to ensure accurate testing.",
        approver: "Jacques Kruger / Stacey Farrant",
        date: "2026-01-22",
        status: "Active",
        category: "Architecture & Concept",
        dependsOn: ["DEC-003"]
      }
    ],
    actionItems: [
      {
        id: "ACT-007",
        description: "Team to hold a follow-up meeting to assess structural design options and alternatives.",
        assignee: "All Team Members",
        deadline: "2026-02-04",
        status: "Done"
      },
      {
        id: "ACT-008",
        description: "Potential R&D exercise required if using Citra EPS as shattering material.",
        assignee: "Unassigned",
        deadline: "2026-02-04",
        status: "Done"
      },
      {
        id: "ACT-009",
        description: "Thermal bridges acknowledged as a future discussion point.",
        assignee: "Unassigned",
        deadline: "2026-02-04",
        status: "Done"
      }
    ],
    risks: [],
    metrics: {
      bpi: 1.0,
      spi: 0.98,
      progress: 5
    },
    schedule: [
      {
        id: "SCH-001",
        task: "Prototype 1 (SA Factory / Test Yard)",
        phase: "Prototyping Strategy",
        start: "2026-01-28",
        end: "2026-02-28",
        owner: "All Team Members",
        status: "Completed",
        notes: "Focus on production process, cutting, assembly, and materials."
      },
      {
        id: "SCH-002",
        task: "Mock Model 2 (US Site)",
        phase: "Prototyping Strategy",
        start: "2026-03-11",
        end: "2026-04-07",
        owner: "All Team Members",
        status: "Completed",
        notes: "US Supply Chain, local trades, assembly test."
      },
      {
        id: "SCH-003",
        task: "Model Home Wimberley",
        phase: "Production Build",
        start: "2026-05-01",
        end: "2026-10-13",
        owner: "All Team Members",
        status: "Open",
        notes: "Final Build & Launch (October 13, 2026)."
      },
      {
        id: "SCH-004",
        task: "Design Development (Stage 3 Detailed Design)",
        phase: "Design Development",
        start: "2026-01-22",
        end: "2026-02-28",
        owner: "Architecture / Engineering",
        status: "Completed",
        notes: "Complete Stage 3 Detailed Design by end of Feb."
      }
    ],
    tags: ["Stage-3", "Acceleration", "Foundation"]
  },
  {
    meeting: {
      title: "Costing & Engineering Alignment",
      date: "2026-02-04",
      time: "13:01 SAST",
      location: "Online / Google Meet"
    },
    metadata: {
      projectId: "WIMBERLEY-PROT-1",
      meetingId: "MTG-003",
      facilitator: "Camilo Mogni",
      status: "Approved"
    },
    participants: ["Camilo Mogni", "Yanga Mqhatu", "Dwayne Jacobs", "Stefan Pienaar"],
    decisions: [
      {
        id: "DEC-007",
        decision: "The team agreed on the need for a detailed unfolding of costs, specifically separating American labor rates for the US Bill of Quantities.",
        approver: "Stefan Pienaar / Yanga Mqhatu",
        date: "2026-02-04",
        status: "Active",
        category: "Costing & Budget",
        dependsOn: ["DEC-001"]
      }
    ],
    actionItems: [
      {
        id: "ACT-010",
        description: "Structural Concept Selection: Engineering team to present evaluated options for the structural design (specifically the beam strategy) for final selection.",
        assignee: "All Team Members",
        deadline: "2026-02-25",
        status: "Done"
      },
      {
        id: "ACT-011",
        description: "R&D Requirements: Decide if a dedicated R&D exercise is necessary for the Citra EPS shuttering proposal.",
        assignee: "Unassigned",
        deadline: "2026-02-25",
        status: "Done"
      },
      {
        id: "ACT-012",
        description: "Thermal Analysis: Review potential thermal bridging implications of the selected structural concept.",
        assignee: "Unassigned",
        deadline: "2026-02-25",
        status: "Done"
      },
      {
        id: "ACT-013",
        description: "Refined Cost Breakdown: Review updated costing with explicit separation of labor (US vs. SA rates) and optimized material assumptions.",
        assignee: "Unassigned",
        deadline: "2026-02-25",
        status: "Done"
      },
      {
        id: "ACT-014",
        description: "Prototype Foundation Detail: Confirm the specific US foundation joint detail to be replicated in the prototype build.",
        assignee: "Unassigned",
        deadline: "2026-02-25",
        status: "Done"
      },
      {
        id: "ACT-015",
        description: "Critical details : Arch + Eng",
        assignee: "Unassigned",
        deadline: "2026-02-25",
        status: "Done"
      }
    ],
    risks: [
      {
        id: "RSK-005",
        description: "Production Responsibility: Ambiguity regarding whether Engineers or Construction control factory schedules/drawings.",
        probability: 3,
        impact: 3,
        owner: "Unassigned",
        mitigation: "Clarify with engineers during the Feb 25th meeting to define production boundaries.",
        status: "Open"
      },
      {
        id: "RSK-006",
        description: "Costing Accuracy: Lack of defined roof details (finish, fascia, gutters) leads to pricing gaps.",
        probability: 3,
        impact: 3,
        owner: "Unassigned",
        mitigation: "Architects exploring unconventional solutions must share concepts ASAP.",
        status: "Open"
      },
      {
        id: "RSK-007",
        description: "Site Feasibility: Uncertainty regarding essential services (water, power, sewer) on the new land.",
        probability: 3,
        impact: 3,
        owner: "Unassigned",
        mitigation: "Architecture/QS to verify service availability during the 90-day DD period.",
        status: "Open"
      },
      {
        id: "RSK-008",
        description: "US Timeline: Starting US prototype too early (concurrent with SA) risks waste.",
        probability: 3,
        impact: 3,
        owner: "Unassigned",
        mitigation: "Revised plan to start US prototype in June, dependent on SA outcomes.",
        status: "Open"
      }
    ],
    metrics: {
      bpi: 0.99,
      spi: 0.96,
      progress: 10
    },
    schedule: [
      {
        id: "SCH-001",
        task: "Prototype 1 (SA Factory / Test Yard)",
        phase: "Prototyping Strategy",
        start: "2026-01-28",
        end: "2026-02-28",
        owner: "All Team Members",
        status: "Completed",
        notes: "Focus on production process, cutting, assembly, and materials."
      },
      {
        id: "SCH-002",
        task: "Mock Model 2 (US Site)",
        phase: "Prototyping Strategy",
        start: "2026-03-11",
        end: "2026-04-07",
        owner: "All Team Members",
        status: "Completed",
        notes: "US Supply Chain, local trades, assembly test."
      },
      {
        id: "SCH-003",
        task: "Model Home Wimberley",
        phase: "Production Build",
        start: "2026-05-01",
        end: "2026-10-13",
        owner: "All Team Members",
        status: "Open",
        notes: "Final Build & Launch (October 13, 2026)."
      },
      {
        id: "SCH-004",
        task: "Design Development (Stage 3 Detailed Design)",
        phase: "Design Development",
        start: "2026-01-22",
        end: "2026-02-28",
        owner: "Architecture / Engineering",
        status: "Completed",
        notes: "Complete Stage 3 Detailed Design by end of Feb."
      },
      {
        id: "SCH-005",
        task: "QS Costing Update",
        phase: "Costing",
        start: "2026-02-04",
        end: "2026-02-16",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Intermediate QS costing review."
      }
    ],
    tags: ["Costing", "Labor-Rates", "RFI"]
  },
  {
    meeting: {
      title: "US_pro045_Wimberley Status",
      date: "2026-02-25",
      time: "13:58 SAST",
      location: "Online / Google Meet"
    },
    metadata: {
      projectId: "WIMBERLEY-PROT-1",
      meetingId: "MTG-004",
      facilitator: "Camilo Mogni",
      status: "Approved"
    },
    participants: [
      "Camilo Mogni", "Nicole Vivier", "Adrian Kelly", "Joshua Nel", "Stefan Pienaar",
      "Dwayne Jacobs", "Yanga Mqhatu", "Stacey Farrant", "Daniel Mnthambala"
    ],
    decisions: [
      {
        id: "DEC-008",
        decision: "To simplify construction, resolve the thermal bridging, and potentially reduce costs, the team agreed to explore substituting concrete columns with composite steel and concrete columns.",
        approver: "Engineering Team",
        date: "2026-02-25",
        status: "Active",
        category: "Engineering & Structure",
        dependsOn: ["DEC-003"]
      }
    ],
    actionItems: [
      {
        id: "ACT-016",
        description: "Engineering Review Meeting (Feb 25, 2:00 PM)",
        assignee: "Unassigned",
        deadline: "2026-02-25",
        status: "Done"
      },
      {
        id: "ACT-017",
        description: "Strategy: Engineers to present the model and Citra element functionality.",
        assignee: "Unassigned",
        deadline: "2026-02-25",
        status: "Done"
      },
      {
        id: "ACT-018",
        description: "Preparation: The team must review the model (received Feb 19) and generate a consolidated document of questions.",
        assignee: "All Team Members",
        deadline: "2026-02-25",
        status: "Done"
      },
      {
        id: "ACT-019",
        description: "Project Management Meeting (Feb 25)",
        assignee: "Unassigned",
        deadline: "2026-02-25",
        status: "Done"
      },
      {
        id: "ACT-020",
        description: "Agenda: Define detail, coordinate pricing assumptions, and review engineering details.",
        assignee: "Unassigned",
        deadline: "2026-02-25",
        status: "Done"
      },
      {
        id: "ACT-021",
        description: "Pre-work: Architects, QS, and Contractor to interact beforehand to resolve outstanding issues.",
        assignee: "Unassigned",
        deadline: "2026-02-25",
        status: "Done"
      },
      {
        id: "ACT-022",
        description: "Thermal Bridge Markups: Adrian Kelly and Joshua Nel to mark up all thermal bridges on the model and share with Engineering.",
        assignee: "Adrian Kelly & Joshua Nel",
        deadline: "2026-03-17",
        status: "Done"
      },
      {
        id: "ACT-023",
        description: "Alignment Meeting: Adrian, Daniel, Stacey, and Joshua to meet on February 26 at 11:00 AM to discuss thermal bridging.",
        assignee: "Adrian Kelly & Daniel Mnthambala & Stacey Farrant & Joshua Nel",
        deadline: "2026-03-17",
        status: "Done"
      },
      {
        id: "ACT-024",
        description: "Composite Column Analysis: Stacey Farrant to report back to Camilo Mogni regarding the time implications of analyzing the new composite steel/concrete columns.",
        assignee: "Stacey Farrant",
        deadline: "2026-03-17",
        status: "Done"
      },
      {
        id: "ACT-025",
        description: "HVAC Mockup: Team to define a separate, smaller side task to figure out the practicalities of running HVAC ducts through the EPS.",
        assignee: "All Team Members",
        deadline: "2026-03-17",
        status: "Done"
      }
    ],
    risks: [
      {
        id: "RSK-009",
        description: "Thermal Bridging: Concrete elements spanning the full wall thickness cause interior condensation/energy loss.",
        probability: 3,
        impact: 3,
        owner: "Adrian Kelly & Joshua Nel",
        mitigation: "Architects to map all thermal bridges; Engineering testing composite columns to allow for EPS insulation coverage.",
        status: "Open"
      },
      {
        id: "RSK-010",
        description: "Schedule Delay (Redesign): Changing to composite columns requires new structural analysis.",
        probability: 3,
        impact: 3,
        owner: "Stacey Farrant",
        mitigation: "Engineering assessing time impact immediately; testing the change on just 1-2 column types first.",
        status: "Open"
      },
      {
        id: "RSK-011",
        description: "Prototype Inefficiency: Disconnecting the raft construction timeline from the panel delivery/erection.",
        probability: 3,
        impact: 3,
        owner: "Unassigned",
        mitigation: "Ensure seamless scheduling where panels arrive exactly as the raft cures.",
        status: "Open"
      },
      {
        id: "RSK-012",
        description: "Excess Complexity: Attempting to solve HVAC ducting through EPS while testing fundamental structure.",
        probability: 3,
        impact: 3,
        owner: "All Team Members",
        mitigation: "Remove HVAC EPS openings from Prototype 1; test via a separate, smaller side task.",
        status: "Open"
      }
    ],
    metrics: {
      bpi: 0.98,
      spi: 0.94,
      progress: 18
    },
    schedule: [
      {
        id: "SCH-001",
        task: "Prototype 1 (SA Factory / Test Yard)",
        phase: "Prototyping Strategy",
        start: "2026-01-28",
        end: "2026-02-28",
        owner: "All Team Members",
        status: "Completed",
        notes: "Focus on production process, cutting, assembly, and materials."
      },
      {
        id: "SCH-002",
        task: "Mock Model 2 (US Site)",
        phase: "Prototyping Strategy",
        start: "2026-03-11",
        end: "2026-04-07",
        owner: "All Team Members",
        status: "Completed",
        notes: "US Supply Chain, local trades, assembly test."
      },
      {
        id: "SCH-003",
        task: "Model Home Wimberley",
        phase: "Production Build",
        start: "2026-05-01",
        end: "2026-10-13",
        owner: "All Team Members",
        status: "Open",
        notes: "Final Build & Launch (October 13, 2026)."
      },
      {
        id: "SCH-004",
        task: "Design Development (Stage 3 Detailed Design)",
        phase: "Design Development",
        start: "2026-01-22",
        end: "2026-02-28",
        owner: "Architecture / Engineering",
        status: "Completed",
        notes: "Complete Stage 3 Detailed Design by end of Feb."
      },
      {
        id: "SCH-005",
        task: "QS Costing Update",
        phase: "Costing",
        start: "2026-02-04",
        end: "2026-02-16",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Intermediate QS costing review."
      },
      {
        id: "SCH-006",
        task: "Raft Construction",
        phase: "Construction",
        start: "2026-05-01",
        end: "2026-05-14",
        owner: "Yanga Mqhatu",
        status: "Completed",
        notes: "Raft construction must immediately precede wall erection."
      }
    ],
    tags: ["Columns", "Composite", "Thermal-Bridging"]
  },
  {
    meeting: {
      title: "PM Coordination Meeting",
      date: "2026-03-17",
      time: "09:59 SAST",
      location: "Online / Google Meet"
    },
    metadata: {
      projectId: "WIMBERLEY-PROT-1",
      meetingId: "MTG-005",
      facilitator: "Camilo Mogni",
      status: "Approved"
    },
    participants: [
      "Camilo Mogni", "Nicole Vivier", "Dwayne Jacobs", "Yanga Mqhatu", "Stefan Pienaar", "Stacey Farrant", "Joshua Nel"
    ],
    decisions: [
      {
        id: "DEC-009",
        decision: "To address this, the team agreed to formalize a dedicated architectural coordination stage moving forward.",
        approver: "Project Team",
        date: "2026-03-17",
        status: "Active",
        category: "Architecture & Concept",
        dependsOn: ["DEC-008"]
      },
      {
        id: "DEC-010",
        decision: "The team agreed to formalize an architectural coordination stage (including MEP and structure) immediately following the receipt of the structural final design.",
        approver: "Project Team",
        date: "2026-03-17",
        status: "Active",
        category: "Engineering & Structure",
        dependsOn: ["DEC-009"]
      }
    ],
    actionItems: [
      {
        id: "ACT-026",
        description: "Structural Model Handover: Stacey Farrant to issue the accurate structural final design model to the team on March 18th.",
        assignee: "Stacey Farrant",
        deadline: "2026-03-18",
        status: "Done"
      },
      {
        id: "ACT-027",
        description: "Architectural Overlay & Issuance: Joshua Nel to overlay the structural model, ensure alignment, and circulate the technical drawing set internally.",
        assignee: "Joshua Nel",
        deadline: "2026-03-24",
        status: "Done"
      },
      {
        id: "ACT-028",
        description: "Production & Construction Planning: Yanga Mqhatu and Dwayne Jacobs to meet on Thursday to discuss all planning related to production sequencing and site facilities.",
        assignee: "Yanga Mqhatu & Dwayne Jacobs",
        deadline: "2026-03-24",
        status: "Done"
      },
      {
        id: "ACT-029",
        description: "Deliverables Clarification: Joshua and Engineering to define a clear schedule of deliverables regarding shared detailing responsibilities.",
        assignee: "Joshua Nel & Engineering",
        deadline: "2026-03-24",
        status: "Done"
      },
      {
        id: "ACT-030",
        description: "Account Access: Joshua to follow up with Junior to send Camilo Mogni the access details for the shared central developments account.",
        assignee: "Joshua Nel",
        deadline: "2026-03-24",
        status: "Done"
      },
      {
        id: "ACT-031",
        description: "Next Meeting Preparation: Yanga to present the detailed planning on production, site facilities, and detailed costing at the next PM meeting.",
        assignee: "Yanga Mqhatu",
        deadline: "2026-03-24",
        status: "Done"
      },
      {
        id: "ACT-032",
        description: "Stacey Farrant: Save calculation sheets and relevant documentation to the 'Wimberley folder' on Google Drive.",
        assignee: "Stacey Farrant",
        deadline: "2026-03-24",
        status: "Done"
      },
      {
        id: "ACT-033",
        description: "Project Team: Hold a coordination meeting on or shortly after April 2nd, once structural documentation is finalized.",
        assignee: "All Team Members",
        deadline: "2026-03-24",
        status: "Done"
      },
      {
        id: "ACT-034",
        description: "Project Team: Schedule an early meeting with Dwayne to discuss construction sequencing.",
        assignee: "All Team Members",
        deadline: "2026-03-24",
        status: "Done"
      }
    ],
    risks: [],
    metrics: {
      bpi: 0.97,
      spi: 0.92,
      progress: 25
    },
    schedule: [
      {
        id: "SCH-001",
        task: "Prototype 1 (SA Factory / Test Yard)",
        phase: "Prototyping Strategy",
        start: "2026-01-28",
        end: "2026-02-28",
        owner: "All Team Members",
        status: "Completed",
        notes: "Focus on production process, cutting, assembly, and materials."
      },
      {
        id: "SCH-002",
        task: "Mock Model 2 (US Site)",
        phase: "Prototyping Strategy",
        start: "2026-03-11",
        end: "2026-04-07",
        owner: "All Team Members",
        status: "Completed",
        notes: "US Supply Chain, local trades, assembly test."
      },
      {
        id: "SCH-003",
        task: "Model Home Wimberley",
        phase: "Production Build",
        start: "2026-05-01",
        end: "2026-10-13",
        owner: "All Team Members",
        status: "Open",
        notes: "Final Build & Launch (October 13, 2026)."
      },
      {
        id: "SCH-004",
        task: "Design Development (Stage 3 Detailed Design)",
        phase: "Design Development",
        start: "2026-01-22",
        end: "2026-02-28",
        owner: "Architecture / Engineering",
        status: "Completed",
        notes: "Complete Stage 3 Detailed Design by end of Feb."
      },
      {
        id: "SCH-005",
        task: "QS Costing Update",
        phase: "Costing",
        start: "2026-02-04",
        end: "2026-02-16",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Intermediate QS costing review."
      },
      {
        id: "SCH-006",
        task: "Raft Construction",
        phase: "Construction",
        start: "2026-05-01",
        end: "2026-05-14",
        owner: "Yanga Mqhatu",
        status: "Completed",
        notes: "Raft construction must immediately precede wall erection."
      },
      {
        id: "SCH-007",
        task: "Costing Deadline (Prelim Citra System)",
        phase: "Costing",
        start: "2026-03-17",
        end: "2026-04-07",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Prelim costing deadline shifted to April 7 due to drawing delays."
      }
    ],
    tags: ["Coordination", "Overlay", "Deliverables"]
  },
  {
    meeting: {
      title: "Prototype 1 USA - Structural Design",
      date: "2026-03-24",
      time: "08:59 SAST",
      location: "Online / Google Meet"
    },
    metadata: {
      projectId: "WIMBERLEY-PROT-1",
      meetingId: "MTG-006",
      facilitator: "Camilo Mogni",
      status: "Approved"
    },
    participants: ["Camilo Mogni", "Nicole Vivier", "Dwayne Jacobs", "Yanga Mqhatu", "Stefan Pienaar", "Adrian Kelly", "Joshua Nel"],
    decisions: [
      {
        id: "DEC-011",
        decision: "The team highlighted the need for improved coordination, especially regarding MEP integration, and agreed to hold a coordination meeting after the April 2nd submission.",
        approver: "Project Team",
        date: "2026-03-24",
        status: "Active",
        category: "Timeline & Scheduling",
        dependsOn: ["DEC-010"]
      },
      {
        id: "DEC-012",
        decision: "The drafting unit (led by Lindani) is compiling a list of these challenges to review with Adrian.",
        approver: "Drafting Unit",
        date: "2026-03-24",
        status: "Active",
        category: "Engineering & Structure",
        dependsOn: ["DEC-003"]
      }
    ],
    actionItems: [
      {
        id: "ACT-035",
        description: "Dwayne & Yanga: Push the Architects and Engineers to hold their technical coordination meeting between April 2nd and April 7th.",
        assignee: "Dwayne Jacobs & Yanga Mqhatu",
        deadline: "2026-03-31",
        status: "Done"
      },
      {
        id: "ACT-036",
        description: "Yanga: Finalize the detailed feedback on the revised costing for early April.",
        assignee: "Yanga Mqhatu",
        deadline: "2026-03-31",
        status: "Done"
      },
      {
        id: "ACT-037",
        description: "Team: Develop a formal Quality Control procedure defining liabilities between the factory and the site.",
        assignee: "All Team Members",
        deadline: "2026-03-31",
        status: "Done"
      },
      {
        id: "ACT-038",
        description: "Dwayne & Yanga: Initiate early discussions with Engineering regarding the handover of assembly/erection drawings.",
        assignee: "Dwayne Jacobs & Yanga Mqhatu",
        deadline: "2026-03-31",
        status: "Done"
      },
      {
        id: "ACT-039",
        description: "Drafting Unit (Lindani): Compile a list of challenges with the CPP tool and review them with Adrian.",
        assignee: "Lindani",
        deadline: "2026-03-24",
        status: "Done"
      }
    ],
    risks: [],
    metrics: {
      bpi: 0.96,
      spi: 0.91,
      progress: 30
    },
    schedule: [
      {
        id: "SCH-001",
        task: "Prototype 1 (SA Factory / Test Yard)",
        phase: "Prototyping Strategy",
        start: "2026-01-28",
        end: "2026-02-28",
        owner: "All Team Members",
        status: "Completed",
        notes: "Focus on production process, cutting, assembly, and materials."
      },
      {
        id: "SCH-002",
        task: "Mock Model 2 (US Site)",
        phase: "Prototyping Strategy",
        start: "2026-03-11",
        end: "2026-04-07",
        owner: "All Team Members",
        status: "Completed",
        notes: "US Supply Chain, local trades, assembly test."
      },
      {
        id: "SCH-003",
        task: "Model Home Wimberley",
        phase: "Production Build",
        start: "2026-05-01",
        end: "2026-10-13",
        owner: "All Team Members",
        status: "Open",
        notes: "Final Build & Launch (October 13, 2026)."
      },
      {
        id: "SCH-004",
        task: "Design Development (Stage 3 Detailed Design)",
        phase: "Design Development",
        start: "2026-01-22",
        end: "2026-02-28",
        owner: "Architecture / Engineering",
        status: "Completed",
        notes: "Complete Stage 3 Detailed Design by end of Feb."
      },
      {
        id: "SCH-005",
        task: "QS Costing Update",
        phase: "Costing",
        start: "2026-02-04",
        end: "2026-02-16",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Intermediate QS costing review."
      },
      {
        id: "SCH-006",
        task: "Raft Construction",
        phase: "Construction",
        start: "2026-05-01",
        end: "2026-05-14",
        owner: "Yanga Mqhatu",
        status: "Completed",
        notes: "Raft construction must immediately precede wall erection."
      },
      {
        id: "SCH-007",
        task: "Costing Deadline (Prelim Citra System)",
        phase: "Costing",
        start: "2026-03-17",
        end: "2026-04-07",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Prelim costing deadline shifted to April 7 due to drawing delays."
      },
      {
        id: "SCH-008",
        task: "Structural Documentation Finalization",
        phase: "Engineering",
        start: "2026-03-24",
        end: "2026-04-02",
        owner: "Stacey Farrant",
        status: "Completed",
        notes: "Finalize foundation and wall details."
      }
    ],
    tags: ["MEP", "CPP-Tool", "QC"]
  },
  {
    meeting: {
      title: "Production & Construction Planning",
      date: "2026-03-24",
      time: "12:00 SAST",
      location: "Online / Google Meet"
    },
    metadata: {
      projectId: "WIMBERLEY-PROT-1",
      meetingId: "MTG-007",
      facilitator: "Camilo Mogni",
      status: "Approved"
    },
    participants: ["Camilo Mogni", "Nicole Vivier", "Dwayne Jacobs", "Yanga Mqhatu", "Stacey Farrant", "Adrien Gesulfo"],
    decisions: [
      {
        id: "DEC-013",
        decision: "The current team structure will remain 'as is' until new resources (three expected additions to Yanga's team) are onboarded, at which point projects will be re-allocated.",
        approver: "Yanga Mqhatu",
        date: "2026-03-24",
        status: "Active",
        category: "Engineering & Structure",
        dependsOn: []
      }
    ],
    actionItems: [
      {
        id: "ACT-040",
        description: "Wall Deadline Follow-up: Check in with the wall modeling team to review progress and ensure deadlines are met.",
        assignee: "Adrien Gesulfo",
        deadline: "2026-04-01",
        status: "Done"
      }
    ],
    risks: [],
    metrics: {
      bpi: 0.95,
      spi: 0.90,
      progress: 32
    },
    schedule: [
      {
        id: "SCH-001",
        task: "Prototype 1 (SA Factory / Test Yard)",
        phase: "Prototyping Strategy",
        start: "2026-01-28",
        end: "2026-02-28",
        owner: "All Team Members",
        status: "Completed",
        notes: "Focus on production process, cutting, assembly, and materials."
      },
      {
        id: "SCH-002",
        task: "Mock Model 2 (US Site)",
        phase: "Prototyping Strategy",
        start: "2026-03-11",
        end: "2026-04-07",
        owner: "All Team Members",
        status: "Completed",
        notes: "US Supply Chain, local trades, assembly test."
      },
      {
        id: "SCH-003",
        task: "Model Home Wimberley",
        phase: "Production Build",
        start: "2026-05-01",
        end: "2026-10-13",
        owner: "All Team Members",
        status: "Open",
        notes: "Final Build & Launch (October 13, 2026)."
      },
      {
        id: "SCH-004",
        task: "Design Development (Stage 3 Detailed Design)",
        phase: "Design Development",
        start: "2026-01-22",
        end: "2026-02-28",
        owner: "Architecture / Engineering",
        status: "Completed",
        notes: "Complete Stage 3 Detailed Design by end of Feb."
      },
      {
        id: "SCH-005",
        task: "QS Costing Update",
        phase: "Costing",
        start: "2026-02-04",
        end: "2026-02-16",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Intermediate QS costing review."
      },
      {
        id: "SCH-006",
        task: "Raft Construction",
        phase: "Construction",
        start: "2026-05-01",
        end: "2026-05-14",
        owner: "Yanga Mqhatu",
        status: "Completed",
        notes: "Raft construction must immediately precede wall erection."
      },
      {
        id: "SCH-007",
        task: "Costing Deadline (Prelim Citra System)",
        phase: "Costing",
        start: "2026-03-17",
        end: "2026-04-07",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Prelim costing deadline shifted to April 7 due to drawing delays."
      },
      {
        id: "SCH-008",
        task: "Structural Documentation Finalization",
        phase: "Engineering",
        start: "2026-03-24",
        end: "2026-04-02",
        owner: "Stacey Farrant",
        status: "Completed",
        notes: "Finalize foundation and wall details."
      }
    ],
    tags: ["Resource-Planning", "Wall-Modeling"]
  },
  {
    meeting: {
      title: "CVT Tool Workshop Outcome",
      date: "2026-03-31",
      time: "11:28 SAST",
      location: "Online / Google Meet"
    },
    metadata: {
      projectId: "WIMBERLEY-PROT-1",
      meetingId: "MTG-008",
      facilitator: "Camilo Mogni",
      status: "Approved"
    },
    participants: ["Camilo Mogni", "Adrien Gesulfo", "Kirsten Wall", "Stefan Pienaar"],
    decisions: [
      {
        id: "DEC-014",
        decision: "The team agreed to a strict benchmarking exercise to transition QS processes entirely to Revit-derived data, ensuring the high precision required for the industrial production phase.",
        approver: "Camilo Mogni",
        date: "2026-03-31",
        status: "Active",
        category: "Costing & Budget",
        dependsOn: ["DEC-007"]
      },
      {
        id: "DEC-015",
        decision: "QS data extraction will immediately transition away from manual PDF takeoffs. The standard practice will be to generate quantity schedules directly from the Revit model.",
        approver: "Project Team",
        date: "2026-03-31",
        status: "Active",
        category: "Costing & Budget",
        dependsOn: ["DEC-014"]
      },
      {
        id: "DEC-016",
        decision: "A benchmarking exercise will be conducted to validate the new workflow. Kirsten will compare the legacy manual Bill of Quantities (BoQ) against the new Revit-extracted quantities.",
        approver: "Camilo Mogni",
        date: "2026-03-31",
        status: "Active",
        category: "Costing & Budget",
        dependsOn: ["DEC-014"]
      }
    ],
    actionItems: [
      {
        id: "ACT-041",
        description: "QS Benchmarking Exercise: Assign Kirsten to compare manual BoQ numbers with extracted Revit model quantities.",
        assignee: "Camilo Mogni",
        deadline: "2026-04-01",
        status: "Done"
      }
    ],
    risks: [],
    metrics: {
      bpi: 0.95,
      spi: 0.89,
      progress: 38
    },
    schedule: [
      {
        id: "SCH-001",
        task: "Prototype 1 (SA Factory / Test Yard)",
        phase: "Prototyping Strategy",
        start: "2026-01-28",
        end: "2026-02-28",
        owner: "All Team Members",
        status: "Completed",
        notes: "Focus on production process, cutting, assembly, and materials."
      },
      {
        id: "SCH-002",
        task: "Mock Model 2 (US Site)",
        phase: "Prototyping Strategy",
        start: "2026-03-11",
        end: "2026-04-07",
        owner: "All Team Members",
        status: "Completed",
        notes: "US Supply Chain, local trades, assembly test."
      },
      {
        id: "SCH-003",
        task: "Model Home Wimberley",
        phase: "Production Build",
        start: "2026-05-01",
        end: "2026-10-13",
        owner: "All Team Members",
        status: "Open",
        notes: "Final Build & Launch (October 13, 2026)."
      },
      {
        id: "SCH-004",
        task: "Design Development (Stage 3 Detailed Design)",
        phase: "Design Development",
        start: "2026-01-22",
        end: "2026-02-28",
        owner: "Architecture / Engineering",
        status: "Completed",
        notes: "Complete Stage 3 Detailed Design by end of Feb."
      },
      {
        id: "SCH-005",
        task: "QS Costing Update",
        phase: "Costing",
        start: "2026-02-04",
        end: "2026-02-16",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Intermediate QS costing review."
      },
      {
        id: "SCH-006",
        task: "Raft Construction",
        phase: "Construction",
        start: "2026-05-01",
        end: "2026-05-14",
        owner: "Yanga Mqhatu",
        status: "Completed",
        notes: "Raft construction must immediately precede wall erection."
      },
      {
        id: "SCH-007",
        task: "Costing Deadline (Prelim Citra System)",
        phase: "Costing",
        start: "2026-03-17",
        end: "2026-04-07",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Prelim costing deadline shifted to April 7 due to drawing delays."
      },
      {
        id: "SCH-008",
        task: "Structural Documentation Finalization",
        phase: "Engineering",
        start: "2026-03-24",
        end: "2026-04-02",
        owner: "Stacey Farrant",
        status: "Completed",
        notes: "Finalize foundation and wall details."
      },
      {
        id: "SCH-009",
        task: "Adrien South Africa Travel",
        phase: "Support",
        start: "2026-04-15",
        end: "2026-06-15",
        owner: "Adrien Gesulfo",
        status: "Completed",
        notes: "Provide physical oversight for US and EOT prototype production."
      },
      {
        id: "SCH-010",
        task: "EOT Prototype (Engineers)",
        phase: "Prototyping Strategy",
        start: "2026-04-10",
        end: "2026-04-22",
        owner: "Engineering Team",
        status: "Completed",
        notes: "Engineers work on the first prototype."
      },
      {
        id: "SCH-011",
        task: "EOT Prototype Final Design",
        phase: "Engineering",
        start: "2026-04-23",
        end: "2026-04-24",
        owner: "Engineering Team",
        status: "Completed",
        notes: "Final design due April 24."
      },
      {
        id: "SCH-012",
        task: "EOT Production Documentation",
        phase: "Engineering",
        start: "2026-04-25",
        end: "2026-05-15",
        owner: "Engineering Team",
        status: "In Progress",
        notes: "Slated for May 15 release."
      },
      {
        id: "SCH-013",
        task: "EOT Production Model Release",
        phase: "Production",
        start: "2026-05-16",
        end: "2026-06-30",
        owner: "Engineering Team",
        status: "Open",
        notes: "Expected in June."
      }
    ],
    tags: ["CVT-Tool", "QS", "Revit-Data"]
  },
  {
    meeting: {
      title: "Production & Manufacturing Alignment",
      date: "2026-04-01",
      time: "13:29 SAST",
      location: "Online / Google Meet"
    },
    metadata: {
      projectId: "WIMBERLEY-PROT-1",
      meetingId: "MTG-009",
      facilitator: "Camilo Mogni",
      status: "Approved"
    },
    participants: ["Camilo Mogni", "Kirsten Wall", "Yanga Mqhatu", "Dwayne Jacobs", "Adrien Gesulfo"],
    decisions: [
      {
        id: "DEC-017",
        decision: "The CPP tool will be utilized exclusively by the production unit, not by architecture or structural engineering.",
        approver: "Project Team",
        date: "2026-04-01",
        status: "Active",
        category: "Engineering & Structure",
        dependsOn: ["DEC-012"]
      },
      {
        id: "DEC-018",
        decision: "The construction workflow mandates that the concrete structure must be completely cast and adequately cured (up to 21 days for stripping) before panel erection begins. Concrete strength (MPA) may be evaluated later to expedite this.",
        approver: "Jacques Kruger / Dwayne Jacobs",
        date: "2026-04-01",
        status: "Active",
        category: "Production",
        dependsOn: ["DEC-006"]
      },
      {
        id: "DEC-019",
        decision: "The production workflow will enforce two strict sign-off gates: Gate 1 (Model Freeze) and Gate 2 (Production Sign-off).",
        approver: "Camilo Mogni",
        date: "2026-04-01",
        status: "Active",
        category: "Production",
        dependsOn: ["DEC-017"]
      }
    ],
    actionItems: [
      {
        id: "ACT-042",
        description: "Model Progress Updates: Keep PM updated on the wall modeling progress with Kirsten and the engineering team.",
        assignee: "Adrien Gesulfo",
        deadline: "2026-04-07",
        status: "Done"
      },
      {
        id: "ACT-043",
        description: "Roof Setup Workshop: Initiate the new Revit setup and conduct a workshop for the roof development.",
        assignee: "Adrien Gesulfo",
        deadline: "2026-04-07",
        status: "Done"
      },
      {
        id: "ACT-044",
        description: "Publish Confluence Wiki: Complete and publish the centralized wiki page containing manuals, videos, and workflow guides to align the factory team.",
        assignee: "Adrien Gesulfo",
        deadline: "2026-04-07",
        status: "Done"
      }
    ],
    risks: [],
    metrics: {
      bpi: 0.94,
      spi: 0.88,
      progress: 45
    },
    schedule: [
      {
        id: "SCH-001",
        task: "Prototype 1 (SA Factory / Test Yard)",
        phase: "Prototyping Strategy",
        start: "2026-01-28",
        end: "2026-02-28",
        owner: "All Team Members",
        status: "Completed",
        notes: "Focus on production process, cutting, assembly, and materials."
      },
      {
        id: "SCH-002",
        task: "Mock Model 2 (US Site)",
        phase: "Prototyping Strategy",
        start: "2026-03-11",
        end: "2026-04-07",
        owner: "All Team Members",
        status: "Completed",
        notes: "US Supply Chain, local trades, assembly test."
      },
      {
        id: "SCH-003",
        task: "Model Home Wimberley",
        phase: "Production Build",
        start: "2026-05-01",
        end: "2026-10-13",
        owner: "All Team Members",
        status: "Open",
        notes: "Final Build & Launch (October 13, 2026)."
      },
      {
        id: "SCH-004",
        task: "Design Development (Stage 3 Detailed Design)",
        phase: "Design Development",
        start: "2026-01-22",
        end: "2026-02-28",
        owner: "Architecture / Engineering",
        status: "Completed",
        notes: "Complete Stage 3 Detailed Design by end of Feb."
      },
      {
        id: "SCH-005",
        task: "QS Costing Update",
        phase: "Costing",
        start: "2026-02-04",
        end: "2026-02-16",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Intermediate QS costing review."
      },
      {
        id: "SCH-006",
        task: "Raft Construction",
        phase: "Construction",
        start: "2026-05-01",
        end: "2026-05-14",
        owner: "Yanga Mqhatu",
        status: "Completed",
        notes: "Raft construction must immediately precede wall erection."
      },
      {
        id: "SCH-007",
        task: "Costing Deadline (Prelim Citra System)",
        phase: "Costing",
        start: "2026-03-17",
        end: "2026-04-07",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Prelim costing deadline shifted to April 7 due to drawing delays."
      },
      {
        id: "SCH-008",
        task: "Structural Documentation Finalization",
        phase: "Engineering",
        start: "2026-03-24",
        end: "2026-04-02",
        owner: "Stacey Farrant",
        status: "Completed",
        notes: "Finalize foundation and wall details."
      },
      {
        id: "SCH-009",
        task: "Adrien South Africa Travel",
        phase: "Support",
        start: "2026-04-15",
        end: "2026-06-15",
        owner: "Adrien Gesulfo",
        status: "Completed",
        notes: "Provide physical oversight for US and EOT prototype production."
      },
      {
        id: "SCH-010",
        task: "EOT Prototype (Engineers)",
        phase: "Prototyping Strategy",
        start: "2026-04-10",
        end: "2026-04-22",
        owner: "Engineering Team",
        status: "Completed",
        notes: "Engineers work on the first prototype."
      },
      {
        id: "SCH-011",
        task: "EOT Prototype Final Design",
        phase: "Engineering",
        start: "2026-04-23",
        end: "2026-04-24",
        owner: "Engineering Team",
        status: "Completed",
        notes: "Final design due April 24."
      },
      {
        id: "SCH-012",
        task: "EOT Production Documentation",
        phase: "Engineering",
        start: "2026-04-25",
        end: "2026-05-15",
        owner: "Engineering Team",
        status: "In Progress",
        notes: "Slated for May 15 release."
      },
      {
        id: "SCH-013",
        task: "EOT Production Model Release",
        phase: "Production",
        start: "2026-05-16",
        end: "2026-06-30",
        owner: "Engineering Team",
        status: "Open",
        notes: "Expected in June."
      },
      {
        id: "SCH-014",
        task: "Gate 1: Production Model Coordination & Sign-off",
        phase: "Production",
        start: "2026-04-16",
        end: "2026-05-07",
        owner: "Project Team",
        status: "Open",
        notes: "Coordinated model sign-off."
      },
      {
        id: "SCH-015",
        task: "Gate 2: Erection/Assembly Drawings & Cutting Schedules Sign-off",
        phase: "Production",
        start: "2026-05-08",
        end: "2026-06-30",
        owner: "Project Team",
        status: "Open",
        notes: "Point of no return before table manufacturing."
      }
    ],
    tags: ["Sign-off-Gates", "Curing-Time", "Confluence-Wiki"]
  },
  {
    meeting: {
      title: "PM Coordination & Update Meeting",
      date: "2026-04-07",
      time: "09:59 SAST",
      location: "Online / Google Meet"
    },
    metadata: {
      projectId: "WIMBERLEY-PROT-1",
      meetingId: "MTG-010",
      facilitator: "Camilo Mogni",
      status: "Approved"
    },
    participants: ["Camilo Mogni", "Nicole Vivier", "Yanga Mqhatu", "Stacey Farrant", "Stefan Pienaar", "Adrian Kelly", "Joshua Nel"],
    decisions: [
      {
        id: "DEC-020",
        decision: "The official Design Freeze is set for April 15, 2026. All documentation must be submitted as a consolidated package on this date.",
        approver: "Camilo Mogni",
        date: "2026-04-07",
        status: "Active",
        category: "Timeline & Scheduling",
        dependsOn: ["DEC-011"]
      },
      {
        id: "DEC-021",
        decision: "The structural team will issue traditional construction drawings today (April 7) and the specific Citra system construction/production details next week (April 14).",
        approver: "Stacey Farrant",
        date: "2026-04-07",
        status: "Active",
        category: "Timeline & Scheduling",
        dependsOn: []
      },
      {
        id: "DEC-022",
        decision: "The high-level construction and production schedule was approved, targeting practical completion by the end of July.",
        approver: "Project Team",
        date: "2026-04-07",
        status: "Active",
        category: "Timeline & Scheduling",
        dependsOn: ["DEC-019"]
      }
    ],
    actionItems: [
      {
        id: "ACT-045",
        description: "Issue Structural Details: Release conventional structural information and required sketches.",
        assignee: "Stacey Farrant",
        deadline: "2026-04-07",
        status: "Done"
      },
      {
        id: "ACT-046",
        description: "Revise Project Program: Update the overall schedule to fix misalignments, adjust line items 29/30, and add the two new sign-off gates.",
        assignee: "Camilo Mogni",
        deadline: "2026-04-07",
        status: "Done"
      },
      {
        id: "ACT-047",
        description: "Update R&D/Mfg Section: Correct the production and manufacturing elements within the project schedule based on Kirsten's workflow document.",
        assignee: "Camilo Mogni",
        deadline: "2026-04-07",
        status: "Done"
      },
      {
        id: "ACT-048",
        description: "Coordinate Drafting Roles: Speak to Lindani and Pukazani regarding the structural drafting roles.",
        assignee: "Nicole Vivier",
        deadline: "2026-04-07",
        status: "Done"
      },
      {
        id: "ACT-049",
        description: "Schedule Program Review: Organize a 50-minute session for the team to verify and formally agree to the updated project program alignment.",
        assignee: "Nicole Vivier",
        deadline: "2026-04-07",
        status: "Done"
      },
      {
        id: "ACT-050",
        description: "Draft Construction Schedule: Create a separate, detailed construction schedule for internal team reference.",
        assignee: "All Team Members",
        deadline: "2026-04-07",
        status: "Done"
      }
    ],
    risks: [],
    metrics: {
      bpi: 0.93,
      spi: 0.86,
      progress: 52
    },
    schedule: [
      {
        id: "SCH-001",
        task: "Prototype 1 (SA Factory / Test Yard)",
        phase: "Prototyping Strategy",
        start: "2026-01-28",
        end: "2026-02-28",
        owner: "All Team Members",
        status: "Completed",
        notes: "Focus on production process, cutting, assembly, and materials."
      },
      {
        id: "SCH-002",
        task: "Mock Model 2 (US Site)",
        phase: "Prototyping Strategy",
        start: "2026-03-11",
        end: "2026-04-07",
        owner: "All Team Members",
        status: "Completed",
        notes: "US Supply Chain, local trades, assembly test."
      },
      {
        id: "SCH-003",
        task: "Model Home Wimberley",
        phase: "Production Build",
        start: "2026-05-01",
        end: "2026-10-13",
        owner: "All Team Members",
        status: "Open",
        notes: "Final Build & Launch (October 13, 2026)."
      },
      {
        id: "SCH-004",
        task: "Design Development (Stage 3 Detailed Design)",
        phase: "Design Development",
        start: "2026-01-22",
        end: "2026-02-28",
        owner: "Architecture / Engineering",
        status: "Completed",
        notes: "Complete Stage 3 Detailed Design by end of Feb."
      },
      {
        id: "SCH-005",
        task: "QS Costing Update",
        phase: "Costing",
        start: "2026-02-04",
        end: "2026-02-16",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Intermediate QS costing review."
      },
      {
        id: "SCH-006",
        task: "Raft Construction",
        phase: "Construction",
        start: "2026-05-01",
        end: "2026-05-14",
        owner: "Yanga Mqhatu",
        status: "Completed",
        notes: "Raft construction must immediately precede wall erection."
      },
      {
        id: "SCH-007",
        task: "Costing Deadline (Prelim Citra System)",
        phase: "Costing",
        start: "2026-03-17",
        end: "2026-04-07",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Prelim costing deadline shifted to April 7 due to drawing delays."
      },
      {
        id: "SCH-008",
        task: "Structural Documentation Finalization",
        phase: "Engineering",
        start: "2026-03-24",
        end: "2026-04-02",
        owner: "Stacey Farrant",
        status: "Completed",
        notes: "Finalize foundation and wall details."
      },
      {
        id: "SCH-009",
        task: "Adrien South Africa Travel",
        phase: "Support",
        start: "2026-04-15",
        end: "2026-06-15",
        owner: "Adrien Gesulfo",
        status: "Completed",
        notes: "Provide physical oversight for US and EOT prototype production."
      },
      {
        id: "SCH-010",
        task: "EOT Prototype (Engineers)",
        phase: "Prototyping Strategy",
        start: "2026-04-10",
        end: "2026-04-22",
        owner: "Engineering Team",
        status: "Completed",
        notes: "Engineers work on the first prototype."
      },
      {
        id: "SCH-011",
        task: "EOT Prototype Final Design",
        phase: "Engineering",
        start: "2026-04-23",
        end: "2026-04-24",
        owner: "Engineering Team",
        status: "Completed",
        notes: "Final design due April 24."
      },
      {
        id: "SCH-012",
        task: "EOT Production Documentation",
        phase: "Engineering",
        start: "2026-04-25",
        end: "2026-05-15",
        owner: "Engineering Team",
        status: "In Progress",
        notes: "Slated for May 15 release."
      },
      {
        id: "SCH-013",
        task: "EOT Production Model Release",
        phase: "Production",
        start: "2026-05-16",
        end: "2026-06-30",
        owner: "Engineering Team",
        status: "Open",
        notes: "Expected in June."
      },
      {
        id: "SCH-014",
        task: "Gate 1: Production Model Coordination & Sign-off",
        phase: "Production",
        start: "2026-04-16",
        end: "2026-05-07",
        owner: "Project Team",
        status: "Open",
        notes: "Coordinated model sign-off."
      },
      {
        id: "SCH-015",
        task: "Gate 2: Erection/Assembly Drawings & Cutting Schedules Sign-off",
        phase: "Production",
        start: "2026-05-08",
        end: "2026-06-30",
        owner: "Project Team",
        status: "Open",
        notes: "Point of no return before table manufacturing."
      },
      {
        id: "SCH-016",
        task: "Official Design Freeze",
        phase: "Design Development",
        start: "2026-04-15",
        end: "2026-04-15",
        owner: "All Team Members",
        status: "Completed",
        notes: "Submit consolidated drawing package and baseline cost."
      },
      {
        id: "SCH-017",
        task: "Kirsten Wall Production Model Building",
        phase: "Production",
        start: "2026-04-16",
        end: "2026-05-07",
        owner: "Kirsten Wall",
        status: "In Progress",
        notes: "3 weeks post-freeze to build the production model."
      },
      {
        id: "SCH-018",
        task: "Panel Production (Manufacturing)",
        phase: "Production",
        start: "2026-05-08",
        end: "2026-07-07",
        owner: "Kirsten Wall",
        status: "Open",
        notes: "Approximately 4 weeks finishing early July."
      },
      {
        id: "SCH-019",
        task: "Panel Installation on Site",
        phase: "Construction",
        start: "2026-07-08",
        end: "2026-07-29",
        owner: "Reo",
        status: "Open",
        notes: "3-week panel installation phase."
      },
      {
        id: "SCH-020",
        task: "Practical Completion",
        phase: "Construction",
        start: "2026-07-31",
        end: "2026-07-31",
        owner: "Project Team",
        status: "Open",
        notes: "Targeting practical completion by end of July."
      }
    ],
    tags: ["Design-Freeze", "Master-Schedule", "Rebar-Layouts"]
  },
  {
    meeting: {
      title: "CPP3 (US Prototype) Revit Offtake",
      date: "2026-04-08",
      time: "13:29 SAST",
      location: "Online / Google Meet"
    },
    metadata: {
      projectId: "WIMBERLEY-PROT-1",
      meetingId: "MTG-011",
      facilitator: "Camilo Mogni",
      status: "Approved"
    },
    participants: ["Camilo Mogni", "Kirsten Wall", "Busisiwe Mgwenya", "Adrien Gesulfo", "Stefan Pienaar", "Lindani Seth Dube"],
    decisions: [
      {
        id: "DEC-023",
        decision: "The design freeze date for the US Prototype is officially shifted to April 15, 2026.",
        approver: "Camilo Mogni",
        date: "2026-04-08",
        status: "Active",
        category: "Timeline & Scheduling",
        dependsOn: ["DEC-020"]
      },
      {
        id: "DEC-024",
        decision: "Kirsten Wall will lead the production department in creating assembly and erection drawings for the US prototype.",
        approver: "Kirsten Wall",
        date: "2026-04-08",
        status: "Active",
        category: "Production",
        dependsOn: ["DEC-017"]
      },
      {
        id: "DEC-025",
        decision: "The project will formally test automated BIM quantity extractions (via Revit/Autodesk) against traditional QS methods to establish a new costing workflow template.",
        approver: "Stefan Pienaar / Camilo Mogni",
        date: "2026-04-08",
        status: "Active",
        category: "Costing & Budget",
        dependsOn: ["DEC-016"]
      }
    ],
    actionItems: [
      {
        id: "ACT-051",
        description: "Resolve Project Access: Fix email access code routing to allow Camilo into deleted Google group projects.",
        assignee: "Busisiwe Mgwenya",
        deadline: "ASAP",
        status: "Pending"
      },
      {
        id: "ACT-052",
        description: "Update Schedule: Update project documentation to reflect the new April 15th design freeze date.",
        assignee: "Camilo Mogni",
        deadline: "ASAP",
        status: "Pending"
      },
      {
        id: "ACT-053",
        description: "Test Autodesk Build: Investigate the Autodesk Build 550 cost management feature to evaluate integration with BIM models.",
        assignee: "Busisiwe Mgwenya",
        deadline: "Next 2-3 Weeks",
        status: "Pending"
      },
      {
        id: "ACT-054",
        description: "Provide QS Metrics: Provide specific details on the key values and metrics required from the BIM model for quantity comparison.",
        assignee: "Stefan Pienaar",
        deadline: "TBD",
        status: "Pending"
      },
      {
        id: "ACT-055",
        description: "Share Project Data: Export and share quantified project data (EOT, US prototype) from the CCS software in a readable format for benchmarking.",
        assignee: "Stefan Pienaar",
        deadline: "TBD",
        status: "Pending"
      },
      {
        id: "ACT-056",
        description: "Share Cost Buildup: Share detailed cost rate buildup information (material/labor costs for EPS and webs).",
        assignee: "Stefan Pienaar",
        deadline: "TBD",
        status: "Pending"
      }
    ],
    risks: [
      {
        id: "RSK-013",
        description: "Data Trust/Accuracy: The QS team cannot rely on automated BIM volumes without proof of accuracy against real-world production metrics.",
        probability: 3,
        impact: 3,
        owner: "Stefan Pienaar",
        mitigation: "Stefan will provide past project data (EOT and US Prototype) and detailed rate buildups so the BIM team can fine-tune extraction templates.",
        status: "Open"
      }
    ],
    metrics: {
      bpi: 0.92,
      spi: 0.85,
      progress: 60
    },
    schedule: [
      {
        id: "SCH-001",
        task: "Prototype 1 (SA Factory / Test Yard)",
        phase: "Prototyping Strategy",
        start: "2026-01-28",
        end: "2026-02-28",
        owner: "All Team Members",
        status: "Completed",
        notes: "Focus on production process, cutting, assembly, and materials."
      },
      {
        id: "SCH-002",
        task: "Mock Model 2 (US Site)",
        phase: "Prototyping Strategy",
        start: "2026-03-11",
        end: "2026-04-07",
        owner: "All Team Members",
        status: "Completed",
        notes: "US Supply Chain, local trades, assembly test."
      },
      {
        id: "SCH-003",
        task: "Model Home Wimberley",
        phase: "Production Build",
        start: "2026-05-01",
        end: "2026-10-13",
        owner: "All Team Members",
        status: "Open",
        notes: "Final Build & Launch (October 13, 2026)."
      },
      {
        id: "SCH-004",
        task: "Design Development (Stage 3 Detailed Design)",
        phase: "Design Development",
        start: "2026-01-22",
        end: "2026-02-28",
        owner: "Architecture / Engineering",
        status: "Completed",
        notes: "Complete Stage 3 Detailed Design by end of Feb."
      },
      {
        id: "SCH-005",
        task: "QS Costing Update",
        phase: "Costing",
        start: "2026-02-04",
        end: "2026-02-16",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Intermediate QS costing review."
      },
      {
        id: "SCH-006",
        task: "Raft Construction",
        phase: "Construction",
        start: "2026-05-01",
        end: "2026-05-14",
        owner: "Yanga Mqhatu",
        status: "Completed",
        notes: "Raft construction must immediately precede wall erection."
      },
      {
        id: "SCH-007",
        task: "Costing Deadline (Prelim Citra System)",
        phase: "Costing",
        start: "2026-03-17",
        end: "2026-04-07",
        owner: "Stefan Pienaar",
        status: "Completed",
        notes: "Prelim costing deadline shifted to April 7 due to drawing delays."
      },
      {
        id: "SCH-008",
        task: "Structural Documentation Finalization",
        phase: "Engineering",
        start: "2026-03-24",
        end: "2026-04-02",
        owner: "Stacey Farrant",
        status: "Completed",
        notes: "Finalize foundation and wall details."
      },
      {
        id: "SCH-009",
        task: "Adrien South Africa Travel",
        phase: "Support",
        start: "2026-04-15",
        end: "2026-06-15",
        owner: "Adrien Gesulfo",
        status: "Completed",
        notes: "Provide physical oversight for US and EOT prototype production."
      },
      {
        id: "SCH-010",
        task: "EOT Prototype (Engineers)",
        phase: "Prototyping Strategy",
        start: "2026-04-10",
        end: "2026-04-22",
        owner: "Engineering Team",
        status: "Completed",
        notes: "Engineers work on the first prototype."
      },
      {
        id: "SCH-011",
        task: "EOT Prototype Final Design",
        phase: "Engineering",
        start: "2026-04-23",
        end: "2026-04-24",
        owner: "Engineering Team",
        status: "Completed",
        notes: "Final design due April 24."
      },
      {
        id: "SCH-012",
        task: "EOT Production Documentation",
        phase: "Engineering",
        start: "2026-04-25",
        end: "2026-05-15",
        owner: "Engineering Team",
        status: "In Progress",
        notes: "Slated for May 15 release."
      },
      {
        id: "SCH-013",
        task: "EOT Production Model Release",
        phase: "Production",
        start: "2026-05-16",
        end: "2026-06-30",
        owner: "Engineering Team",
        status: "Open",
        notes: "Expected in June."
      },
      {
        id: "SCH-014",
        task: "Gate 1: Production Model Coordination & Sign-off",
        phase: "Production",
        start: "2026-04-16",
        end: "2026-05-07",
        owner: "Project Team",
        status: "Open",
        notes: "Coordinated model sign-off."
      },
      {
        id: "SCH-015",
        task: "Gate 2: Erection/Assembly Drawings & Cutting Schedules Sign-off",
        phase: "Production",
        start: "2026-05-08",
        end: "2026-06-30",
        owner: "Project Team",
        status: "Open",
        notes: "Point of no return before table manufacturing."
      },
      {
        id: "SCH-016",
        task: "Official Design Freeze",
        phase: "Design Development",
        start: "2026-04-15",
        end: "2026-04-15",
        owner: "All Team Members",
        status: "Completed",
        notes: "Submit consolidated drawing package and baseline cost."
      },
      {
        id: "SCH-017",
        task: "Kirsten Wall Production Model Building",
        phase: "Production",
        start: "2026-04-16",
        end: "2026-05-07",
        owner: "Kirsten Wall",
        status: "In Progress",
        notes: "3 weeks post-freeze to build the production model."
      },
      {
        id: "SCH-018",
        task: "Panel Production (Manufacturing)",
        phase: "Production",
        start: "2026-05-08",
        end: "2026-07-07",
        owner: "Kirsten Wall",
        status: "Open",
        notes: "Approximately 4 weeks finishing early July."
      },
      {
        id: "SCH-019",
        task: "Panel Installation on Site",
        phase: "Construction",
        start: "2026-07-08",
        end: "2026-07-29",
        owner: "Reo",
        status: "Open",
        notes: "3-week panel installation phase."
      },
      {
        id: "SCH-020",
        task: "Practical Completion",
        phase: "Construction",
        start: "2026-07-31",
        end: "2026-07-31",
        owner: "Project Team",
        status: "Open",
        notes: "Targeting practical completion by end of July."
      }
    ],
    tags: ["QS-BIM-Comparison", "Autodesk-Build", "Google-Group-Access"]
  }
];

export const PROJECT_TEAM = [
  { "id": "MEM-001", "name": "Adrian Kelly", "role": "Architect" },
  { "id": "MEM-002", "name": "Adrien Gesulfo", "role": "BIM Support / Swiss Engineering Lead" },
  { "id": "MEM-003", "name": "All Team Members", "role": "Project Stakeholders" },
  { "id": "MEM-004", "name": "Busisiwe Mgwenya", "role": "BIM Manager" },
  { "id": "MEM-005", "name": "Camilo Mogni", "role": "Project Manager / Lead" },
  { "id": "MEM-006", "name": "Cheryl Hillman", "role": "Operations / Technology" },
  { "id": "MEM-007", "name": "Daniel Mnthambala", "role": "Engineer" },
  { "id": "MEM-008", "name": "Dwayne Jacobs", "role": "Construction / Contractor" },
  { "id": "MEM-009", "name": "Etumeleng Maloma", "role": "Engineering Team" },
  { "id": "MEM-010", "name": "Jacques Kruger", "role": "Construction / Engineering" },
  { "id": "MEM-011", "name": "Joel Baur", "role": "Stakeholder / Director" },
  { "id": "MEM-012", "name": "Joshua Nel", "role": "Architect" },
  { "id": "MEM-013", "name": "Junior", "role": "External Coordinator" },
  { "id": "MEM-014", "name": "Keegan Murray", "role": "Team Member" },
  { "id": "MEM-015", "name": "Kirsten Wall", "role": "Production Department" },
  { "id": "MEM-016", "name": "Kofi", "role": "Production Team" },
  { "id": "MEM-017", "name": "Lana De Jongh", "role": "Team Member / Operations" },
  { "id": "MEM-018", "name": "Lindani", "role": "Team Member" },
  { "id": "MEM-019", "name": "Lisha Klopper", "role": "Team Member" },
  { "id": "MEM-020", "name": "Nicole Vivier", "role": "Architect / Engineer" },
  { "id": "MEM-021", "name": "Reo", "role": "Contracts Manager" },
  { "id": "MEM-022", "name": "Ryno Van Den Berg", "role": "Production Team" },
  { "id": "MEM-023", "name": "Stacey Farrant", "role": "Structural Engineer" },
  { "id": "MEM-024", "name": "Stefan Pienaar", "role": "Engineering / Design" },
  { "id": "MEM-025", "name": "Yanga Mqhatu", "role": "Production CSA / Operations" }
];
