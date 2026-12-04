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
    'With over 11 years of experience across NBFC, General Insurance, and BPO industries, Mayuri Rajendra Vislawat currently serves as Assistant Manager – Customer Grievance Management at Poonawalla Fincorp Limited. She oversees multi-platform customer escalations and regulatory complaints across RBI CMS and CPGRAM portals while maintaining strict SLA compliance and zero-breach TAT discipline.',
    'Her career reflects steady growth from frontline customer service at Aegis BPO and Bajaj Allianz General Insurance—where she earned promotion to Junior Team Leader and transitioned to the in-house Grievance Management desk—to leading vendor-site grievance operations at Altruist Technologies and enterprise NBFC governance today.',
    'Skilled in resolving complex disputes, preparing monthly and quarterly MIS & KRA dashboards, conducting team training, and building strong cross-functional stakeholder relationships to drive faster resolution and lasting customer satisfaction.',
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
      value: '+91 7219103046',
      helperText: 'Direct executive line',
    },
    {
      id: 'email',
      label: 'Email Address',
      value: 'mayurivislawat.mv@gmail.com',
      helperText: 'Preferred for interview & role inquiries',
    },
    {
      id: 'location',
      label: 'Location',
      value: 'Pune, India',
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
  {
    id: 'comp-1',
    name: 'RBI CMS & CPGRAM Portal Governance',
    category: 'Regulatory & NBFC Ops',
    kind: 'Core Competency',
    description:
      'End-to-end allocation, monitoring, and compliant closure across RBI CMS and CPGRAM portals.',
  },
  {
    id: 'comp-2',
    name: 'Ombudsman & Executive Escalations',
    category: 'Regulatory & NBFC Ops',
    kind: 'Core Competency',
    description:
      'Resolving high-priority escalations from Ombudsman, CEO/HOD desks, and social media.',
  },
  {
    id: 'comp-3',
    name: 'Near-TAT & Zero-Breach SLA Control',
    category: 'Regulatory & NBFC Ops',
    kind: 'Core Competency',
    description:
      'Proactive near-TAT tracking and aging reviews to prevent regulatory SLA breaches.',
  },
  {
    id: 'comp-4',
    name: 'NBFC Lending & Dispute Resolution',
    category: 'Regulatory & NBFC Ops',
    kind: 'Core Competency',
    description:
      'Interest rate disputes, penalty waivers, collections, loan closures, mandates, and disbursements.',
  },
  {
    id: 'comp-5',
    name: 'MIS Dashboards, KRA & MBR Reporting',
    category: 'Leadership & MIS',
    kind: 'Core Competency',
    description:
      'Monthly/quarterly MIS, KRA tracking, and Monthly Business Review (MBR) client decks.',
  },
  {
    id: 'comp-6',
    name: 'Team Leadership & Workforce Rostering',
    category: 'Leadership & MIS',
    kind: 'Core Competency',
    description:
      'Managing in-house and vendor teams, rosters, AHT, shrinkage, attrition, and onboarding.',
  },
  {
    id: 'comp-7',
    name: 'Stakeholder Coordination & Root-Cause Fix',
    category: 'Leadership & MIS',
    kind: 'Core Competency',
    description:
      'Partnering across internal departments and clients to speed up resolution and process compliance.',
  },
  {
    id: 'comp-8',
    name: 'De-escalation, Empathy & Communication',
    category: 'Soft Skills',
    kind: 'Soft Skill',
    description:
      'Conflict resolution, active listening, and executive-ready written and verbal communication.',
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
      'Resolve multi-platform grievances covering interest rate disputes, collections, penalty waivers, loan closures, mandates, disbursements, and promotional calls.',
      'Manage RBI CMS and CPGRAM portals for complaint allocation, monitoring, and compliant closure.',
      'Identify and share near-TAT cases proactively to prevent TAT breaches while coordinating with internal stakeholders.',
      'Prepare monthly/quarterly MIS dashboards and KRA reports to track team performance and process compliance.',
      'Guide and train new team members on grievance procedures and customer communication.',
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
      'Led the vendor-site Grievance and Endorsement team, supervising daily workflows and operational targets.',
      'Monitored shrinkage, attrition, and productivity while preparing weekly and monthly team rosters.',
      'Prepared Monthly Business Review (MBR) decks, presented updates to clients, and coordinated stakeholder resolutions.',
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
          'Transitioned internally to the grievance management team following the process move in-house.',
          'Handled high-priority escalations received across multiple platforms including Customer, Head Customer Service / Grievance Redressal Officer (HOD/GRO), CEO, and social media channels.',
          'Coordinated with relevant departments across claims, underwriting, and policy servicing to investigate and resolve complex customer complaints.',
          'Ensured timely complaint resolution alongside clear, empathetic customer communication.',
        ],
      },
      {
        id: 'bajaj-jtl',
        tabLabel: 'Junior Team Leader',
        roleTitle: 'Junior Team Leader – Customer Service Operations',
        transitionNote: 'Merit-based promotion from frontline advisory',
        highlights: [
          'Promoted to Junior Team Leader based on consistent performance.',
          'Monitored team Average Handling Time (AHT) and overall operational performance.',
          'Prepared weekly team rosters and managed shift schedules.',
          'Handled live customer escalation calls and ensured appropriate, timely resolutions.',
          'Managed team breaks and call flow to maintain smooth queue operations.',
        ],
      },
      {
        id: 'bajaj-cs',
        tabLabel: 'Customer Service',
        roleTitle: 'Senior Executive Customer Service',
        transitionNote: 'Foundation across Motor, Non-Motor, Health & Travel lines',
        highlights: [
          'Handled inbound customer calls related to motor, non-motor, health, and travel insurance.',
          'Assisted customers with claim registration and insurance renewal procedures, and guided them through cashless and reimbursement claim processes.',
          'Explained insurance policy terms and conditions clearly while raising and processing policy endorsement requests.',
          'Resolved customer queries accurately while maintaining high service quality.',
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
      'Handled inbound customer calls related to mobile recharge offers and data plans.',
      'Assisted customers with data connectivity and network-related troubleshooting.',
      'Provided clear information about new recharge offers and Value-Added Services (VAS).',
      'Resolved customer queries promptly while maintaining service quality and customer satisfaction.',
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
