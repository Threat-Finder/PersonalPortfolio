export interface HardMetric {
  id: string;
  value: string;
  label: string;
  context: string;
}

export interface CommandProject {
  id: string;
  index: string;
  category: 'audits' | 'engineering';
  categoryLabel: string;
  title: string;
  subtitle: string;
  timeframe: string;
  organization: string;
  iconType: 'iso' | 'ctdisr' | 'phishing' | 'dlp' | 'barracuda' | 'tools';
  highlightMetric: string;
  highlightLabel: string;
  summary: string;
  lifecycleStages: { stage: string; detail: string }[];
  frameworks: string[];
  deliverables: string[];
}

export interface AwarenessEvent {
  id: string;
  year: string;
  headline: string;
  audience: string;
  scaleMetric: string;
  organization: string;
  summary: string;
  keyHighlights: string[];
  metrics: { label: string; value: string }[];
  visualType: 'employees' | 'ecosystem';
}

export interface RadialSkill {
  id: string;
  name: string;
  shortLabel: string;
  domain: string;
  roleTag: string;
  impactMetric: string;
  summary: string;
  linkedinHighlights: string[];
  auditedUnits?: string[];
  tools: string[];
  proofPoint: string;
  orbitColor: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  focus: string;
}

export interface ReferenceItem {
  name: string;
  role: string;
  organization: string;
  contact: string;
}

export interface MeetSlot {
  id: string;
  timePkt: string;
  utcOffsetLabel: string;
  windowLabel: string;
  recommended?: boolean;
}

export const PROFILE = {
  name: 'Muhammad Hammad Ul Hassan',
  shortName: 'Muhammad Hammad',
  role: 'GRC Cyber Security Project Manager',
  subHeadline: 'GRC Project Manager | ISO 27001 & PTA CTDISR Specialist',
  heroHeadline: 'Securing Assets. Ensuring Compliance. Driving Strategy.',
  heroSummary:
    'Cybersecurity GRC Project Manager and Senior GRC Associate at Transworld Associates Pvt Ltd. Bridging governance, regulatory compliance, financial budgeting, scoping, and technical implementation across enterprise infrastructure, Data Centers, and large-scale awareness programs.',
  location: 'Islamabad, Pakistan',
  email: 'hammadulhammad2@gmail.com',
  phone: '(+92) 343-5335571',
  linkedinUrl: 'https://www.linkedin.com/in/muhammad-hammad-ul-hassan-mughal',
  photoPath: '/assets/aistudio/Formal_white_background_bb99ce85.png',
  resumePath: '/assets/aistudio/Muhammad_Hammad_Ul_Hassan_abb5ea8f.pdf',
};

export const HARD_METRICS: HardMetric[] = [
  {
    id: 'phishing',
    value: '18% → 10%',
    label: 'Phishing Click Rate Drop',
    context: 'KnowBe4 simulations & targeted training across 1,000+ employees',
  },
  {
    id: 'external-audit',
    value: '98% (102/104)',
    label: 'External Audit Compliance',
    context: 'Eybrix 2025 audit & Risk Associates 2026 audit coordination',
  },
  {
    id: 'vuln-reduction',
    value: '-60%',
    label: 'Critical Vulnerabilities Reduced',
    context: 'Enterprise vulnerability lifecycle & 120+ inactive accounts revoked',
  },
  {
    id: 'awareness-scale',
    value: '800+ → 1,200+',
    label: 'Awareness Week Growth',
    context: 'Scaled from 800+ staff (2025) to 1,200+ ecosystem reach (2026)',
  },
];

export const COMMAND_PROJECTS: CommandProject[] = [
  {
    id: 'iso-27001-audit',
    index: '01',
    category: 'audits',
    categoryLabel: 'Compliance & Audit',
    title: 'ISO/IEC 27001:2022 Audit Readiness',
    subtitle: 'Eybrix (102/104 Controls) & Risk Associates External Audits',
    timeframe: '2025 – Present',
    organization: 'Transworld Associates Pvt Ltd',
    iconType: 'iso',
    highlightMetric: '98% Score',
    highlightLabel: '102 / 104 Controls Passed',
    summary:
      'Led Data Center audit readiness, documentation control, and internal/external ISO/IEC 27001:2022 compliance—achieving 102 out of 104 controls (~98%) with Eybrix (2025) and coordinating the 2026 External Audit with Risk Associates.',
    lifecycleStages: [
      { stage: 'Internal Scope', detail: 'Audited IT Dev, IT Enterprise, Infrastructure, ENG units, SOC, VAPT & Vendor Risk.' },
      { stage: 'Access Reviews', detail: 'Executed quarterly least-privilege Access Reviews revoking 120+ inactive accounts.' },
      { stage: 'Evidence Control', detail: 'Centralized Data Center evidence, asset classification, and risk acceptance forms.' },
      { stage: 'External Audits', detail: 'Achieved 102/104 controls in Eybrix (2025) and coordinated Risk Associates (2026).' },
    ],
    frameworks: ['ISO/IEC 27001:2022', 'Eybrix Audit', 'Risk Associates'],
    deliverables: [
      '102 / 104 controls validated (~98% compliance score) in 2025 Eybrix External Audit',
      '2026 External Audit readiness & evidence governance with Risk Associates',
      'Quarterly RBAC Access Reviews revoking 120+ inactive accounts',
    ],
  },
  {
    id: 'pta-ctdisr-audit',
    index: '02',
    category: 'audits',
    categoryLabel: 'Telecom Regulation',
    title: 'PTA CTDISR 2025 & NCERT Reporting',
    subtitle: 'Critical Telecom Infrastructure & Regulatory Readiness',
    timeframe: '2025 – Present',
    organization: 'Transworld Associates Pvt Ltd',
    iconType: 'ctdisr',
    highlightMetric: '100% Aligned',
    highlightLabel: 'CTDISR 2025 & PTA Advisories',
    summary:
      'Led CTDISR 2025 policy development, control alignment, NCERT portal reporting, and PTA cybersecurity advisory implementation across IT and engineering telecom infrastructure.',
    lifecycleStages: [
      { stage: 'Policy Architecture', detail: 'Developed CTDISR-aligned governance policies and controlled documentation.' },
      { stage: 'NCERT & PTA Sync', detail: 'Coordinated NCERT portal threat reporting and tracked PTA cybersecurity advisories.' },
      { stage: 'Engineering Audits', detail: 'Validated controls across Voice Core, LDI, CNOC, IP Planning, Video Headend & GPON.' },
    ],
    frameworks: ['PTA CTDISR 2025', 'NCERT Portal', 'SAHL GRC'],
    deliverables: [
      'CTDISR 2025 policy suite & Data Center regulatory readiness',
      'Continuous NCERT portal reporting and PTA advisory closure tracking',
      'Cybersecurity Sign-Off governance for critical telecom and IT assets',
    ],
  },
  {
    id: 'phishing-reduction',
    index: '03',
    category: 'audits',
    categoryLabel: 'Human Risk & Awareness',
    title: 'Phishing Susceptibility Reduction',
    subtitle: 'KnowBe4 Simulations Across 1,000+ Employees',
    timeframe: '2025 – Present',
    organization: 'Transworld Associates Pvt Ltd',
    iconType: 'phishing',
    highlightMetric: '18% → 10%',
    highlightLabel: 'Click-Through Rate Drop',
    summary:
      'Reduced phishing click-through rate from 18% to 10% by designing and executing targeted cybersecurity awareness training and KnowBe4 phishing simulations across 1,000+ employees.',
    lifecycleStages: [
      { stage: 'Baseline Benchmark', detail: 'Measured initial 18% phishing click-through rate across enterprise cohorts.' },
      { stage: 'Behavioral Analytics', detail: 'Analyzed click patterns, credential entry rates, and reporting latency.' },
      { stage: 'Targeted Training', detail: 'Delivered role-based awareness sessions and phishing SOPs to high-risk groups.' },
      { stage: 'Verified Drop', detail: 'Cut click-through susceptibility from 18% down to 10% across 1,000+ staff.' },
    ],
    frameworks: ['KnowBe4 Platform', 'CPPS Methodology', 'Human Risk Management'],
    deliverables: [
      'Phishing click-through rate reduced from 18% to 10% across 1,000+ employees',
      'Organization-wide Cybersecurity Awareness Training & reporting metrics',
      'Standard Operating Procedures (SOPs) for rapid phishing triage',
    ],
  },
  {
    id: 'forcepoint-dlp',
    index: '04',
    category: 'engineering',
    categoryLabel: 'Full-Cycle Project',
    title: 'Forcepoint DLP Implementation',
    subtitle: 'Business Case, Budget Approval, Scoping to Fine-Tuning',
    timeframe: '05/2026 – Present',
    organization: 'Transworld Associates Pvt Ltd',
    iconType: 'dlp',
    highlightMetric: 'End-to-End',
    highlightLabel: 'Business Case → Fine-Tune',
    summary:
      'Managed the complete project lifecycle for Forcepoint DLP—creating management business cases, securing budget approvals, vendor evaluation, Purchase Requests/P.O.s, cross-team implementation, configuration, and fine-tuning.',
    lifecycleStages: [
      { stage: 'Business Case & Budget', detail: 'Authored management business case, budget approvals, and Purchase Requests (P.O.s).' },
      { stage: 'Vendor Evaluation', detail: 'Benchmarked DLP platforms on regulatory fit, scalability, and commercial terms.' },
      { stage: 'Classification & Scope', detail: 'Aligned rules with financial and confidentiality-based asset classification.' },
      { stage: 'Config & Fine-Tuning', detail: 'Coordinated vendors and internal teams through rollout and policy tuning.' },
    ],
    frameworks: ['Forcepoint DLP', 'Financial Governance', 'Asset Classification'],
    deliverables: [
      'Management business case, P.R./P.O. approvals, and vendor evaluation scorecard',
      'Financial & confidentiality-based sensitive data classification policies',
      'Production deployment, configuration, and false-positive fine-tuning',
    ],
  },
  {
    id: 'barracuda-email',
    index: '05',
    category: 'engineering',
    categoryLabel: 'Email Defense',
    title: 'Barracuda Email Security Rollout',
    subtitle: 'Procurement, Configuration & Production Fine-Tuning',
    timeframe: '02/2026 – 06/2026',
    organization: 'Transworld Associates Pvt Ltd',
    iconType: 'barracuda',
    highlightMetric: '4-Month Delivery',
    highlightLabel: 'On-Budget Deployment',
    summary:
      'Led business case alignment, vendor evaluation, purchase coordination, implementation, configuration, and fine-tuning of Barracuda Email Security to stop spear-phishing and malicious attachments.',
    lifecycleStages: [
      { stage: 'Requirements', detail: 'Translated business mail-flow needs into enforceable anti-phishing policies.' },
      { stage: 'Vendor & Internal Sync', detail: 'Coordinated vendor engineers, IT messaging admins, and executive sign-offs.' },
      { stage: 'Config & Fine-Tuning', detail: 'Completed production cutover, quarantine rules, and post-go-live tuning.' },
    ],
    frameworks: ['Barracuda Email Security', 'Email Authentication', 'Project Management'],
    deliverables: [
      'Complete technical & commercial vendor evaluation dossier',
      'Zero-disruption email gateway cutover and policy governance',
      'Executive milestone tracking and post-deployment fine-tuning',
    ],
  },
  {
    id: 'inhouse-grc-tools',
    index: '06',
    category: 'engineering',
    categoryLabel: 'Risk & Vuln Ops',
    title: 'Risk Register & Vulnerability Lifecycle',
    subtitle: '-60% Critical Vulns, SSL & Header Audits, Nessus Diffing',
    timeframe: '10/2025 – Present',
    organization: 'Transworld Associates Pvt Ltd',
    iconType: 'tools',
    highlightMetric: '-60% Critical',
    highlightLabel: 'Severity Vulns Reduced',
    summary:
      'Managed the enterprise vulnerability lifecycle and built in-house Risk Register & Nessus Comparison tools—driving a 60% reduction in critical-severity vulnerabilities alongside SSL certificate and public website header audits.',
    lifecycleStages: [
      { stage: 'Risk Assessments', detail: 'Executed SSL Certificate Validation, Access Reviews, and Public Header Validation.' },
      { stage: 'Vuln Lifecycle', detail: 'Automated Nessus Open Old / Closed Old / Open New tracking, cutting criticals by 60%.' },
      { stage: 'Escalation & Sign-Off', detail: 'Managed Risk Register escalations until full remediation or Risk Acceptance.' },
    ],
    frameworks: ['Nessus', 'Enterprise Risk Register', 'SSL & HTTP Security'],
    deliverables: [
      '60% reduction in critical-severity vulnerabilities across enterprise assets',
      'In-house Risk Register & Vulnerability Comparison automation tools',
      'SSL certificate validation and public-facing web security header governance',
    ],
  },
];

export const AWARENESS_EVENTS: AwarenessEvent[] = [
  {
    id: 'awareness-2025',
    year: '2025',
    headline: 'Conducted PTA Cyber Security Awareness Week for 800+ Employees',
    audience: '800+ Corporate Employees & Technical Teams',
    scaleMetric: '800+ Employees Trained · 18% → 10% Click Rate',
    organization: 'Transworld Associates Pvt Ltd',
    summary:
      'Directed organization-wide PTA Cyber Security Awareness Week programming alongside KnowBe4 phishing simulation waves and targeted awareness workshops—reducing phishing click-through rates from 18% to 10%.',
    keyHighlights: [
      'Executed baseline and post-training phishing simulation campaigns via KnowBe4 across 800+ employees.',
      'Reduced phishing click-through susceptibility from 18% down to 10% through targeted workshops.',
      'Published actionable Phishing & Malware Incident SOPs reducing response friction across departments.',
      'Delivered live threat briefings covering spear-phishing, credential harvesting, and endpoint hygiene.',
    ],
    metrics: [
      { label: 'Employees Reached', value: '800+' },
      { label: 'Click-Through Drop', value: '18% → 10%' },
      { label: 'Campaign Platform', value: 'KnowBe4' },
    ],
    visualType: 'employees',
  },
  {
    id: 'awareness-2026',
    year: '2026',
    headline: 'Expanded to 1,200+ Employees, Customers, Subscribers & Partners',
    audience: '1,200+ Internal Staff, Customers, Subscribers & Third-Party Partners',
    scaleMetric: '1,200+ Total Reach · PTA Directed Campaigns',
    organization: 'Transworld Associates Pvt Ltd (Senior GRC Associate)',
    summary:
      'Scaled the PTA-directed Cybersecurity Awareness Week mandate to 1,200+ participants—expanding beyond internal employees to deliver customer-facing advisories, telecom subscriber safety campaigns, and partner security culture initiatives across the value chain.',
    keyHighlights: [
      'Scaled internal and external awareness participation by 50% from 800+ (2025) to 1,200+ (2026).',
      'Designed customer-facing cybersecurity advisories and multi-channel campaigns aligned with PTA CTDISR 2025.',
      'Extended security culture initiatives to telecom subscribers and vendor/partner ecosystems.',
      'Paired human-layer awareness with technical Barracuda Email Security and Forcepoint DLP safeguards.',
    ],
    metrics: [
      { label: 'Total Reach', value: '1,200+' },
      { label: 'Regulatory Alignment', value: 'PTA CTDISR' },
      { label: 'Scope Expansion', value: '360° Ecosystem' },
    ],
    visualType: 'ecosystem',
  },
];

export const RADIAL_SKILLS: RadialSkill[] = [
  {
    id: 'grc',
    name: 'GRC',
    shortLabel: 'GRC',
    domain: 'Governance, Risk & Compliance',
    roleTag: 'Senior GRC Associate · Transworld Associates',
    impactMetric: 'ISO 27001 & CTDISR 2025',
    summary:
      'Led cybersecurity governance, CTDISR 2025 policy alignment, ISO/IEC 27001 control implementation, NCERT portal reporting, and financial/confidentiality asset classification.',
    linkedinHighlights: [
      'Led CTDISR 2025 policy development, control alignment, documentation governance, and regulatory readiness across the IT environment.',
      'Implemented ISO/IEC 27001 controls with full evidence documentation and control assessments for compliance validation.',
      'Executed Asset Management & Classification structured by Financial value and Confidentiality sensitivity.',
      'Coordinated NCERT portal threat reporting, regulatory monitoring, and PTA cybersecurity advisory tracking.',
    ],
    tools: ['SAHL GRC', 'ISO/IEC 27001:2022', 'PTA CTDISR 2025', 'NCERT Portal'],
    proofPoint: 'Established unified ISO/IEC 27001 and CTDISR 2025 governance across enterprise IT and critical infrastructure.',
    orbitColor: '#00F0FF',
  },
  {
    id: 'risk-management',
    name: 'Risk Management',
    shortLabel: 'Risk Mgmt',
    domain: 'Enterprise Risk & Vulnerability Lifecycle',
    roleTag: 'Enterprise Risk Owner',
    impactMetric: '-60% Critical Vulns',
    summary:
      'Owned the cybersecurity risk management lifecycle—maintaining the enterprise Risk Register, executing specialized technical risk assessments, and reducing critical vulnerabilities by 60%.',
    linkedinHighlights: [
      'Maintained the enterprise Risk Register across risk assessment, mitigation planning, residual risk escalation, and Risk Acceptance.',
      'Executed specialized risk assessments: SSL Certificate Validation Management, Access Reviews, and Public-Facing Website Headers Validation.',
      'Managed the enterprise vulnerability lifecycle with technical teams, reducing critical-severity vulnerabilities by 60%.',
    ],
    tools: ['Enterprise Risk Register', 'SSL & Header Audits', 'Nessus', 'Risk Acceptance Forms'],
    proofPoint: 'Reduced critical-severity vulnerabilities by 60% through structured severity scoring and executive risk reporting.',
    orbitColor: '#38bdf8',
  },
  {
    id: 'budgeting',
    name: 'Budgeting',
    shortLabel: 'Budgeting',
    domain: 'Cybersecurity Financial Governance',
    roleTag: 'Business Case & Procurement Lead',
    impactMetric: 'Business Case → Fine-Tune',
    summary:
      'Managed cybersecurity financial governance from executive business cases and budget approvals through Purchase Requests, P.O.s, cost tracking, and fine-tuning.',
    linkedinHighlights: [
      'Created management business cases and secured formal executive budget approvals for security investments.',
      'Processed Purchase Requests (P.R.s), Purchase Orders (P.O.s), procurement coordination, and cost tracking.',
      'Bridged vendor and internal team communication through implementation, configurations, and post-go-live fine-tuning.',
    ],
    tools: ['SAP', 'Business Case & P.O.s', 'Commercial Proposals', 'Cost Tracking'],
    proofPoint: 'Owned financial planning and P.O. lifecycle across Barracuda Email Security, Forcepoint DLP, and KnowBe4.',
    orbitColor: '#60a5fa',
  },
  {
    id: 'scoping',
    name: 'Scoping',
    shortLabel: 'Scoping',
    domain: 'Vendor Evaluation & Solution Scoping',
    roleTag: 'Technical & Regulatory Scoping Lead',
    impactMetric: 'Multi-Vendor Vetting',
    summary:
      'Conducted cybersecurity vendor evaluations and security solution assessments across technical capability, regulatory compliance, scalability, support, and commercial fit.',
    linkedinHighlights: [
      'Evaluated competing security vendors on technical capabilities, regulatory mandates, scalability, support, and commercial proposals.',
      'Scoped functional requirements and deployment boundaries for Barracuda Email Security, Forcepoint DLP, and KnowBe4.',
      'Mapped asset criticality and regulatory applicability before initiating procurement or control deployment.',
    ],
    tools: ['Vendor RFP Scorecards', 'Technical Assessments', 'CTDISR & ISO Scoping', 'Requirements Matrix'],
    proofPoint: 'Aligned technical, regulatory, and commercial scoping across three major enterprise security platforms.',
    orbitColor: '#00F0FF',
  },
  {
    id: 'implementation',
    name: 'Implementation',
    shortLabel: 'Implementation',
    domain: 'Security Solution & Access Deployment',
    roleTag: 'Deployment & Least-Privilege Lead',
    impactMetric: '120+ Accounts Revoked',
    summary:
      'Supported full-cycle deployment, configuration, and monitoring of enterprise security tools alongside quarterly Access Reviews enforcing least-privilege access.',
    linkedinHighlights: [
      'Executed deployment coordination, documentation, and monitoring for Barracuda Email Security, Forcepoint DLP, and KnowBe4.',
      'Enforced least-privilege policies via quarterly Access Review cycles, validating user permissions across critical systems.',
      'Identified and revoked 120+ inactive accounts to eliminate stale privilege exposure.',
    ],
    tools: ['Forcepoint DLP', 'Barracuda Email Security', 'KnowBe4', 'Access Reviews'],
    proofPoint: 'Revoked 120+ inactive accounts via quarterly Access Reviews while deploying three enterprise security platforms.',
    orbitColor: '#22d3ee',
  },
  {
    id: 'internal-audit',
    name: 'Internal Audit',
    shortLabel: 'Internal Audit',
    domain: 'IT, Telecom Engineering & Cyber Audits',
    roleTag: 'ISO 27001 Lead Auditor',
    impactMetric: '12 Technical & Cyber Units',
    summary:
      'Directed comprehensive internal control audits across IT development/enterprise/infrastructure divisions, six core telecom engineering departments, and Cybersecurity operations.',
    linkedinHighlights: [
      'Audited IT divisions spanning IT Development, IT Enterprise, and IT Infrastructure & Security.',
      'Audited Engineering telecom units: ENG Voice Core, ENG LDI, ENG CNOC, ENG IP Planning, ENG Video Headend, and ENG GPON.',
      'Assessed Cybersecurity operational controls across SOC, VAPT, and Vendor Risk Management.',
    ],
    auditedUnits: [
      'IT Development',
      'IT Enterprise',
      'IT Infrastructure & Security',
      'ENG Voice Core',
      'ENG LDI',
      'ENG CNOC',
      'ENG IP Planning',
      'ENG Video Headend',
      'ENG GPON',
      'Cybersecurity SOC',
      'VAPT',
      'Vendor Risk Management',
    ],
    tools: ['ISO 27001 Checklists', 'SOC & VAPT Audits', 'Vendor Risk Audits', 'Control Assessments'],
    proofPoint: 'Audited 12 specialized IT, telecom engineering, and cybersecurity units for continuous internal compliance.',
    orbitColor: '#38bdf8',
  },
  {
    id: 'external-audit',
    name: 'External Audit',
    shortLabel: 'External Audit',
    domain: 'Third-Party Certification & Data Center Readiness',
    roleTag: 'External Audit Coordinator',
    impactMetric: '98% Score (102/104)',
    summary:
      'Managed Data Center audit readiness, controlled documentation, and external auditor validations—delivering 102/104 controls (~98%) with Eybrix (2025) and leading Risk Associates (2026).',
    linkedinHighlights: [
      'Conducted 2025 External Audit with Eybrix, achieving 102 out of 104 controls (~98% compliance score).',
      'Coordinated the 2026 External Audit with Risk Associates, managing evidence packages and auditor walkthroughs.',
      'Managed Data Center audit readiness and controlled documentation for critical infrastructure certification.',
    ],
    tools: ['Eybrix Audit (2025)', 'Risk Associates Audit (2026)', 'Data Center Evidence', 'ISO/IEC 27001'],
    proofPoint: 'Achieved 102/104 controls (~98% compliance) in the 2025 Eybrix audit and directed 2026 Risk Associates readiness.',
    orbitColor: '#818cf8',
  },
  {
    id: 'project-management',
    name: 'Project Management',
    shortLabel: 'Project Mgmt',
    domain: 'Multi-Team Delivery & Risk Escalation',
    roleTag: 'GRC Project Manager',
    impactMetric: 'Multi-Team Delivery',
    summary:
      'Coordinated multiple cross-functional teams to implement security projects while driving Risk Register escalations until technical remediation or formal Risk Acceptance.',
    linkedinHighlights: [
      'Coordinated multiple technical, engineering, and business teams for simultaneous implementation of security projects.',
      'Drove Risk Register management escalations continuously until full remediation closure or formal Risk Acceptance.',
      'Enforced Cybersecurity Sign-Off approvals, milestone tracking, and executive stakeholder reporting.',
    ],
    tools: ['Stakeholder Sync', 'Risk Register Escalation', 'Cybersecurity Sign-Offs', 'Milestone Tracking'],
    proofPoint: 'Unified cross-departmental execution from project kickoff and risk escalation through final sign-off.',
    orbitColor: '#00F0FF',
  },
  {
    id: 'awareness-training',
    name: 'Awareness Training',
    shortLabel: 'Awareness',
    domain: 'Human Layer Defense & Security Culture',
    roleTag: 'CPPS Certified Specialist',
    impactMetric: '18% → 10% Click Rate',
    summary:
      'Reduced phishing click-through rate from 18% to 10% across 1,000+ employees via KnowBe4 simulations and scaled PTA Cyber Security Awareness Week from 800+ (2025) to 1,200+ (2026).',
    linkedinHighlights: [
      'Cut phishing click-through rate from 18% to 10% through targeted training and KnowBe4 simulations across 1,000+ employees.',
      'Conducted PTA Cyber Security Awareness Week for 800+ employees (2025) and 1,200+ customers, subscribers & partners (2026).',
      'Created phishing incident SOPs, customer-facing awareness campaigns, and behavioral click-rate telemetry.',
    ],
    tools: ['KnowBe4', 'Phishing Simulations', 'PTA Awareness Week', 'Phishing SOPs'],
    proofPoint: 'Measurably reduced human phishing susceptibility from 18% to 10% across 1,000+ employees.',
    orbitColor: '#2dd4bf',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'ISO/IEC 27001:2022 Lead Auditor',
    issuer: 'Information Security Management',
    focus: 'Audit Leadership & ISMS Governance',
  },
  {
    title: 'Certified Threat Intelligence & Governance Analyst (CTIGA)',
    issuer: 'Threat Governance',
    focus: 'Intelligence-Driven Risk Decisions',
  },
  {
    title: 'Certified Phishing Prevention Specialist (CPPS)',
    issuer: 'Human Risk & Email Defense',
    focus: 'Simulation Strategy & Behavioral Hardening',
  },
  {
    title: 'ISO/IEC 27001 Information Security Associate',
    issuer: 'Compliance Foundations',
    focus: 'Annex A Control Implementation',
  },
  {
    title: 'Fundamentals of Governance, Risk & Compliance (GRC)',
    issuer: 'Enterprise GRC',
    focus: 'Risk Frameworks & Regulatory Alignment',
  },
  {
    title: 'Defensive Security & Cyber Risk',
    issuer: 'Blue Team Operations',
    focus: 'SIEM Telemetry & Vulnerability Mitigation',
  },
  {
    title: 'Introduction to Critical Infrastructure Protection',
    issuer: 'Critical Infrastructure',
    focus: 'Telecom & Data Center Resilience',
  },
];

export const TOOLKIT_STACK = [
  'GRC Tool (SAHL)',
  'KnowBe4',
  'Forcepoint DLP',
  'Barracuda Email Security',
  'Splunk SIEM',
  'Nessus',
  'Elasticsearch',
  'Wireshark',
  'Burp Suite',
  'VirusTotal',
  'AbuseIPDB',
  'SAP',
];

export const REFERENCES: ReferenceItem[] = [
  {
    name: 'Mr. Yawar Yasin',
    role: 'Director Regulatory and Administration',
    organization: 'Transworld Associates Pvt Ltd',
    contact: 'yawar.yasin@tw1.com',
  },
  {
    name: 'Ejaz Ahmad',
    role: 'Manager Incident Response & Compliance',
    organization: 'Transworld Associates Pvt Ltd',
    contact: 'ejaz.ahmad@tw1.com',
  },
  {
    name: 'Dr. Mujahid Shah',
    role: 'Assistant Director Incident Management',
    organization: 'National Cyber Response Team of Pakistan (PKCERT)',
    contact: 'adincm@pkcert.gov.pk',
  },
];

export const MEET_SLOTS: MeetSlot[] = [
  {
    id: 'slot-1000',
    timePkt: '10:00 AM – 10:30 AM PKT',
    utcOffsetLabel: '05:00 UTC · Morning Brief',
    windowLabel: 'Ideal for APAC & GCC',
  },
  {
    id: 'slot-1200',
    timePkt: '12:00 PM – 12:30 PM PKT',
    utcOffsetLabel: '07:00 UTC · Midday Sync',
    windowLabel: 'Recommended · High Availability',
    recommended: true,
  },
  {
    id: 'slot-1500',
    timePkt: '03:00 PM – 03:30 PM PKT',
    utcOffsetLabel: '10:00 UTC · EU / UK Overlap',
    windowLabel: 'Recommended · Global Overlap',
    recommended: true,
  },
  {
    id: 'slot-1730',
    timePkt: '05:30 PM – 06:00 PM PKT',
    utcOffsetLabel: '12:30 UTC · UK / US East',
    windowLabel: 'Recommended · US East Morning',
    recommended: true,
  },
  {
    id: 'slot-2000',
    timePkt: '08:00 PM – 08:30 PM PKT',
    utcOffsetLabel: '15:00 UTC · Evening Slot',
    windowLabel: 'US East & Central Overlap',
  },
];
