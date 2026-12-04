import type {
  CompetencyItem,
  EducationEntry,
  ExperienceEntry,
  InterestItem,
  KpiMetric,
  ProfileData,
} from '../types/portfolio.types';

export const PROFILE_DATA: ProfileData = {
  fullName: 'Mayuri Rajendra Vislawat',
  monogram: 'MV',
  availabilityBadge: 'Open to Senior Grievance & NBFC Operations Leadership Roles',
  title: 'Assistant Manager – Customer Grievance Management',
  subtitle: 'Customer Experience & NBFC Operations Leader',
  executiveSummary:
    'Accomplished Customer Grievance Management and NBFC Operations leader with over 11 years of cross-industry experience spanning NBFC, General Insurance, and BPO environments. Proven specialist in RBI CMS and CPGRAM portal governance, zero-breach TAT oversight, executive MIS/KRA reporting, and building high-accountability service teams.',
  aboutNarrative: [
    'With more than a decade on the front lines and in leadership across financial services, Mayuri Rajendra Vislawat bridges regulatory precision with customer-first operational execution. Currently serving as Assistant Manager – Customer Grievance Management at Poonawalla Fincorp Limited, she leads multi-platform escalation resolution across lending lifecycles while safeguarding strict RBI and Ombudsman compliance.',
    'Her career reflects steady, merit-driven progression—from frontline inbound telecom and insurance advisory at Aegis BPO and Bajaj Allianz General Insurance, through Junior Team Leader and in-house Grievance Management transitions, to managing vendor-site operations at Altruist Technologies and enterprise NBFC governance today.',
  ],
  currentOrganization: 'Poonawalla Fincorp Limited',
  currentTenureBadge: 'Poonawalla Fincorp Limited • 5+ Years',
  regulatoryMastery: [
    'RBI CMS Portal',
    'CPGRAM',
    'Zero-Breach TAT',
    'MIS & KRA Reporting',
  ],
  languages: [
    { name: 'English', proficiency: 'Professional Fluency' },
    { name: 'Hindi', proficiency: 'Full Professional Proficiency' },
    { name: 'Marathi', proficiency: 'Native / Bilingual Proficiency' },
  ],
  technicalStack: [
    { name: 'MS Excel', category: 'MIS Dashboards, TAT & KRA Tracking' },
    { name: 'MS PowerPoint', category: 'Monthly Business Reviews (MBR)' },
    { name: 'MS Word', category: 'Regulatory Responses & Documentation' },
    { name: 'CRM / CMS Portals', category: 'RBI CMS, CPGRAM & Case Routing' },
  ],
  contacts: [
    {
      id: 'phone',
      label: 'Mobile Number',
      value: '[Mobile Number]',
      helperText: 'Direct executive line',
    },
    {
      id: 'email',
      label: 'Email Address',
      value: '[Email ID]',
      helperText: 'Preferred for interview & role inquiries',
    },
    {
      id: 'location',
      label: 'Location',
      value: '[Location]',
      helperText: 'Available for hybrid / onsite leadership',
    },
  ],
};

export const KPI_METRICS: KpiMetric[] = [
  {
    id: 'experience',
    value: '11+ Years',
    label: 'Cross-Industry Experience',
    detail: 'NBFC, General Insurance & BPO Operations',
    accent: 'amber',
    icon: 'briefcase',
  },
  {
    id: 'brands',
    value: '4 Leading Brands',
    label: 'Enterprise Pedigree',
    detail: 'Poonawalla Fincorp, Bajaj Allianz, Altruist & Aegis',
    accent: 'navy',
    icon: 'award',
  },
  {
    id: 'portals',
    value: 'CMS & CPGRAM',
    label: 'Regulatory Governance',
    detail: 'End-to-End Regulatory & Ombudsman Portal Oversight',
    accent: 'emerald',
    icon: 'shield',
  },
  {
    id: 'tat',
    value: 'Zero-Breach TAT',
    label: 'SLA & MIS Precision',
    detail: 'Proactive Near-TAT Monitoring, MIS & KRA Leadership',
    accent: 'emerald',
    icon: 'barChart',
  },
];

export const COMPETENCIES: CompetencyItem[] = [
  // Regulatory & NBFC Ops (7 Core Competencies)
  {
    id: 'comp-1',
    name: 'RBI CMS Portal Governance',
    category: 'Regulatory & NBFC Ops',
    kind: 'Core Competency',
    description:
      'End-to-end allocation, monitoring, and compliant closure of cases logged on the Reserve Bank of India Complaint Management System.',
  },
  {
    id: 'comp-2',
    name: 'CPGRAM Portal Management',
    category: 'Regulatory & NBFC Ops',
    kind: 'Core Competency',
    description:
      'Timely tracking, stakeholder coordination, and resolution of Centralised Public Grievance Redress and Monitoring System escalations.',
  },
  {
    id: 'comp-3',
    name: 'Ombudsman & Executive Escalations',
    category: 'Regulatory & NBFC Ops',
    kind: 'Core Competency',
    description:
      'Handling high-priority escalations originating from Ombudsman channels, CEO/HOD desks, Head of Customer Service, and social media.',
  },
  {
    id: 'comp-4',
    name: 'Proactive Near-TAT & SLA Compliance',
    category: 'Regulatory & NBFC Ops',
    kind: 'Core Competency',
    description:
      'Daily aging audits and proactive near-TAT tracking across internal queues to prevent regulatory or internal SLA breaches.',
  },
  {
    id: 'comp-5',
    name: 'NBFC Lending Lifecycle Operations',
    category: 'Regulatory & NBFC Ops',
    kind: 'Core Competency',
    description:
      'Resolving complex queries covering loan disbursements, mandate registration issues, loan closures, and promotional call suppression.',
  },
  {
    id: 'comp-6',
    name: 'Dispute, Waiver & Collection Resolution',
    category: 'Regulatory & NBFC Ops',
    kind: 'Core Competency',
    description:
      'Structured resolution of interest rate disputes, penalty waiver assessments, and collection-related customer complaints.',
  },
  {
    id: 'comp-7',
    name: 'General Insurance Claims & Endorsements',
    category: 'Regulatory & NBFC Ops',
    kind: 'Core Competency',
    description:
      'Deep domain grounding in Motor, Non-Motor, Health, and Travel policies including cashless/reimbursement claim guidance and renewals.',
  },

  // Leadership & MIS (6 Core Competencies — Total Core Competencies = 13)
  {
    id: 'comp-8',
    name: 'Grievance & Operations Team Leadership',
    category: 'Leadership & MIS',
    kind: 'Core Competency',
    description:
      'Supervising in-house and vendor-site grievance and endorsement teams to deliver consistent quality and turnaround discipline.',
  },
  {
    id: 'comp-9',
    name: 'MIS Dashboards & KRA Reporting',
    category: 'Leadership & MIS',
    kind: 'Core Competency',
    description:
      'Designing and publishing monthly and quarterly MIS and KRA performance dashboards for operational and leadership visibility.',
  },
  {
    id: 'comp-10',
    name: 'Monthly Business Review (MBR) Delivery',
    category: 'Leadership & MIS',
    kind: 'Core Competency',
    description:
      'Preparing and presenting executive MBR decks detailing volume trends, SLA adherence, productivity, and corrective action plans.',
  },
  {
    id: 'comp-11',
    name: 'Workforce Rostering, Shrinkage & Attrition',
    category: 'Leadership & MIS',
    kind: 'Core Competency',
    description:
      'Building weekly and monthly shift rosters while tracking shrinkage, attrition, AHT, and queue call-flow balance.',
  },
  {
    id: 'comp-12',
    name: 'Cross-Departmental Root-Cause Analysis',
    category: 'Leadership & MIS',
    kind: 'Core Competency',
    description:
      'Partnering across Credit, Collections, Operations, and Policy teams to eliminate systemic friction and recurring complaint drivers.',
  },
  {
    id: 'comp-13',
    name: 'Onboarding, Coaching & Mentoring',
    category: 'Leadership & MIS',
    kind: 'Core Competency',
    description:
      'Mentoring new hires on regulatory expectations, CRM/CMS workflows, escalation etiquette, and zero-error documentation.',
  },

  // Soft Skills (8 Soft Skills)
  {
    id: 'soft-1',
    name: 'Executive Stakeholder Communication',
    category: 'Soft Skills',
    kind: 'Soft Skill',
    description:
      'Clear, concise reporting and escalation alignment with department heads, executive leadership, and external clients.',
  },
  {
    id: 'soft-2',
    name: 'De-escalation & Conflict Resolution',
    category: 'Soft Skills',
    kind: 'Soft Skill',
    description:
      'Calmly diffusing high-friction customer interactions and live escalation calls into constructive, policy-aligned outcomes.',
  },
  {
    id: 'soft-3',
    name: 'Empathetic Active Listening',
    category: 'Soft Skills',
    kind: 'Soft Skill',
    description:
      'Understanding customer pain points accurately on first contact to prevent repeat escalations and rebuild brand trust.',
  },
  {
    id: 'soft-4',
    name: 'Analytical Problem Solving',
    category: 'Soft Skills',
    kind: 'Soft Skill',
    description:
      'Diagnosing multi-touch operational breakdowns across systems, waivers, and mandates with structured rigor.',
  },
  {
    id: 'soft-5',
    name: 'Attention to Regulatory Detail',
    category: 'Soft Skills',
    kind: 'Soft Skill',
    description:
      'Ensuring every regulatory submission and customer closure note withstands audit and Ombudsman scrutiny.',
  },
  {
    id: 'soft-6',
    name: 'Composure Under High-Priority Pressure',
    category: 'Soft Skills',
    kind: 'Soft Skill',
    description:
      'Maintaining decision accuracy and SLA discipline during peak complaint spikes and time-sensitive executive escalations.',
  },
  {
    id: 'soft-7',
    name: 'Cross-Functional Collaboration',
    category: 'Soft Skills',
    kind: 'Soft Skill',
    description:
      'Building cooperative working relationships with internal ops, collections, vendor partners, and support units.',
  },
  {
    id: 'soft-8',
    name: 'Accountability & Ownership Mindset',
    category: 'Soft Skills',
    kind: 'Soft Skill',
    description:
      'Owning cases end-to-end from allocation through root-cause resolution and verified customer closure.',
  },
];

export const EXPERIENCE_TIMELINE: ExperienceEntry[] = [
  {
    id: 'poonawalla-fincorp',
    organization: 'Poonawalla Fincorp Limited – NBFC',
    sector: 'NBFC / Financial Services',
    roleTitle: 'Assistant Manager – Customer Grievance Management',
    tenure: '5 Years – Present',
    isCurrent: true,
    summary:
      'Leading multi-platform customer grievance governance, regulatory portal oversight, and MIS/KRA execution for a premier NBFC.',
    highlights: [
      'Manage end-to-end multi-platform grievance resolution spanning interest rate disputes, collection complaints, penalty waivers, loan closure formalities, mandate issues, disbursement delays, and promotional call complaints.',
      'Govern case allocation, tracking, and compliant closure across RBI CMS and CPGRAM regulatory portals.',
      'Drive cross-departmental coordination across Operations, Collections, Credit, and Service teams to secure timely root-cause resolutions.',
      'Compile and publish monthly and quarterly MIS & KRA dashboards to track escalation trends, team throughput, and SLA compliance.',
      'Execute proactive near-TAT monitoring and aging interventions to prevent regulatory or internal SLA breaches.',
      'Mentor and onboard new team members on grievance protocols, regulatory sensitivity, and quality closure standards.',
    ],
    tags: [
      'RBI CMS Portal',
      'CPGRAM',
      'Zero-Breach TAT',
      'MIS & KRA',
      'NBFC Operations',
    ],
  },
  {
    id: 'altruist-technologies',
    organization: 'Altruist Technologies',
    sector: 'BPM / Client Operations',
    roleTitle: 'Team Leader – Grievance Management',
    tenure: '11 Months',
    summary:
      'Directed vendor-site grievance and endorsement operations with full accountability for workforce metrics and client governance.',
    highlights: [
      'Led the vendor-site grievance and endorsement team, supervising daily case workflows, queue prioritization, and resolution quality.',
      'Tracked core operational metrics including shrinkage, attrition, and agent productivity to maintain steady SLA delivery.',
      'Prepared and managed weekly and monthly shift rosters aligned to incoming grievance and endorsement volumes.',
      'Built and delivered Monthly Business Review (MBR) presentations to client leadership summarizing performance, insights, and action plans.',
    ],
    tags: ['Team Leadership', 'Vendor Operations', 'MBR Presentations', 'Workforce Rostering'],
  },
  {
    id: 'bajaj-allianz',
    organization: 'Bajaj Allianz General Insurance',
    sector: 'General Insurance',
    roleTitle: 'Progressive Leadership & Grievance Trajectory (3 Roles)',
    tenure: '6 Years',
    summary:
      'Six-year tenure marked by merit-based promotion to Junior Team Leader and an internal transition to the in-house Grievance Management desk.',
    highlights: [],
    tags: ['In-House Transition', 'Executive Escalations', 'AHT & Rostering', 'Insurance Claims'],
    nestedRoles: [
      {
        id: 'bajaj-grievance',
        tabLabel: 'Grievance Management',
        roleTitle: 'Grievance Management Specialist (In-House)',
        transitionNote: 'Internal transition upon moving in-house',
        highlights: [
          'Selected during internal transition to in-house operations to manage sensitive, high-priority customer escalations.',
          'Resolved critical escalations routed from Customer Service, Head of Customer Service, HOD, CEO office, and social media channels.',
          'Coordinated cross-departmentally across claims, underwriting, and policy servicing to conduct root-cause analysis and achieve permanent closures.',
        ],
      },
      {
        id: 'bajaj-jtl',
        tabLabel: 'Junior Team Leader',
        roleTitle: 'Junior Team Leader – Customer Service Operations',
        transitionNote: 'Merit-based promotion from frontline advisory',
        highlights: [
          'Promoted on merit to supervise frontline customer service associates and uphold service quality benchmarks.',
          'Monitored team Average Handle Time (AHT), break adherence, and real-time call-flow distribution across queues.',
          'Prepared weekly team rosters and shift schedules while stepping in personally to resolve live customer escalation calls.',
        ],
      },
      {
        id: 'bajaj-cs',
        tabLabel: 'Customer Service',
        roleTitle: 'Customer Service Executive',
        transitionNote: 'Foundation across Motor, Non-Motor, Health & Travel lines',
        highlights: [
          'Managed inbound customer queries across Motor, Non-Motor, Health, and Travel insurance portfolios.',
          'Guided policyholders on cashless and reimbursement claim procedures, claim registration, policy renewals, and policy terms.',
          'Processed policy endorsements accurately while delivering empathetic first-contact resolution.',
        ],
      },
    ],
  },
  {
    id: 'aegis-bpo',
    organization: 'Aegis BPO Limited',
    sector: 'Telecom BPO',
    roleTitle: 'Customer Service Executive',
    tenure: '2 Years',
    summary:
      'Built strong frontline customer service discipline handling high-volume inbound telecom queries and technical troubleshooting.',
    highlights: [
      'Resolved inbound telecom customer queries covering mobile recharge offers, prepaid/postpaid data plans, and account inquiries.',
      'Performed structured first-level troubleshooting for mobile data connectivity issues to restore service promptly.',
      'Educated and assisted customers with Value-Added Services (VAS) activation, plan benefits, and billing clarity.',
    ],
    tags: ['Inbound Telecom', 'Connectivity Troubleshooting', 'Plan Advisory', 'VAS'],
  },
];

export const EDUCATION_DATA: EducationEntry[] = [
  {
    id: 'bcom',
    degree: 'Bachelor of Commerce (B.Com)',
    shortCode: 'B.Com',
    institution: 'Savitribai Phule Pune University',
    boardOrUniversity: 'University Degree',
    focus: 'Commerce, Accounting, Business Operations & Financial Fundamentals',
  },
  {
    id: 'hsc',
    degree: 'Higher Secondary Certificate (HSC)',
    shortCode: 'HSC',
    institution: 'Maharashtra State Board',
    boardOrUniversity: 'State Board',
    focus: 'Higher Secondary Education',
  },
  {
    id: 'ssc',
    degree: 'Secondary School Certificate (SSC)',
    shortCode: 'SSC',
    institution: 'Maharashtra State Board',
    boardOrUniversity: 'State Board',
    focus: 'Secondary School Education',
  },
];

export const INTERESTS_DATA: InterestItem[] = [
  {
    id: 'travel',
    title: 'Exploring New Places & Travelling',
    description: 'Discovering diverse cultures, destinations, and perspectives through travel.',
    icon: 'compass',
  },
  {
    id: 'cricket',
    title: 'Watching Cricket Matches',
    description: 'Following high-stakes strategy, teamwork, and composure under pressure.',
    icon: 'trophy',
  },
  {
    id: 'reality-shows',
    title: 'Watching Reality Shows',
    description: 'Enjoying unscripted storytelling, competitive resilience, and human dynamics.',
    icon: 'tv',
  },
  {
    id: 'music',
    title: 'Listening to Music',
    description: 'Unwinding and recharging focus across melodies and acoustic genres.',
    icon: 'music',
  },
];
