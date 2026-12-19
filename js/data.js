// SINGLE SOURCE OF TRUTH. Edit this file to update the site AND the assistant.
export const DATA = {
  name: "Mohammad Sadiq M",
  headline: "Business Analyst for enterprise systems",
  tagline: "I turn tangled business rules and data flows into requirements teams can build, test and trust.",
  location: "Bangalore, Karnataka, India",
  email: "Mohammadsadiqm72@gmail.com",
  phone: "81235 39708",
  resume: "assets/Mohammad_Sadiq_M_Resume.pdf",
  summary: "Business Analyst with 3.5 years of experience across 2 enterprise domains (automotive and healthcare), working in Agile/Scrum teams.",
  strengths: {
    "Requirements": ["Elicitation","Business rules","BRD / FRD","User stories","Acceptance criteria","Requirements traceability"],
    "Data analysis": ["SQL","Excel","PivotTables","Data validation and reconciliation","Investigating data issues"],
    "Analysis": ["Business process management","AS-IS / TO-BE","Gap analysis","Impact analysis","Root cause analysis"],
    "Modelling & design": ["ERD","BPMN","UML","Wireframes"],
    "Integration & testing": ["REST API request/response checks","UAT support","Test scenarios","Defect tracking and retest"],
    "Delivery": ["Agile/Scrum","SDLC","Stakeholder management","Process improvement"]
  },
  tools: ["Jira","Confluence","Microsoft Excel","BPMN","UML","Lucidchart","Balsamiq","SQL","Oracle","MySQL","REST APIs","Postman","Swagger","Hoppscotch","Git","Jenkins (awareness)","Claude","Ford LLM Mach11"],
  experience: [
    { company:"Deloitte", period:"Jul 2025 – Nov 2026", points:[
      "Document requirements, business rules and business process workflows for enterprise delivery.",
      "Track and prioritise work items in Jira and Confluence to support sprint planning.",
      "Manage stakeholder engagement and clarify workflow and system questions to support process improvement and reduce rework."] },
    { company:"Accenture", period:"Aug 2022 – Oct 2024", points:[
      "Supported delivery of an enterprise healthcare project over 26 months in Agile/Scrum teams.",
      "Investigated and tracked defects and supported User Acceptance Testing (UAT).",
      "Used REST APIs and SQL to analyse system interactions and data issues."] }
  ],
  projects: [
    { id:"gslts", title:"GSLTS – Global Service Labour Time Standards", employer:"Deloitte", client:"Ford Motors, USA", domain:"Automotive",
      context:"Enterprise system that creates, controls and stores labour time standards. The data supports warranty reimbursement and dealer repair-time estimation.",
      highlights:[
        "Analysed 7 functional categories across 4 regions (NA, SA, AP, EU), including 6 translation screens for multilingual output.",
        "Documented the 5-status time-study lifecycle (Initial, Approved, Ready to Publish, Published, Deleted) and 12 vehicle qualifiers.",
        "Mapped data flow from GSLTS to 3 downstream systems (PSLTS, SERVIS II, GACES) across 12 interfaces, and assessed change impact on each.",
        "Verified 2 safeguards, the duplicate-conflict check and the labour-overlap rule, that stop conflicting time studies from publishing and prevent duplicate warranty payments.",
        "Used SQL across 5 core Oracle tables to confirm publish and extract behaviour.",
        "Contributed to root cause analysis of 3 recurring issues (password-expiry job failure, XML buffer overflow, missing downstream data) across 22 scheduled scripts and 3 environments.",
        "Supported 3 phases of user stories and UAT, and the move from legacy Oracle to Java/Spring Boot with PostgreSQL.",
        "Supported delivery and validation of 40+ application screens against business requirements."],
      outcomes:[
        "Process optimisation work that improved overall processing time by approximately 30%.",
        "Migration activities that targeted a 20%+ improvement in application responsiveness.",
        "Data quality work (duplicate and inconsistent records) contributing to an estimated 10%+ reduction.",
        "Better downstream data availability, cutting data retrieval and consumption time by approximately 15%.",
        "Email notification enhancements that reduced manual follow-up effort by approximately 25%."] },
    { id:"health", title:"Healthcare patient management and billing system", employer:"Accenture", client:"Cardinal Health, USA", domain:"Healthcare",
      context:"Healthcare IT solution to streamline patient information, doctor interactions, administration and service billing by reducing manual record maintenance and centralising patient data.",
      highlights:[
        "Gathered and analysed requirements for 4 core modules: Patient Management, Doctor Management, Administration and Service Management.",
        "Analysed AS-IS processes, found gaps in 3 areas (manual patient records, billing operations, healthcare information management) and defined TO-BE processes.",
        "Prepared and maintained the BRD and FRD, and wrote user stories with acceptance criteria.",
        "Kept requirements traceable for all 4 modules (business requirement to functional spec to test scenario) and handled changes through impact analysis.",
        "Took part in functional testing and UAT, documented defects, coordinated fixes and supported retesting.",
        "Coordinated 3 teams (business, development, QA) to keep business rules aligned across the SDLC."],
      outcomes:[] }
  ],
  education: [{ what:"B.E., Computer Science and Engineering", where:"CMR Institute of Technology, Bangalore", year:"2022" }],
  certifications: ["Deloitte AI Market Specialist – Levels 1, 2 and 3"]
};
