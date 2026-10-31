/**
 * FuturePath – Find Your Future
 * Core Educational Database & Seed Data
 * Covers Delhi, Noida, Greater Noida, and Gurugram Verified Colleges,
 * Post-Class 10 Streams, 30+ Careers, Roadmaps, and Stream Selection Quiz.
 */

export interface StreamInfo {
  id: 'pcm' | 'pcb' | 'pcmb' | 'comm-math' | 'comm-nonmath' | 'arts';
  name: string;
  category: 'Science' | 'Commerce' | 'Arts/Humanities';
  tagline: string;
  coreSubjects: string[];
  electiveSubjects: string[];
  suitableFor: string[];
  keyStrengthsNeeded: string[];
  topCareers: string[];
  entranceExams: string[];
  misconceptions: string[];
  officialGuidance: string;
}

export interface CollegeCourse {
  degree: string;
  specialization: string;
  duration: string;
  eligibility: string;
  acceptedExams: string[];
  annualTuition: number;
  seatsApprox: string;
}

export interface College {
  id: string;
  name: string;
  shortName: string;
  location: 'Delhi' | 'Noida' | 'Greater Noida' | 'Gurugram';
  address: string;
  type: 'Central Govt' | 'State Govt' | 'Institute of National Importance' | 'Private University' | 'Deemed University';
  isGovt: boolean;
  established: number;
  nirfRank: {
    rank: string;
    category: string;
    year: string;
  };
  accreditation: string;
  courses: CollegeCourse[];
  annualFeeRange: {
    min: number;
    max: number;
    display: string;
  };
  hostel: {
    available: boolean;
    details: string;
    annualFee: number;
    boysAndGirls: boolean;
  };
  scholarships: {
    name: string;
    criteria: string;
    coverage: string;
  }[];
  placements: {
    highestPackageLPA: number;
    averagePackageLPA: number;
    medianPackageLPA: number;
    placementPercentage: string;
    topRecruiters: string[];
    sourceYear: string;
  };
  websiteUrl: string;
  admissionsUrl: string;
  applicationDeadlines: string;
  highlights: string[];
}

export interface Career {
  id: string;
  title: string;
  cluster: string;
  relevantStreams: string[];
  description: string;
  class11_12Subjects: string[];
  qualificationsAndDegrees: string[];
  entranceExams: {
    name: string;
    conductingBody: string;
    link: string;
    description: string;
  }[];
  keySkills: string[];
  workEnvironment: string;
  averageStartingSalary: string;
  growthPotential: string;
  educationPathway: string[];
  alternativeRoutes: string[];
  officialLinks: {
    title: string;
    url: string;
  }[];
  popularCollegesInNCR: string[];
}

export interface QuizQuestion {
  id: number;
  question: string;
  subtitle: string;
  options: {
    text: string;
    explanation: string;
    scores: {
      pcm: number;
      pcb: number;
      pcmb: number;
      'comm-math': number;
      'comm-nonmath': number;
      arts: number;
    };
  }[];
}

export interface RoadmapStage {
  stage: string;
  timeline: string;
  goal: string;
  milestones: {
    id: string;
    title: string;
    details: string;
    actionItem: string;
  }[];
}

// ================= STREAMS DATA =================
export const STREAMS_DATA: StreamInfo[] = [
  {
    id: 'pcm',
    name: 'Science (PCM) – Physics, Chemistry, Mathematics',
    category: 'Science',
    tagline: 'Ideal for technology, engineering, physical sciences, aviation, and data systems.',
    coreSubjects: ['Physics', 'Chemistry', 'Mathematics', 'English'],
    electiveSubjects: ['Computer Science', 'Informatics Practices', 'Physical Education', 'Economics', 'Engineering Graphics'],
    suitableFor: [
      'Students passionate about logic, mechanical systems, software, and calculus',
      'Curious problem solvers interested in how physical laws and mathematical models explain the universe',
      'Aspiring engineers, pilots, data scientists, architects, and defense officers'
    ],
    keyStrengthsNeeded: ['Mathematical reasoning', 'Analytical problem solving', 'Spatial visualization', 'Perseverance with complex proofs'],
    topCareers: ['Software Engineering', 'Aerospace Engineering', 'Robotics & AI', 'Architecture', 'Commercial Pilot', 'Data Science', 'Merchant Navy'],
    entranceExams: ['JEE Main', 'JEE Advanced', 'CUET UG', 'NDA', 'NATA', 'BITSAT'],
    misconceptions: [
      'Myth: PCM is only for students who want to become engineers (Truth: Opens doors to finance, pure mathematics, design, law, and defense).',
      'Myth: You must score 95%+ in Class 10 to take PCM (Truth: Deep conceptual clarity and consistent practice matter far more than rote memory).'
    ],
    officialGuidance: 'Recommended by CBSE & NCERT for analytical and physical science pathways. Requires dedication to mathematical foundations.'
  },
  {
    id: 'pcb',
    name: 'Science (PCB) – Physics, Chemistry, Biology',
    category: 'Science',
    tagline: 'The foundation for healthcare, medicine, biotechnology, pharmacology, and life sciences.',
    coreSubjects: ['Physics', 'Chemistry', 'Biology (Botany & Zoology)', 'English'],
    electiveSubjects: ['Psychology', 'Biotechnology', 'Physical Education', 'Home Science', 'Informatics Practices'],
    suitableFor: [
      'Students with deep curiosity about human anatomy, living systems, physiology, and ecosystems',
      'Empathetic individuals with a service mindset interested in healthcare and healing',
      'Aspiring doctors, dentists, clinical researchers, pharmacists, and geneticists'
    ],
    keyStrengthsNeeded: ['Memorization & conceptual retention', 'Observation & diagrammatic precision', 'Patience & empathy', 'Scientific temperament'],
    topCareers: ['Doctor (MBBS)', 'Dentist (BDS)', 'Biotechnologist', 'Pharmacist (B.Pharm)', 'Clinical Psychologist', 'Veterinary Surgeon', 'Forensic Scientist'],
    entranceExams: ['NEET UG', 'CUET UG (Biochem/Biotech/Life Sciences)', 'ICAR AIEEA'],
    misconceptions: [
      'Myth: If you do not crack MBBS, PCB is a dead end (Truth: High-growth fields like Biotechnology, Bioinformatics, Clinical Trials, and Food Tech offer immense opportunities).',
      'Myth: PCB does not need any math (Truth: Physics and Physical Chemistry require solid algebra and basic calculus).'
    ],
    officialGuidance: 'Recognized by the National Medical Commission (NMC) and Pharmacy Council of India for all medical and allied sciences.'
  },
  {
    id: 'pcmb',
    name: 'Science (PCMB) – Physics, Chemistry, Math & Biology',
    category: 'Science',
    tagline: 'Dual-track science that keeps every medical, tech, engineering, and bio-informatics door open.',
    coreSubjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English'],
    electiveSubjects: ['Computer Science', 'Physical Education', 'Biotechnology'],
    suitableFor: [
      'Students with equal passion for quantitative problem-solving and life sciences',
      'Those undecided between engineering and medical entrance pathways',
      'Emerging interdisciplinary fields like Biomedical Engineering, Computational Biology, and Neuro-technology'
    ],
    keyStrengthsNeeded: ['High workload management', 'Rapid context-switching', 'Strong foundational stamina', 'Discipline across diverse study methodologies'],
    topCareers: ['Biomedical Engineer', 'Bioinformatics Scientist', 'Neuro-technologist', 'Pharmaceutical R&D Lead', 'Biophysicist', 'Dual Aspirant (JEE + NEET)'],
    entranceExams: ['JEE Main', 'NEET UG', 'CUET UG', 'IISER IAT', 'NEST'],
    misconceptions: [
      'Myth: Taking both Math and Biology will lead to burnout (Truth: Demanding, but offers unmatched flexibility if study schedules are structured well).',
      'Myth: You have to sit for both JEE and NEET (Truth: Many students use PCMB to prepare for interdisciplinary research institutes like IISc and IISER).'
    ],
    officialGuidance: 'Ideal for research-oriented students targeting IISc, IISERs, or global dual-degree biology and engineering programs.'
  },
  {
    id: 'comm-math',
    name: 'Commerce with Mathematics',
    category: 'Commerce',
    tagline: 'The powerhouse combination for high finance, actuarial science, economics, and corporate leadership.',
    coreSubjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics', 'English'],
    electiveSubjects: ['Informatics Practices', 'Entrepreneurship', 'Physical Education'],
    suitableFor: [
      'Students fascinated by stock markets, company balance sheets, economic policies, and banking systems',
      'Strong quantitative thinkers who want to apply math to business and wealth creation',
      'Future Chartered Accountants, Investment Bankers, Corporate Lawyers, and Chief Financial Officers'
    ],
    keyStrengthsNeeded: ['Numerical accuracy', 'Financial acumen', 'Logical deductions', 'Commercial awareness'],
    topCareers: ['Chartered Accountant (CA)', 'Investment Banker', 'Actuary', 'Economist', 'Corporate Lawyer', 'Management Consultant', 'FinTech Specialist'],
    entranceExams: ['CUET UG (for SRCC, Hindu, Delhi University)', 'CA Foundation (ICAI)', 'CLAT', 'IPMAT (IIMs)', 'ACET (Actuarial)'],
    misconceptions: [
      'Myth: Commerce is only for students who could not get into Science (Truth: India’s top commerce courses at SRCC/DU have cutoffs as high or higher than engineering colleges).',
      'Myth: Mathematics in commerce is identical to engineering math (Truth: Commerce math focuses on calculus, statistics, algebra, and financial applications).'
    ],
    officialGuidance: 'Highly recommended for students targeting Tier-1 B.Com (Hons), BA Economics (Hons), and IIM Integrated Program in Management (IPMAT).'
  },
  {
    id: 'comm-nonmath',
    name: 'Commerce without Mathematics',
    category: 'Commerce',
    tagline: 'Focused on business operations, entrepreneurship, marketing, management, and corporate law.',
    coreSubjects: ['Accountancy', 'Business Studies', 'Economics', 'English'],
    electiveSubjects: ['Informatics Practices', 'Entrepreneurship', 'Legal Studies', 'Physical Education', 'Psychology'],
    suitableFor: [
      'Students interested in trade, entrepreneurship, branding, supply chains, and business management without high-level calculus',
      'Practical communicators and strategists who prefer applied business concepts over theoretical math proofs',
      'Future entrepreneurs, business managers, company secretaries, and marketing heads'
    ],
    keyStrengthsNeeded: ['Case study analysis', 'Communication and negotiation', 'Practical organization', 'Understanding consumer behavior'],
    topCareers: ['Business Administrator (BBA)', 'Company Secretary (CS)', 'Marketing Manager', 'Human Resource Director', 'Retail & E-commerce Manager', 'Lawyer (BA LLB)'],
    entranceExams: ['CUET UG (General Test & Commerce domain)', 'CSEET (Company Secretary)', 'CLAT', 'CUET for BBA/BMS'],
    misconceptions: [
      'Myth: You cannot do CA without 12th math (Truth: ICAI does not require 12th math to register for CA Foundation; anyone can crack CA with dedicated quantitative training).',
      'Myth: College options are severely limited (Truth: Top central and private universities welcome commerce students across dozens of degree tracks).'
    ],
    officialGuidance: 'Great stream for students focusing on business enterprise, law, hospitality management, and executive leadership.'
  },
  {
    id: 'arts',
    name: 'Arts / Humanities',
    category: 'Arts/Humanities',
    tagline: 'The premier stream for civil services, governance, law, diplomacy, psychology, media, and design.',
    coreSubjects: ['History', 'Political Science', 'Geography', 'Economics', 'Psychology', 'Sociology', 'English'],
    electiveSubjects: ['Legal Studies', 'Journalism', 'Fine Arts', 'Philosophy', 'Mathematics', 'Informatics Practices'],
    suitableFor: [
      'Deep thinkers who love reading, writing, critical analysis, debates, and understanding human society',
      'Students interested in public policy, government governance, social impact, and international relations',
      'Aspiring Civil Servants (IAS/IPS/IFS), Corporate Lawyers, Clinical Psychologists, Journalists, and Creative Directors'
    ],
    keyStrengthsNeeded: ['Critical reading & essay writing', 'Empathetic listening', 'Historical and social context analysis', 'Articulate public communication'],
    topCareers: ['Civil Services (IAS/IPS/IFS)', 'Corporate & Criminal Lawyer', 'Clinical Psychologist', 'Investigative Journalist', 'Diplomat / Foreign Affairs', 'UX/Product Designer', 'Policy Analyst'],
    entranceExams: ['CUET UG', 'CLAT / AILET', 'UCEED / NID DAT', 'UPSC CSE (post-graduation)', 'IIMC Entrance'],
    misconceptions: [
      'Myth: Arts has low job prospects and is an "easy" option (Truth: Top humanities graduates from DU, Ashoka, and NLUs secure elite roles in law, consulting, media, and civil services).',
      'Myth: You cannot take mathematics with arts (Truth: CBSE allows students to take Humanities with Mathematics, creating a super-combination for Economics and Data Analytics).'
    ],
    officialGuidance: 'Recognized for building the deepest critical reasoning and synthesis capabilities, foundational for civil services, law, and corporate consulting.'
  }
];

// ================= 30+ VERIFIED DELHI NCR COLLEGES =================
export const COLLEGES_DATA: College[] = [
  {
    id: 'iit-delhi',
    name: 'Indian Institute of Technology Delhi',
    shortName: 'IIT Delhi',
    location: 'Delhi',
    address: 'Hauz Khas, New Delhi, Delhi 110016',
    type: 'Institute of National Importance',
    isGovt: true,
    established: 1961,
    nirfRank: { rank: '#2', category: 'Engineering', year: '2024' },
    accreditation: 'Institute of Eminence (IoE), Government of India',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Science and Engineering',
        duration: '4 Years',
        eligibility: 'Class 12 with 75% aggregate in PCM + Top rank in JEE Advanced',
        acceptedExams: ['JEE Main', 'JEE Advanced'],
        annualTuition: 220000,
        seatsApprox: '120'
      },
      {
        degree: 'B.Tech',
        specialization: 'Mathematics and Computing / Electrical',
        duration: '4 Years',
        eligibility: 'Class 12 with 75% in PCM + JEE Advanced',
        acceptedExams: ['JEE Main', 'JEE Advanced'],
        annualTuition: 220000,
        seatsApprox: '150'
      },
      {
        degree: 'B.Des',
        specialization: 'Bachelor of Design',
        duration: '4 Years',
        eligibility: 'Class 12 in any stream + UCEED qualified',
        acceptedExams: ['UCEED'],
        annualTuition: 220000,
        seatsApprox: '20'
      }
    ],
    annualFeeRange: { min: 200000, max: 250000, display: '₹2.2 Lakh / year' },
    hostel: {
      available: true,
      details: 'On-campus hostels for all undergraduate students with Wi-Fi, dining halls, and indoor sports.',
      annualFee: 35000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Merit-cum-Means (MCM)', criteria: 'Family income under ₹4.5 Lakh/yr', coverage: '100% Tuition Fee Waiver + ₹1,000/mo allowance' },
      { name: 'SC/ST/PwD Tuition Waiver', criteria: 'All SC/ST/PwD registered students', coverage: '100% Tuition Fee Exemption' },
      { name: 'IIT Delhi Alumni Endowment', criteria: 'Merit-based across departments', coverage: '₹50,000 to ₹1,50,000 one-time' }
    ],
    placements: {
      highestPackageLPA: 200,
      averagePackageLPA: 25.8,
      medianPackageLPA: 20.0,
      placementPercentage: '94%',
      topRecruiters: ['Microsoft', 'Google', 'Qualcomm', 'Apple', 'Bain & Company', 'McKinsey', 'Goldman Sachs'],
      sourceYear: '2024 (Official T&P Report)'
    },
    websiteUrl: 'https://home.iitd.ac.in',
    admissionsUrl: 'https://jeeadv.ac.in',
    applicationDeadlines: 'JEE Advanced Registration: May 2026; JoSAA Counselling: June–July 2026',
    highlights: ['Ranked #2 Engineering Institute in India', 'Hub for research, patents, and tech startups', 'Alumni include unicorn founders and global CEOs']
  },
  {
    id: 'dtu-delhi',
    name: 'Delhi Technological University (formerly DCE)',
    shortName: 'DTU',
    location: 'Delhi',
    address: 'Shahbad Daulatpur, Bawana Road, Delhi 110042',
    type: 'State Govt',
    isGovt: true,
    established: 1941,
    nirfRank: { rank: '#29', category: 'Engineering', year: '2024' },
    accreditation: 'NAAC A+ Grade, UGC, AICTE',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Science and Engineering',
        duration: '4 Years',
        eligibility: 'Class 12 with 60% in PCM + JAC Delhi counselling via JEE Main',
        acceptedExams: ['JEE Main'],
        annualTuition: 190000,
        seatsApprox: '480'
      },
      {
        degree: 'B.Tech',
        specialization: 'Information Technology / Software Engineering',
        duration: '4 Years',
        eligibility: 'Class 12 with 60% in PCM + JEE Main',
        acceptedExams: ['JEE Main'],
        annualTuition: 190000,
        seatsApprox: '360'
      },
      {
        degree: 'BBA',
        specialization: 'Bachelor of Business Administration',
        duration: '3 Years',
        eligibility: 'Class 12 with 50% + English compulsory (CMAC counselling)',
        acceptedExams: ['CUET UG', 'Class 12 Merit'],
        annualTuition: 95000,
        seatsApprox: '180'
      }
    ],
    annualFeeRange: { min: 95000, max: 210000, display: '₹1.9 Lakh / year (B.Tech)' },
    hostel: {
      available: true,
      details: 'Multiple residential blocks on 164-acre lush green campus. Priority to outside-Delhi students.',
      annualFee: 52000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Delhi Govt Merit-cum-Means Financial Assistance', criteria: 'EWS cardholders or family income < ₹2.5 Lakh/yr', coverage: 'Up to 100% Fee Reimbursement' },
      { name: 'DTU Merit Scholarship', criteria: 'Department toppers across semesters', coverage: '₹10,000 to ₹25,000 per year' }
    ],
    placements: {
      highestPackageLPA: 82.0,
      averagePackageLPA: 16.4,
      medianPackageLPA: 13.5,
      placementPercentage: '88%',
      topRecruiters: ['Adobe', 'Amazon', 'Google', 'Texas Instruments', 'Samsung R&D', 'Deloitte', 'TCS'],
      sourceYear: '2024 (Official Placement Cell)'
    },
    websiteUrl: 'http://www.dtu.ac.in',
    admissionsUrl: 'https://jacdelhi.admissions.nic.in',
    applicationDeadlines: 'JAC Delhi Registration: May–June 2026',
    highlights: ['85% seats reserved for Delhi Region candidates', 'Historic engineering college with elite alumni network', 'Expansive 164-acre campus with innovation labs']
  },
  {
    id: 'nsut-delhi',
    name: 'Netaji Subhas University of Technology',
    shortName: 'NSUT',
    location: 'Delhi',
    address: 'Sector 3, Dwarka, New Delhi, Delhi 110078',
    type: 'State Govt',
    isGovt: true,
    established: 1983,
    nirfRank: { rank: '#60', category: 'Engineering', year: '2024' },
    accreditation: 'NAAC A Grade, UGC',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Science & Engineering (Artificial Intelligence)',
        duration: '4 Years',
        eligibility: 'Class 12 with 60% in PCM + JEE Main via JAC Delhi',
        acceptedExams: ['JEE Main'],
        annualTuition: 195000,
        seatsApprox: '180'
      },
      {
        degree: 'B.Tech',
        specialization: 'Electronics and Communication Engineering',
        duration: '4 Years',
        eligibility: 'Class 12 with 60% in PCM + JEE Main',
        acceptedExams: ['JEE Main'],
        annualTuition: 195000,
        seatsApprox: '240'
      },
      {
        degree: 'BBA',
        specialization: 'Business Administration',
        duration: '3 Years',
        eligibility: 'Class 12 with 50% + English',
        acceptedExams: ['CUET UG', 'CMAC Merit'],
        annualTuition: 90000,
        seatsApprox: '120'
      }
    ],
    annualFeeRange: { min: 90000, max: 215000, display: '₹1.95 Lakh / year (B.Tech)' },
    hostel: {
      available: true,
      details: 'Modern hostel blocks on 145-acre Dwarka campus with high-speed internet and sports facilities.',
      annualFee: 55000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Delhi Govt Fee Assistance Scheme', criteria: 'Family income < ₹6 Lakh/yr', coverage: '25% to 100% tuition fee waiver based on income bracket' },
      { name: 'NSUT Meritorious Award', criteria: 'Top 5% in university exams', coverage: 'Cash awards and semester fee concessions' }
    ],
    placements: {
      highestPackageLPA: 75.0,
      averagePackageLPA: 17.2,
      medianPackageLPA: 14.0,
      placementPercentage: '89%',
      topRecruiters: ['Microsoft', 'Uber', 'Atlassian', 'Tower Research', 'Goldman Sachs', 'Morgan Stanley'],
      sourceYear: '2024'
    },
    websiteUrl: 'http://www.nsut.ac.in',
    admissionsUrl: 'https://jacdelhi.admissions.nic.in',
    applicationDeadlines: 'JAC Delhi Counselling: May–June 2026',
    highlights: ['Prime Dwarka location adjacent to metro station', 'World-class competitive coding culture', '85% Delhi quota reservations']
  },
  {
    id: 'aiims-delhi',
    name: 'All India Institute of Medical Sciences New Delhi',
    shortName: 'AIIMS Delhi',
    location: 'Delhi',
    address: 'Sri Aurobindo Marg, Ansari Nagar, New Delhi, Delhi 110029',
    type: 'Institute of National Importance',
    isGovt: true,
    established: 1956,
    nirfRank: { rank: '#1', category: 'Medical', year: '2024' },
    accreditation: 'Institute of National Importance (Autonomous under MoHFW)',
    courses: [
      {
        degree: 'MBBS',
        specialization: 'Medicine and Surgery',
        duration: '5.5 Years (including 1 year internship)',
        eligibility: 'Class 12 with 60% in PCB + Top All India Rank in NEET UG',
        acceptedExams: ['NEET UG'],
        annualTuition: 1628,
        seatsApprox: '125'
      },
      {
        degree: 'B.Sc (Hons)',
        specialization: 'Nursing',
        duration: '4 Years',
        eligibility: 'Class 12 with PCB + AIIMS Nursing Entrance Exam',
        acceptedExams: ['AIIMS Nursing Entrance'],
        annualTuition: 1500,
        seatsApprox: '96'
      }
    ],
    annualFeeRange: { min: 1628, max: 6000, display: '₹1,628 / full course (Extremely Affordable)' },
    hostel: {
      available: true,
      details: 'Compulsory on-campus hostel for MBBS students with nominal token charges and subsidized dining.',
      annualFee: 2000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Central Sector Scholarship Scheme', criteria: 'Merit-based college entrance', coverage: 'Stipends & book grants' },
      { name: 'Compulsory Paid Internship Stipend', criteria: 'All final year MBBS interns', coverage: '₹30,000+ per month stipend' }
    ],
    placements: {
      highestPackageLPA: 35.0,
      averagePackageLPA: 18.0,
      medianPackageLPA: 16.0,
      placementPercentage: '100%',
      topRecruiters: ['Top Tertiary Hospitals', 'PG Residency at AIIMS/PGI/Global', 'NHS UK', 'US Residency (USMLE)'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.aiims.edu',
    admissionsUrl: 'https://mcc.nic.in',
    applicationDeadlines: 'NEET UG: May 2026; MCC Counselling: July 2026',
    highlights: ['Ranked #1 Medical Institution in India for 7 consecutive years', 'Subsidized world-class education for medical prodigies', 'Vast clinical exposure across all medical specializations']
  },
  {
    id: 'mamc-delhi',
    name: 'Maulana Azad Medical College',
    shortName: 'MAMC',
    location: 'Delhi',
    address: '2, Bahadur Shah Zafar Marg, New Delhi, Delhi 110002',
    type: 'State Govt',
    isGovt: true,
    established: 1958,
    nirfRank: { rank: '#32', category: 'Medical', year: '2024' },
    accreditation: 'Affiliated to University of Delhi, NMC Approved',
    courses: [
      {
        degree: 'MBBS',
        specialization: 'Medicine and Surgery',
        duration: '5.5 Years',
        eligibility: 'Class 12 with 50% in PCB + NEET UG (Delhi State Quota / All India Quota)',
        acceptedExams: ['NEET UG'],
        annualTuition: 4500,
        seatsApprox: '250'
      },
      {
        degree: 'BDS',
        specialization: 'Dental Surgery (MAIDS)',
        duration: '5 Years',
        eligibility: 'Class 12 with PCB + NEET UG',
        acceptedExams: ['NEET UG'],
        annualTuition: 4200,
        seatsApprox: '50'
      }
    ],
    annualFeeRange: { min: 4000, max: 10000, display: '₹4,500 / year' },
    hostel: {
      available: true,
      details: 'On-campus hostels located at central Delhi near Lok Nayak and GB Pant Hospitals.',
      annualFee: 12000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Delhi Govt Higher Education Aid', criteria: 'Economically weaker students', coverage: 'Full fee waiver' },
      { name: 'Post-Matric Scholarship', criteria: 'Reserved categories', coverage: 'Maintenance allowance & book fee' }
    ],
    placements: {
      highestPackageLPA: 24.0,
      averagePackageLPA: 15.0,
      medianPackageLPA: 14.0,
      placementPercentage: '100%',
      topRecruiters: ['LNJP Hospital', 'GB Pant Hospital', 'Apollo Hospitals', 'Max Healthcare', 'Fortis'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.mamc.ac.in',
    admissionsUrl: 'https://mcc.nic.in',
    applicationDeadlines: 'NEET UG Counselling: July–August 2026',
    highlights: ['Associated with 2,800+ bed Lok Nayak Hospital', 'Top medical college under University of Delhi', '85% Delhi University quota for Delhi 11th-12th passouts']
  },
  {
    id: 'srcc-delhi',
    name: 'Shri Ram College of Commerce (University of Delhi)',
    shortName: 'SRCC',
    location: 'Delhi',
    address: 'North Campus, University of Delhi, Maurice Nagar, Delhi 110007',
    type: 'Central Govt',
    isGovt: true,
    established: 1926,
    nirfRank: { rank: '#1', category: 'Colleges (Commerce Focus)', year: '2024' },
    accreditation: 'NAAC A++ Grade, Central University of Delhi',
    courses: [
      {
        degree: 'B.Com (Hons)',
        specialization: 'Commerce & Accounting',
        duration: '3 / 4 Years (FYUP)',
        eligibility: 'Class 12 with Mathematics or Accountancy + High CUET UG score',
        acceptedExams: ['CUET UG'],
        annualTuition: 30000,
        seatsApprox: '626'
      },
      {
        degree: 'BA (Hons)',
        specialization: 'Economics',
        duration: '3 / 4 Years (FYUP)',
        eligibility: 'Class 12 with Mathematics compulsory + High CUET UG score',
        acceptedExams: ['CUET UG'],
        annualTuition: 30000,
        seatsApprox: '155'
      }
    ],
    annualFeeRange: { min: 28000, max: 35000, display: '₹30,000 / year' },
    hostel: {
      available: true,
      details: 'North Campus residential hostels for outstation boys and girls on merit basis.',
      annualFee: 45000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'SRCC Need-based Financial Assistance', criteria: 'Family income < ₹3 Lakh/yr', coverage: '50% to 100% college fee reimbursement' },
      { name: 'Alumni Association Merit Scholarship', criteria: 'CUET rank holders and academic toppers', coverage: '₹20,000 to ₹50,000 annual grant' }
    ],
    placements: {
      highestPackageLPA: 35.0,
      averagePackageLPA: 12.8,
      medianPackageLPA: 10.5,
      placementPercentage: '92%',
      topRecruiters: ['McKinsey & Company', 'Boston Consulting Group (BCG)', 'Bain & Company', 'Deloitte', 'EY', 'PwC', 'KPMG', 'HUL'],
      sourceYear: '2024 (Official Placement Report)'
    },
    websiteUrl: 'https://www.srcc.edu',
    admissionsUrl: 'https://ugadmission.uod.ac.in',
    applicationDeadlines: 'CUET UG: March–April 2026; DU CSAS Counselling: June–July 2026',
    highlights: ['Premier commerce & economics institution in Asia', 'Direct recruiting destination for top global consulting firms', 'Centenary legacy in North Campus, Delhi University']
  },
  {
    id: 'hindu-delhi',
    name: 'Hindu College (University of Delhi)',
    shortName: 'Hindu College',
    location: 'Delhi',
    address: 'University Enclave, North Campus, Delhi 110007',
    type: 'Central Govt',
    isGovt: true,
    established: 1899,
    nirfRank: { rank: '#1', category: 'Colleges', year: '2024' },
    accreditation: 'NAAC A+ Grade (CGPA 3.60), DU Constituent College',
    courses: [
      {
        degree: 'BA (Hons)',
        specialization: 'Political Science / History / English / Sociology',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 in any stream + Top CUET UG score in chosen domain subjects',
        acceptedExams: ['CUET UG'],
        annualTuition: 26000,
        seatsApprox: '450'
      },
      {
        degree: 'B.Sc (Hons)',
        specialization: 'Physics / Chemistry / Mathematics / Statistics',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 with PCM + CUET UG domain papers',
        acceptedExams: ['CUET UG'],
        annualTuition: 28000,
        seatsApprox: '380'
      },
      {
        degree: 'B.Com (Hons)',
        specialization: 'Commerce and Business',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 with Math/Accountancy + CUET UG',
        acceptedExams: ['CUET UG'],
        annualTuition: 26000,
        seatsApprox: '90'
      }
    ],
    annualFeeRange: { min: 24000, max: 32000, display: '₹26,000 / year' },
    hostel: {
      available: true,
      details: 'State-of-the-art girls and boys hostels on North campus with Wi-Fi and gymnasium.',
      annualFee: 48000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'DU Financial Support Scheme', criteria: 'Family income < ₹4 Lakh/yr', coverage: 'Up to 100% fee waiver' },
      { name: 'Prem Chand Merit Award', criteria: 'Highest score in humanities and sciences', coverage: 'Annual fellowship award' }
    ],
    placements: {
      highestPackageLPA: 36.5,
      averagePackageLPA: 10.4,
      medianPackageLPA: 9.0,
      placementPercentage: '86%',
      topRecruiters: ['Bain & Company', 'DE Shaw', 'EY-Parthenon', 'KPMG', 'Accenture Strategy', 'Google'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://hinducollege.ac.in',
    admissionsUrl: 'https://ugadmission.uod.ac.in',
    applicationDeadlines: 'DU CSAS Portal: June–July 2026',
    highlights: ['Ranked #1 College in India by NIRF 2024', 'Vibrant student societies and parliamentary debating circuit', 'Rich alumni network spanning politics, diplomacy, and cinema']
  },
  {
    id: 'st-stephens-delhi',
    name: "St. Stephen's College (University of Delhi)",
    shortName: "St. Stephen's",
    location: 'Delhi',
    address: 'University Enclave, North Campus, Delhi 110007',
    type: 'Central Govt',
    isGovt: true,
    established: 1881,
    nirfRank: { rank: '#3', category: 'Colleges', year: '2024' },
    accreditation: 'NAAC A Grade, Minority Autonomous DU College',
    courses: [
      {
        degree: 'BA (Hons)',
        specialization: 'Economics / English / History / Philosophy',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 with high aggregate + CUET UG score',
        acceptedExams: ['CUET UG'],
        annualTuition: 42000,
        seatsApprox: '250'
      },
      {
        degree: 'B.Sc (Hons)',
        specialization: 'Mathematics / Physics / Chemistry',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 with PCM + CUET UG',
        acceptedExams: ['CUET UG'],
        annualTuition: 45000,
        seatsApprox: '200'
      }
    ],
    annualFeeRange: { min: 40000, max: 50000, display: '₹42,000 / year' },
    hostel: {
      available: true,
      details: 'Traditional residential residence halls with dining halls and extensive library collections.',
      annualFee: 50000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'St. Stephen’s Bursaries', criteria: 'Need and merit based', coverage: 'Partial to full fee remission' },
      { name: 'K.P.S. Menon Memorial Award', criteria: 'Excellence in social sciences', coverage: 'Merit grant' }
    ],
    placements: {
      highestPackageLPA: 30.0,
      averagePackageLPA: 11.2,
      medianPackageLPA: 9.5,
      placementPercentage: '85%',
      topRecruiters: ['McKinsey', 'L.E.K. Consulting', 'ITC', 'KPMG', 'Citibank', 'Teach for India'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.ststephens.edu',
    admissionsUrl: 'https://ugadmission.uod.ac.in',
    applicationDeadlines: 'DU CSAS Portal: June 2026',
    highlights: ['Iconic red-brick heritage architecture in North Campus', 'Alumni include chief ministers, civil service toppers, and authors', 'High faculty-to-student mentor ratio']
  },
  {
    id: 'lsr-delhi',
    name: 'Lady Shri Ram College for Women (LSR)',
    shortName: 'LSR',
    location: 'Delhi',
    address: 'Lajpat Nagar IV, New Delhi, Delhi 110024',
    type: 'Central Govt',
    isGovt: true,
    established: 1956,
    nirfRank: { rank: '#9', category: 'Colleges', year: '2024' },
    accreditation: 'NAAC A++ Grade (CGPA 3.61), University of Delhi',
    courses: [
      {
        degree: 'BA (Hons)',
        specialization: 'Psychology / Political Science / Journalism / Economics',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 + High CUET UG score',
        acceptedExams: ['CUET UG'],
        annualTuition: 22000,
        seatsApprox: '400'
      },
      {
        degree: 'B.Com (Hons)',
        specialization: 'Commerce and Business Studies',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 with Math or Accountancy + CUET UG',
        acceptedExams: ['CUET UG'],
        annualTuition: 24000,
        seatsApprox: '80'
      },
      {
        degree: 'B.Sc (Hons)',
        specialization: 'Mathematics / Statistics',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 with PCM + CUET UG',
        acceptedExams: ['CUET UG'],
        annualTuition: 24000,
        seatsApprox: '70'
      }
    ],
    annualFeeRange: { min: 20000, max: 28000, display: '₹22,000 / year' },
    hostel: {
      available: true,
      details: 'On-campus residence hall strictly for first-year outstation women students.',
      annualFee: 42000,
      boysAndGirls: false
    },
    scholarships: [
      { name: 'LSR Need-cum-Merit Scholarship', criteria: 'Economically challenged girl students', coverage: 'Full fee waiver + book subsidy' },
      { name: 'Delhi Govt Post-Matric Assistance', criteria: 'SC/ST/OBC students', coverage: 'Govt grant' }
    ],
    placements: {
      highestPackageLPA: 44.8,
      averagePackageLPA: 11.8,
      medianPackageLPA: 10.0,
      placementPercentage: '90%',
      topRecruiters: ['Dalberg Global Development', 'McKinsey & Co', 'Bain & Co', 'Accenture', 'Bloomberg', 'Hindustan Unilever'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://lsr.edu.in',
    admissionsUrl: 'https://ugadmission.uod.ac.in',
    applicationDeadlines: 'DU CSAS Portal: June–July 2026',
    highlights: ['Premier women’s higher educational institution in South Asia', 'Top-ranked psychology and journalism departments in India', 'Elite placement packages across consulting and social impact']
  },
  {
    id: 'nlud-delhi',
    name: 'National Law University Delhi',
    shortName: 'NLU Delhi',
    location: 'Delhi',
    address: 'Sector 14, Dwarka, New Delhi, Delhi 110078',
    type: 'State Govt',
    isGovt: true,
    established: 2008,
    nirfRank: { rank: '#2', category: 'Law', year: '2024' },
    accreditation: 'NAAC A Grade (CGPA 3.59), Bar Council of India (BCI)',
    courses: [
      {
        degree: 'BA LLB (Hons)',
        specialization: 'Integrated Law & Constitutional / Corporate Law',
        duration: '5 Years',
        eligibility: 'Class 12 in any stream with 45% aggregate + AILET Exam rank',
        acceptedExams: ['AILET (All India Law Entrance Test)'],
        annualTuition: 185000,
        seatsApprox: '123'
      },
      {
        degree: 'LLM',
        specialization: 'Master of Laws in Corporate / IPR / Criminal Law',
        duration: '1 Year',
        eligibility: 'LLB degree with 50% + AILET PG',
        acceptedExams: ['AILET PG'],
        annualTuition: 165000,
        seatsApprox: '80'
      }
    ],
    annualFeeRange: { min: 185000, max: 235000, display: '₹1.85 Lakh / year (Tuition)' },
    hostel: {
      available: true,
      details: 'Compulsory residential campus with single and twin sharing air-conditioned rooms and mess.',
      annualFee: 65000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'NLU Delhi Fee Concession Scheme', criteria: 'Family income < ₹3 Lakh/yr', coverage: '50% to 100% tuition concession' },
      { name: 'Chief Minister Scholarship for Delhi Students', criteria: 'Merit in AILET for Delhi residents', coverage: 'Tuition reimbursement' }
    ],
    placements: {
      highestPackageLPA: 28.0,
      averagePackageLPA: 16.5,
      medianPackageLPA: 15.0,
      placementPercentage: '95%',
      topRecruiters: ['Shardul Amarchand Mangaldas', 'Cyril Amarchand Mangaldas', 'Trilegal', 'Khaitan & Co', 'AZB & Partners', 'Supreme Court Clerkships'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://nludelhi.ac.in',
    admissionsUrl: 'https://nationallawuniversitydelhi.in',
    applicationDeadlines: 'AILET Exam: December / May 2026',
    highlights: ['Ranked #2 Law School in India', 'Does NOT accept CLAT; conducts dedicated AILET exam', 'Exceptional moot court record and judicial clerkships']
  },
  {
    id: 'iiit-delhi',
    name: 'Indraprastha Institute of Information Technology Delhi',
    shortName: 'IIIT-Delhi',
    location: 'Delhi',
    address: 'Okhla Industrial Estate, Phase III, Near Govind Puri Metro, New Delhi 110020',
    type: 'State Govt',
    isGovt: true,
    established: 2008,
    nirfRank: { rank: '#75', category: 'Engineering', year: '2024' },
    accreditation: 'NAAC A Grade, UGC',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Science and Applied Mathematics (CSAM) / CSE',
        duration: '4 Years',
        eligibility: 'Class 12 with 70% in PCM + JEE Main via JAC Delhi counselling',
        acceptedExams: ['JEE Main', 'UCEED (for CSD)'],
        annualTuition: 450000,
        seatsApprox: '450'
      },
      {
        degree: 'B.Tech',
        specialization: 'Computer Science and Design (CSD)',
        duration: '4 Years',
        eligibility: 'Class 12 with Math + JEE Main or UCEED rank',
        acceptedExams: ['JEE Main', 'UCEED'],
        annualTuition: 450000,
        seatsApprox: '75'
      }
    ],
    annualFeeRange: { min: 425000, max: 475000, display: '₹4.5 Lakh / year' },
    hostel: {
      available: true,
      details: 'Air-conditioned modern residences on Okhla campus with squash courts, gym, and 24x7 labs.',
      annualFee: 80000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Delhi Govt Merit-cum-Means Financial Scheme', criteria: 'Income < ₹6 Lakh/yr', coverage: '25% to 100% Fee Waiver' },
      { name: 'Chairman’s Merit Scholarship', criteria: 'Top 1000 rank in JEE Main', coverage: 'Full fee waiver for all 4 years' }
    ],
    placements: {
      highestPackageLPA: 51.3,
      averagePackageLPA: 20.6,
      medianPackageLPA: 17.5,
      placementPercentage: '93%',
      topRecruiters: ['Google', 'Microsoft', 'Goldman Sachs', 'Amazon', 'Adobe', 'Tower Research Capital', 'Qualcomm'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.iiitd.ac.in',
    admissionsUrl: 'https://jacdelhi.admissions.nic.in',
    applicationDeadlines: 'JAC Delhi: May–June 2026',
    highlights: ['Deep focus on AI, data science, and theoretical computer science', 'Top research output per faculty among Indian universities', '85% Delhi quota reservations']
  },
  {
    id: 'jmi-delhi',
    name: 'Jamia Millia Islamia',
    shortName: 'JMI',
    location: 'Delhi',
    address: 'Jamia Nagar, Okhla, New Delhi, Delhi 110025',
    type: 'Central Govt',
    isGovt: true,
    established: 1920,
    nirfRank: { rank: '#3', category: 'Overall Universities', year: '2024' },
    accreditation: 'NAAC A++ Grade (CGPA 3.61), Central University',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Engineering / Electrical / Mechanical',
        duration: '4 Years',
        eligibility: 'Class 12 with 55% in PCM + JEE Main score',
        acceptedExams: ['JEE Main'],
        annualTuition: 16150,
        seatsApprox: '350'
      },
      {
        degree: 'BA LLB (Hons)',
        specialization: 'Law and Legal Studies',
        duration: '5 Years',
        eligibility: 'Class 12 with 50% + JMI Entrance Test',
        acceptedExams: ['JMI Entrance Test'],
        annualTuition: 10400,
        seatsApprox: '120'
      },
      {
        degree: 'BA (Hons)',
        specialization: 'Mass Communication / Psychology / Economics',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 with 50% + CUET UG / JMI Entrance',
        acceptedExams: ['CUET UG', 'JMI Entrance'],
        annualTuition: 7200,
        seatsApprox: '300'
      }
    ],
    annualFeeRange: { min: 7200, max: 20000, display: '₹16,000 / year (B.Tech)' },
    hostel: {
      available: true,
      details: 'Affordable on-campus residential hostels with subsidized mess and sports complex.',
      annualFee: 24000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Dr. A.P.J. Abdul Kalam Scholarship', criteria: 'Economically weak undergraduate students', coverage: '₹10,000 per year assistance' },
      { name: 'Central Sector Scheme for Minorities & General', criteria: 'Merit-cum-means', coverage: 'Tuition and maintenance grant' }
    ],
    placements: {
      highestPackageLPA: 25.0,
      averagePackageLPA: 10.2,
      medianPackageLPA: 8.5,
      placementPercentage: '82%',
      topRecruiters: ['KPMG', 'Accenture', 'L&T', 'Wipro', 'Samsung', 'NDTV', 'The Indian Express'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.jmi.ac.in',
    admissionsUrl: 'https://jmicoe.in',
    applicationDeadlines: 'JMI Entrance / CUET: March–May 2026',
    highlights: ['Ranked #3 University in India by NIRF 2024', 'Famous A.J.K. Mass Communication Research Centre (MCRC)', 'Very affordable tuition fees and renowned Residential Coaching Academy (RCA) for UPSC']
  },
  {
    id: 'ipu-usict-delhi',
    name: 'University School of Information, Communication & Tech (GGSIPU)',
    shortName: 'USICT (IP University)',
    location: 'Delhi',
    address: 'Sector 16C, Dwarka, New Delhi, Delhi 110078',
    type: 'State Govt',
    isGovt: true,
    established: 1999,
    nirfRank: { rank: '#74', category: 'Engineering', year: '2024' },
    accreditation: 'NAAC A++ Grade, State University of Delhi',
    courses: [
      {
        degree: 'B.Tech + M.Tech Dual',
        specialization: 'Information Technology / Computer Science & Engg',
        duration: '4 / 6 Years (with B.Tech exit option)',
        eligibility: 'Class 12 with 55% in PCM + JEE Main score',
        acceptedExams: ['JEE Main'],
        annualTuition: 110000,
        seatsApprox: '180'
      },
      {
        degree: 'MCA',
        specialization: 'Master of Computer Applications',
        duration: '2 Years',
        eligibility: 'BCA or B.Sc with Math + NIMCET / IPU CET',
        acceptedExams: ['NIMCET', 'IPU CET'],
        annualTuition: 85000,
        seatsApprox: '60'
      }
    ],
    annualFeeRange: { min: 85000, max: 120000, display: '₹1.1 Lakh / year' },
    hostel: {
      available: true,
      details: 'Sprawling 60-acre Dwarka main campus with residential hostels for outstation students.',
      annualFee: 40000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Delhi Govt Merit-cum-Means Financial Assistance', criteria: 'Family income < ₹6 Lakh/yr', coverage: '25% to 100% Tuition Waiver' },
      { name: 'IPU EWS Assistance Scheme', criteria: 'EWS category students', coverage: 'Full semester fee waiver' }
    ],
    placements: {
      highestPackageLPA: 45.0,
      averagePackageLPA: 12.0,
      medianPackageLPA: 9.5,
      placementPercentage: '85%',
      topRecruiters: ['Amazon', 'Adobe', 'TCS Ninja/Digital', 'InfoEdge (Naukri.com)', 'Optum', 'Nagarro'],
      sourceYear: '2024'
    },
    websiteUrl: 'http://www.ipu.ac.in',
    admissionsUrl: 'https://ipu.admissions.nic.in',
    applicationDeadlines: 'IPU CET / JEE Main registration: March–May 2026',
    highlights: ['Main campus department of GGSIPU with 85% Delhi reservation', 'Option to exit after 4 years with B.Tech or continue to integrated M.Tech', 'Affordable fee structure among Delhi engineering colleges']
  },
  {
    id: 'mait-delhi',
    name: 'Maharaja Agrasen Institute of Technology',
    shortName: 'MAIT',
    location: 'Delhi',
    address: 'PSP Area, Plot No. 1, Sector 22, Rohini, Delhi 110086',
    type: 'Private University',
    isGovt: false,
    established: 1999,
    nirfRank: { rank: 'Rank Band 151-200', category: 'Engineering', year: '2024' },
    accreditation: 'Affiliated to GGSIPU, NBA Accredited, AICTE Approved',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Science and Engineering (CSE)',
        duration: '4 Years',
        eligibility: 'Class 12 with 55% in PCM + JEE Main via IPU counselling',
        acceptedExams: ['JEE Main'],
        annualTuition: 155000,
        seatsApprox: '240'
      },
      {
        degree: 'B.Tech',
        specialization: 'Artificial Intelligence & Machine Learning (AI&ML)',
        duration: '4 Years',
        eligibility: 'Class 12 with 55% in PCM + JEE Main',
        acceptedExams: ['JEE Main'],
        annualTuition: 155000,
        seatsApprox: '180'
      },
      {
        degree: 'BBA',
        specialization: 'Business Administration',
        duration: '3 Years',
        eligibility: 'Class 12 with 50% + IPU CET / CUET UG',
        acceptedExams: ['CUET UG', 'IPU CET'],
        annualTuition: 95000,
        seatsApprox: '120'
      }
    ],
    annualFeeRange: { min: 95000, max: 165000, display: '₹1.55 Lakh / year (B.Tech)' },
    hostel: {
      available: true,
      details: 'On-campus hostel with mess facilities primarily for boys, tie-ups with verified PGs in Rohini for girls.',
      annualFee: 65000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Delhi Govt EWS Fee Waiver', criteria: 'Family income < ₹2.5 Lakh/yr', coverage: 'Up to 100% tuition reimbursement' },
      { name: 'Maharaja Agrasen Technical Education Society Grant', criteria: 'Academic toppers', coverage: '₹20,000 annual scholarship' }
    ],
    placements: {
      highestPackageLPA: 51.0,
      averagePackageLPA: 9.8,
      medianPackageLPA: 8.0,
      placementPercentage: '86%',
      topRecruiters: ['Microsoft', 'Amazon', 'Infosys', 'Cognizant', 'Accenture', 'Zscaler', 'Ion Trading'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.mait.ac.in',
    admissionsUrl: 'https://ipu.admissions.nic.in',
    applicationDeadlines: 'GGSIPU Counselling via JEE Main: May–June 2026',
    highlights: ['Top ranked private engineering college affiliated to IP University', 'Active coding clubs and hackathon winners', 'Consistently high placement numbers in IT & Software']
  },
  {
    id: 'vips-delhi',
    name: 'Vivekananda Institute of Professional Studies',
    shortName: 'VIPS',
    location: 'Delhi',
    address: 'AU Block, Outer Ring Road, Pitampura, Delhi 110034',
    type: 'Private University',
    isGovt: false,
    established: 2000,
    nirfRank: { rank: 'Top 50', category: 'Law / BCA in NCR', year: '2024' },
    accreditation: 'Affiliated to GGSIPU, NAAC A++ Grade, Bar Council of India',
    courses: [
      {
        degree: 'BA LLB / BBA LLB',
        specialization: 'Integrated Law Honours',
        duration: '5 Years',
        eligibility: 'Class 12 with 50% + CLAT UG rank via IPU counselling',
        acceptedExams: ['CLAT UG'],
        annualTuition: 125000,
        seatsApprox: '300'
      },
      {
        degree: 'BCA',
        specialization: 'Computer Applications',
        duration: '3 Years',
        eligibility: 'Class 12 with Math or Computer Science with 50% + IPU CET / CUET',
        acceptedExams: ['IPU CET', 'CUET UG'],
        annualTuition: 105000,
        seatsApprox: '180'
      },
      {
        degree: 'BA (JMC)',
        specialization: 'Journalism and Mass Communication',
        duration: '3 Years',
        eligibility: 'Class 12 with 50% + English',
        acceptedExams: ['IPU CET', 'CUET UG'],
        annualTuition: 105000,
        seatsApprox: '180'
      }
    ],
    annualFeeRange: { min: 95000, max: 135000, display: '₹1.25 Lakh / year' },
    hostel: {
      available: false,
      details: 'Day scholar institute. Ample verified student PG accommodations available within 500m in Pitampura.',
      annualFee: 0,
      boysAndGirls: false
    },
    scholarships: [
      { name: 'Delhi Govt MCM Assistance', criteria: 'EWS or income < ₹2.5 Lakh/yr', coverage: '50% to 100% Tuition Assistance' },
      { name: 'Swami Vivekananda Merit Award', criteria: 'Semester exam rank holders', coverage: 'Cash awards and fee rebates' }
    ],
    placements: {
      highestPackageLPA: 16.0,
      averagePackageLPA: 6.8,
      medianPackageLPA: 5.5,
      placementPercentage: '82%',
      topRecruiters: ['Shardul Amarchand Mangaldas', 'Wipro', 'TCS', 'Times of India', 'NDTV', 'Deloitte India'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://vips.edu',
    admissionsUrl: 'https://ipu.admissions.nic.in',
    applicationDeadlines: 'IPU CET / CLAT Counselling: May–July 2026',
    highlights: ['NAAC A++ accredited private institute in Pitampura', 'Top law school affiliated to GGSIPU with modern moot courts', 'Premier media studio and television production lab for BA(JMC)']
  },
  {
    id: 'nift-delhi',
    name: 'National Institute of Fashion Technology New Delhi',
    shortName: 'NIFT Delhi',
    location: 'Delhi',
    address: 'Hauz Khas, Near Gulmohar Park, New Delhi, Delhi 110016',
    type: 'Institute of National Importance',
    isGovt: true,
    established: 1986,
    nirfRank: { rank: '#1', category: 'Fashion & Design', year: '2024' },
    accreditation: 'Statutory Institute under Ministry of Textiles, Govt of India',
    courses: [
      {
        degree: 'B.Des',
        specialization: 'Fashion Design / Communication Design / Textile Design',
        duration: '4 Years',
        eligibility: 'Class 12 in any stream + NIFT Entrance Exam (CAT + GAT + Situation Test)',
        acceptedExams: ['NIFT Entrance Exam'],
        annualTuition: 320000,
        seatsApprox: '240'
      },
      {
        degree: 'B.FTech',
        specialization: 'Bachelor of Fashion Technology',
        duration: '4 Years',
        eligibility: 'Class 12 with PCM + NIFT GAT Exam',
        acceptedExams: ['NIFT Entrance Exam'],
        annualTuition: 320000,
        seatsApprox: '45'
      }
    ],
    annualFeeRange: { min: 300000, max: 350000, display: '₹3.2 Lakh / year' },
    hostel: {
      available: true,
      details: 'Girls hostel available inside Hauz Khas campus; boys accommodated in nearby verified facilities.',
      annualFee: 85000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'SARTHAK Financial Assistance Scheme', criteria: 'Gross family income < ₹4 Lakh/yr', coverage: '50% to 100% Tuition Fee Waiver' },
      { name: 'UDAAN Scholarship', criteria: 'Foreign exchange student support', coverage: 'Travel and study grant' }
    ],
    placements: {
      highestPackageLPA: 22.0,
      averagePackageLPA: 8.5,
      medianPackageLPA: 7.2,
      placementPercentage: '88%',
      topRecruiters: ['Reliance Retail', 'Aditya Birla Fashion (Pantaloons/Louis Philippe)', 'Nykaa', 'FabIndia', 'Titan Company', 'Amazon Fashion'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.nift.ac.in/delhi',
    admissionsUrl: 'https://nift.ac.in/admission',
    applicationDeadlines: 'NIFT Application: November–January; Exam: February 2026',
    highlights: ['Pioneer fashion institution in India with apex global recognition', 'Located at Hauz Khas next to cultural design hubs', 'Alumni include top international fashion designers and creative directors']
  },
  {
    id: 'spa-delhi',
    name: 'School of Planning and Architecture New Delhi',
    shortName: 'SPA Delhi',
    location: 'Delhi',
    address: '4-Block-B, Indraprastha Estate, New Delhi, Delhi 110002',
    type: 'Institute of National Importance',
    isGovt: true,
    established: 1941,
    nirfRank: { rank: '#5', category: 'Architecture & Planning', year: '2024' },
    accreditation: 'Autonomous INI under Ministry of Education, Council of Architecture (CoA)',
    courses: [
      {
        degree: 'B.Arch',
        specialization: 'Bachelor of Architecture',
        duration: '5 Years',
        eligibility: 'Class 12 with 50% in PCM + JEE Main Paper 2 rank via JoSAA',
        acceptedExams: ['JEE Main Paper 2'],
        annualTuition: 70000,
        seatsApprox: '135'
      },
      {
        degree: 'B.Plan',
        specialization: 'Bachelor of Planning (Urban & Regional)',
        duration: '4 Years',
        eligibility: 'Class 12 with Mathematics + JEE Main Paper 2B',
        acceptedExams: ['JEE Main Paper 2B'],
        annualTuition: 70000,
        seatsApprox: '45'
      }
    ],
    annualFeeRange: { min: 65000, max: 80000, display: '₹70,000 / year' },
    hostel: {
      available: true,
      details: 'Hostels located at ITO campus and Maharani Bagh for boys and girls.',
      annualFee: 32000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Central Sector Scheme', criteria: 'Merit-cum-means for college students', coverage: 'Annual maintenance stipend' },
      { name: 'CoA / SPA Merit Awards', criteria: 'Highest studio portfolio marks', coverage: 'Studio and materials stipend' }
    ],
    placements: {
      highestPackageLPA: 18.0,
      averagePackageLPA: 8.4,
      medianPackageLPA: 7.5,
      placementPercentage: '86%',
      topRecruiters: ['Atkins Global', 'ARCOP Associates', 'Morphogenesis', 'HOK', 'CPWD', 'NITI Aayog Urban Planning Division'],
      sourceYear: '2024'
    },
    websiteUrl: 'http://spa.ac.in',
    admissionsUrl: 'https://josaa.nic.in',
    applicationDeadlines: 'JEE Main Paper 2: January / April; JoSAA: June 2026',
    highlights: ['Premier architectural and urban design institution in India', 'Participates directly in Indian smart cities and heritage conservation projects', 'Very affordable government tuition fees for 5-year B.Arch']
  },
  {
    id: 'amity-noida',
    name: 'Amity University Noida',
    shortName: 'Amity Noida',
    location: 'Noida',
    address: 'Sector 125, Noida, Uttar Pradesh 201313',
    type: 'Private University',
    isGovt: false,
    established: 2005,
    nirfRank: { rank: '#31', category: 'Engineering & Universities', year: '2024' },
    accreditation: 'NAAC A+ Grade, WASC (USA), QAA (UK), UGC, AICTE, BCI',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Science and Engineering (CSE)',
        duration: '4 Years',
        eligibility: 'Class 12 with 60% in PCM + Amity JEE / 10+2 Merit',
        acceptedExams: ['Amity JEE', 'JEE Main', 'Class 12 Merit'],
        annualTuition: 360000,
        seatsApprox: '700'
      },
      {
        degree: 'BBA',
        specialization: 'General / International Business / Digital Marketing',
        duration: '3 Years',
        eligibility: 'Class 12 in any stream with 60%',
        acceptedExams: ['Amity Test', 'CUET UG', 'Class 12 Merit'],
        annualTuition: 340000,
        seatsApprox: '450'
      },
      {
        degree: 'BA LLB (Hons)',
        specialization: 'Integrated Law',
        duration: '5 Years',
        eligibility: 'Class 12 with 55% in any stream',
        acceptedExams: ['CLAT', 'LSAT India', 'Amity Test'],
        annualTuition: 290000,
        seatsApprox: '240'
      },
      {
        degree: 'BA (Hons)',
        specialization: 'Applied Psychology / Journalism & Mass Comm',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 with 55%',
        acceptedExams: ['Class 12 Merit', 'CUET UG'],
        annualTuition: 220000,
        seatsApprox: '180'
      }
    ],
    annualFeeRange: { min: 220000, max: 400000, display: '₹3.4 – ₹3.8 Lakh / year' },
    hostel: {
      available: true,
      details: 'Air-conditioned and non-AC hostel rooms on sprawling 100-acre hi-tech campus with Olympic size pool and clinics.',
      annualFee: 145000,
      boysAndGirls: true
    },
    scholarships: [
      { name: '100% Scholarship on 12th Merit', criteria: '95%+ aggregate in CBSE/ICSE Class 12', coverage: '100% Tuition Fee Waiver' },
      { name: '50% Scholarship on 12th Merit', criteria: '90%+ aggregate in Class 12', coverage: '50% Tuition Fee Waiver' },
      { name: 'Sports Scholarship', criteria: 'State and national level sports medalists', coverage: '25% to 100% Fee Waiver' }
    ],
    placements: {
      highestPackageLPA: 61.7,
      averagePackageLPA: 7.8,
      medianPackageLPA: 6.5,
      placementPercentage: '84%',
      topRecruiters: ['Microsoft', 'Amazon', 'Cisco', 'Cognizant', 'Capgemini', 'Deloitte', 'Shell'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.amity.edu',
    admissionsUrl: 'https://amity.edu/apply-now.aspx',
    applicationDeadlines: 'Rolling Admissions: March–July 2026',
    highlights: ['Sprawling 100-acre campus with global exchange programs', 'Generous merit scholarship program for 90%+ scorers in 12th', 'Diverse curriculum covering tech, arts, law, psychology, and biotech']
  },
  {
    id: 'jiit-noida',
    name: 'Jaypee Institute of Information Technology',
    shortName: 'JIIT Noida',
    location: 'Noida',
    address: 'A-10, Sector 62 & Sector 128, Noida, Uttar Pradesh 201309',
    type: 'Deemed University',
    isGovt: false,
    established: 2001,
    nirfRank: { rank: '#94', category: 'Engineering', year: '2024' },
    accreditation: 'NAAC A Grade, UGC Deemed-to-be-University, AICTE Approved',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Science and Engineering (CSE)',
        duration: '4 Years',
        eligibility: 'Class 12 with 60% in PCM + JEE Main rank or 10+2 Merit round',
        acceptedExams: ['JEE Main', '10+2 Merit'],
        annualTuition: 285000,
        seatsApprox: '480'
      },
      {
        degree: 'B.Tech',
        specialization: 'Information Technology (IT) / Electronics',
        duration: '4 Years',
        eligibility: 'Class 12 with 60% in PCM',
        acceptedExams: ['JEE Main', '10+2 Merit'],
        annualTuition: 285000,
        seatsApprox: '240'
      },
      {
        degree: 'BCA',
        specialization: 'Computer Applications',
        duration: '3 Years',
        eligibility: 'Class 12 with 50% + Math/CS',
        acceptedExams: ['10+2 Merit', 'CUET UG'],
        annualTuition: 125000,
        seatsApprox: '90'
      }
    ],
    annualFeeRange: { min: 125000, max: 310000, display: '₹2.85 Lakh / year (B.Tech)' },
    hostel: {
      available: true,
      details: 'Fully air-conditioned hostels in Sector 62 and Sector 128 campuses with laundry and gym.',
      annualFee: 110000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Jaypee Merit Scholarship', criteria: 'Top 1000 JEE Main ranks or university toppers', coverage: 'Full to partial tuition concession' },
      { name: 'Sibling Concession', criteria: 'Siblings concurrently enrolled', coverage: '20% Tuition rebate' }
    ],
    placements: {
      highestPackageLPA: 54.0,
      averagePackageLPA: 11.0,
      medianPackageLPA: 9.2,
      placementPercentage: '91%',
      topRecruiters: ['Atlassian', 'Amazon', 'Cisco', 'Adobe', 'Intuit', 'Morgan Stanley', 'Cognizant'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.jiit.ac.in',
    admissionsUrl: 'https://www.jiit.ac.in/admission',
    applicationDeadlines: 'Direct Application: April–June 2026',
    highlights: ['Premier coding culture and high placement records in Delhi NCR', 'Air-conditioned campuses situated right along Noida Expressway / Sector 62', 'Rigorous academic curriculum modeled after top technical universities']
  },
  {
    id: 'galgotias-gnoida',
    name: 'Galgotias University',
    shortName: 'Galgotias',
    location: 'Greater Noida',
    address: 'Plot No. 2, Sector 17-A, Yamuna Expressway, Greater Noida, UP 203201',
    type: 'Private University',
    isGovt: false,
    established: 2011,
    nirfRank: { rank: '#91', category: 'Universities', year: '2024' },
    accreditation: 'NAAC A+ Grade, UGC, AICTE, BCI, PCI Approved',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Science & Engineering',
        duration: '4 Years',
        eligibility: 'Class 12 with 60% in PCM + GEEE / JEE Main / CUET',
        acceptedExams: ['JEE Main', 'CUET UG', 'GEEE'],
        annualTuition: 165000,
        seatsApprox: '700'
      },
      {
        degree: 'BBA',
        specialization: 'Business Administration (Marketing / Finance)',
        duration: '3 Years',
        eligibility: 'Class 12 with 50% in any stream',
        acceptedExams: ['CUET UG', 'Class 12 Merit'],
        annualTuition: 105000,
        seatsApprox: '300'
      },
      {
        degree: 'BA LLB (Hons)',
        specialization: 'Law and Jurisprudence',
        duration: '5 Years',
        eligibility: 'Class 12 with 45%',
        acceptedExams: ['CLAT', 'CUET UG', 'Merit'],
        annualTuition: 110000,
        seatsApprox: '180'
      },
      {
        degree: 'B.Pharm',
        specialization: 'Pharmacy',
        duration: '4 Years',
        eligibility: 'Class 12 with 50% in PCB/PCM',
        acceptedExams: ['CUET UG', 'UPCET / Merit'],
        annualTuition: 135000,
        seatsApprox: '100'
      }
    ],
    annualFeeRange: { min: 95000, max: 180000, display: '₹1.65 Lakh / year (B.Tech)' },
    hostel: {
      available: true,
      details: 'Large residential town on Yamuna Expressway campus with multiple mess options, gym, and shuttle buses.',
      annualFee: 95000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Galgotias Merit Scholarship', criteria: '93%+ aggregate in Class 12 or top JEE rank', coverage: '50% to 100% Tuition Waiver' },
      { name: 'Sports and Cultural Quota', criteria: 'National/State level medalists', coverage: '25% to 50% Tuition assistance' }
    ],
    placements: {
      highestPackageLPA: 39.0,
      averagePackageLPA: 6.5,
      medianPackageLPA: 5.4,
      placementPercentage: '82%',
      topRecruiters: ['Cognizant', 'Wipro', 'Infosys', 'Capgemini', 'Deloitte', 'DXC Technology', 'Accenture'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.galgotiasuniversity.edu.in',
    admissionsUrl: 'https://admissions.galgotiasuniversity.edu.in',
    applicationDeadlines: 'Application Window: February–July 2026',
    highlights: ['High volume campus recruitment drives with 800+ visiting companies', 'Affordable fee structure on modern Yamuna Expressway campus', 'Wide range of degree programs in tech, law, pharmacy, and management']
  },
  {
    id: 'bennett-gnoida',
    name: 'Bennett University (Times Group)',
    shortName: 'Bennett',
    location: 'Greater Noida',
    address: 'Plot Nos 8-11, TechZone II, Greater Noida, Uttar Pradesh 201310',
    type: 'Private University',
    isGovt: false,
    established: 2016,
    nirfRank: { rank: 'Top 100 Private', category: 'Emerging Universities', year: '2024' },
    accreditation: 'UGC Recognized, Established by The Times Group, AICTE, BCI',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Science and Engineering',
        duration: '4 Years',
        eligibility: 'Class 12 with 70% in PCM + JEE Main / SAT / 12th Merit',
        acceptedExams: ['JEE Main', 'SAT India', '12th Merit'],
        annualTuition: 380000,
        seatsApprox: '450'
      },
      {
        degree: 'BA LLB (Hons)',
        specialization: 'Corporate & Media Law',
        duration: '5 Years',
        eligibility: 'Class 12 with 60% + CLAT / LSAT India score',
        acceptedExams: ['CLAT', 'LSAT India'],
        annualTuition: 340000,
        seatsApprox: '180'
      },
      {
        degree: 'BA (Journalism & Mass Comm)',
        specialization: 'Digital Media and Broadcast',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 in any stream with 60%',
        acceptedExams: ['Times Media Test', 'CUET UG'],
        annualTuition: 310000,
        seatsApprox: '120'
      },
      {
        degree: 'BBA',
        specialization: 'Business Analytics / Finance / Entrepreneurship',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 with 60%',
        acceptedExams: ['CUET UG', '12th Merit'],
        annualTuition: 310000,
        seatsApprox: '180'
      }
    ],
    annualFeeRange: { min: 300000, max: 420000, display: '₹3.6 – ₹3.9 Lakh / year' },
    hostel: {
      available: true,
      details: 'Fully air-conditioned residential campus with world-class sports complex, Olympic pool, and food courts.',
      annualFee: 165000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Times Group Merit Scholarship', criteria: 'JEE Main rank < 50k or 95%+ in 12th', coverage: '50% to 100% First Year Tuition Waiver' },
      { name: 'Sibling Concession', criteria: 'Enrolled siblings', coverage: '10% recurring fee concession' }
    ],
    placements: {
      highestPackageLPA: 57.0,
      averagePackageLPA: 10.1,
      medianPackageLPA: 8.5,
      placementPercentage: '88%',
      topRecruiters: ['Microsoft', 'Amazon', 'Media.net', 'Times Internet', 'Goldman Sachs', 'Adobe', 'Cisco'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.bennett.edu.in',
    admissionsUrl: 'https://applications.bennett.edu.in',
    applicationDeadlines: 'Rolling admissions: February–June 2026',
    highlights: ['Backed by The Times Group with unparalleled media and industry connections', 'Curriculum partnerships with Georgia Tech and international universities', 'High-end sports and computing labs on 68-acre campus']
  },
  {
    id: 'snu-gnoida',
    name: 'Shiv Nadar University',
    shortName: 'SNU',
    location: 'Greater Noida',
    address: 'NH-91, Tehsil Dadri, Gautam Buddha Nagar, Greater Noida, UP 201314',
    type: 'Private University',
    isGovt: false,
    established: 2011,
    nirfRank: { rank: '#62', category: 'Universities', year: '2024' },
    accreditation: 'Institution of Eminence Deemed to be University (IoE), NAAC A Grade',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Science / Artificial Intelligence / Electrical',
        duration: '4 Years',
        eligibility: 'Class 12 with 75% in PCM + SNUSAT & APT / JEE Main percentile',
        acceptedExams: ['SNUSAT', 'JEE Main', 'College Board SAT'],
        annualTuition: 425000,
        seatsApprox: '350'
      },
      {
        degree: 'B.Sc (Research)',
        specialization: 'Economics / Mathematics / Physics / Chemistry / Biotechnology',
        duration: '4 Years',
        eligibility: 'Class 12 with 70% + SNUSAT',
        acceptedExams: ['SNUSAT', 'CUET UG'],
        annualTuition: 340000,
        seatsApprox: '150'
      },
      {
        degree: 'BMS',
        specialization: 'Bachelor of Management Studies',
        duration: '4 Years',
        eligibility: 'Class 12 with 70% + SNUSAT & Interview',
        acceptedExams: ['SNUSAT', 'CUET UG'],
        annualTuition: 380000,
        seatsApprox: '120'
      }
    ],
    annualFeeRange: { min: 340000, max: 450000, display: '₹3.8 – ₹4.3 Lakh / year' },
    hostel: {
      available: true,
      details: 'Compulsory residential 286-acre campus with Olympic sports facilities, indoor stadium, and modern dining.',
      annualFee: 175000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Rural & Economically Disadvantaged Scholarship', criteria: 'Family income < ₹3 Lakh/yr', coverage: '100% Tuition, Hostel, and Living support' },
      { name: 'Merit Scholarship on JEE / Board', criteria: 'Top 2% students in board/JEE', coverage: '50% to 100% Tuition Waiver' }
    ],
    placements: {
      highestPackageLPA: 58.0,
      averagePackageLPA: 12.85,
      medianPackageLPA: 10.5,
      placementPercentage: '91%',
      topRecruiters: ['DE Shaw', 'Goldman Sachs', 'Dell', 'Adobe', 'American Express', 'L&T', 'Deloitte'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://snu.edu.in',
    admissionsUrl: 'https://snuadmissions.com',
    applicationDeadlines: 'SNUSAT Rounds: January–June 2026',
    highlights: ['Selected as Institution of Eminence (IoE) by Govt of India', 'Multidisciplinary research focus with Opportunity for Undergraduate Research (OUR)', 'Vast 286-acre self-contained eco-friendly campus']
  },
  {
    id: 'sharda-gnoida',
    name: 'Sharda University',
    shortName: 'Sharda',
    location: 'Greater Noida',
    address: 'Plot No. 32-34, Knowledge Park III, Greater Noida, UP 201310',
    type: 'Private University',
    isGovt: false,
    established: 2009,
    nirfRank: { rank: '#86', category: 'Universities', year: '2024' },
    accreditation: 'NAAC A+ Grade, UGC, NMC, DCI, BCI, PCI Approved',
    courses: [
      {
        degree: 'MBBS',
        specialization: 'Medicine & Surgery (School of Medical Sciences)',
        duration: '5.5 Years',
        eligibility: 'Class 12 with 50% in PCB + NEET UG qualified (UP State Counselling)',
        acceptedExams: ['NEET UG'],
        annualTuition: 1269000,
        seatsApprox: '250'
      },
      {
        degree: 'B.Tech',
        specialization: 'Computer Science and Engineering',
        duration: '4 Years',
        eligibility: 'Class 12 with 60% in PCM + SUAT / JEE Main',
        acceptedExams: ['SUAT', 'JEE Main', 'CUET UG'],
        annualTuition: 210000,
        seatsApprox: '450'
      },
      {
        degree: 'B.Des',
        specialization: 'Interior / Fashion / Communication Design',
        duration: '4 Years',
        eligibility: 'Class 12 with 50%',
        acceptedExams: ['SUAT Design', 'UCEED', 'NID'],
        annualTuition: 195000,
        seatsApprox: '90'
      }
    ],
    annualFeeRange: { min: 185000, max: 1300000, display: '₹2.1 Lakh / yr (B.Tech); ₹12.6 Lakh / yr (MBBS)' },
    hostel: {
      available: true,
      details: 'Extensive on-campus hostel blocks with international and domestic dining options in Knowledge Park III.',
      annualFee: 115000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'SUAT Academic Merit Scholarship', criteria: 'Top scores in SUAT or 90%+ in Class 12', coverage: '20% to 100% Tuition Waiver' },
      { name: 'Ward of Defense Personnel Concession', criteria: 'Children of armed forces / paramilitary', coverage: '10% Fee waiver' }
    ],
    placements: {
      highestPackageLPA: 40.0,
      averagePackageLPA: 6.2,
      medianPackageLPA: 5.2,
      placementPercentage: '80%',
      topRecruiters: ['Wipro', 'TCS', 'Cognizant', 'Sharda Hospital', 'Tech Mahindra', 'HCL Technologies'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.sharda.ac.in',
    admissionsUrl: 'https://admission.sharda.ac.in',
    applicationDeadlines: 'SUAT Testing: March–July 2026',
    highlights: ['Features on-campus 1200+ bed Sharda Hospital for medical internships', 'Highly international student body representing 85+ countries', 'Located in Knowledge Park III educational hub']
  },
  {
    id: 'gbu-gnoida',
    name: 'Gautam Buddha University',
    shortName: 'GBU',
    location: 'Greater Noida',
    address: 'Yamuna Expressway, Greater Noida, Gautam Buddha Nagar, UP 201312',
    type: 'State Govt',
    isGovt: true,
    established: 2002,
    nirfRank: { rank: 'Rank Band 101-150', category: 'Universities', year: '2024' },
    accreditation: 'State University (Govt of UP), UGC, AICTE, BCI, PCI, CoA',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Science and Engineering / AI',
        duration: '4 Years',
        eligibility: 'Class 12 with 50% in PCM + GBU-ET entrance test or JEE Main',
        acceptedExams: ['GBU-ET', 'JEE Main'],
        annualTuition: 145000,
        seatsApprox: '180'
      },
      {
        degree: 'B.Sc (Hons)',
        specialization: 'Biotechnology',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 with PCB/PCM with 50%',
        acceptedExams: ['GBU-ET', 'CUET UG'],
        annualTuition: 70000,
        seatsApprox: '60'
      },
      {
        degree: 'BA LLB',
        specialization: 'Integrated Law',
        duration: '5 Years',
        eligibility: 'Class 12 with 45%',
        acceptedExams: ['GBU-ET', 'CLAT'],
        annualTuition: 90000,
        seatsApprox: '120'
      }
    ],
    annualFeeRange: { min: 70000, max: 155000, display: '₹1.45 Lakh / year (B.Tech)' },
    hostel: {
      available: true,
      details: 'Sprawling 511-acre residential state university campus with meditation center, lakes, and sports stadiums.',
      annualFee: 48000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'UP Govt Post-Matric Scholarship', criteria: 'EWS/SC/ST/OBC UP residents', coverage: 'Full fee reimbursement by state govt' },
      { name: 'GBU Merit Fellowship', criteria: 'Class toppers across semester exams', coverage: 'Tuition reduction' }
    ],
    placements: {
      highestPackageLPA: 22.0,
      averagePackageLPA: 6.0,
      medianPackageLPA: 5.0,
      placementPercentage: '76%',
      topRecruiters: ['TCS', 'Infosys', 'HCL', 'Wipro', 'Birlasoft', 'Tech Mahindra'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.gbu.ac.in',
    admissionsUrl: 'https://gbu.ac.in/admissions',
    applicationDeadlines: 'GBU-ET Application: March–June 2026',
    highlights: ['Massive 511-acre state-of-the-art green campus', 'Affordable state government fee structure with excellent hostel housing', 'Recognized by BCI for law, CoA for architecture, and PCI for pharmacy']
  },
  {
    id: 'mdi-gurugram',
    name: 'Management Development Institute Gurugram',
    shortName: 'MDI Gurugram',
    location: 'Gurugram',
    address: 'Block C, Sukhrali, Sector 17, Gurugram, Haryana 122007',
    type: 'Deemed University',
    isGovt: false,
    established: 1973,
    nirfRank: { rank: '#11', category: 'Management', year: '2024' },
    accreditation: 'AACSB (USA), AMBA (UK), SAQS, AICTE Approved',
    courses: [
      {
        degree: 'PGDM',
        specialization: 'Post Graduate Diploma in Management (Equivalent to MBA)',
        duration: '2 Years',
        eligibility: 'Bachelor’s degree in any discipline with 50% + High CAT score',
        acceptedExams: ['CAT', 'GMAT'],
        annualTuition: 1300000,
        seatsApprox: '360'
      },
      {
        degree: 'PGDM-HRM',
        specialization: 'Human Resource Management',
        duration: '2 Years',
        eligibility: 'Bachelor’s degree + CAT score',
        acceptedExams: ['CAT'],
        annualTuition: 1300000,
        seatsApprox: '60'
      }
    ],
    annualFeeRange: { min: 1200000, max: 1400000, display: '₹13 Lakh / year (Postgrad/MBA)' },
    hostel: {
      available: true,
      details: 'Compulsory air-conditioned residential campus located in the heart of corporate Gurugram.',
      annualFee: 120000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'MDI Merit-cum-Means Scholarship', criteria: 'Gross family income < ₹5 Lakh/yr', coverage: 'Up to 50% Tuition Fee Concession' },
      { name: 'Corporate Sponsored Fellowships', criteria: 'Academic excellence during year 1', coverage: 'Direct industry fellowships' }
    ],
    placements: {
      highestPackageLPA: 63.3,
      averagePackageLPA: 26.13,
      medianPackageLPA: 24.2,
      placementPercentage: '100%',
      topRecruiters: ['McKinsey & Co', 'BCG', 'Bain & Co', 'Goldman Sachs', 'J.P. Morgan', 'Google', 'ITC', 'P&G'],
      sourceYear: '2024 (Official Placement Report)'
    },
    websiteUrl: 'https://www.mdi.ac.in',
    admissionsUrl: 'https://www.mdi.ac.in/admission',
    applicationDeadlines: 'CAT Exam: November; Application: November 2026',
    highlights: ['Top 10 business school in India alongside premier IIMs', 'Triple international accreditations (AACSB, AMBA)', 'Located adjacent to Gurugram’s multinational Cyber City corridor']
  },
  {
    id: 'ncu-gurugram',
    name: 'The NorthCap University',
    shortName: 'NCU Gurugram',
    location: 'Gurugram',
    address: 'HUDA Sector 23-A, Gurugram, Haryana 122017',
    type: 'Private University',
    isGovt: false,
    established: 1996,
    nirfRank: { rank: '#96', category: 'Engineering', year: '2024' },
    accreditation: 'NAAC A Grade, UGC, Bar Council of India, QS 4-Star Rated',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Science and Engineering (CSE)',
        duration: '4 Years',
        eligibility: 'Class 12 with 60% in PCM + JEE Main score or 12th Board Merit',
        acceptedExams: ['JEE Main', '12th Board Merit', 'CUET UG'],
        annualTuition: 290000,
        seatsApprox: '360'
      },
      {
        degree: 'BBA',
        specialization: 'Finance / Business Analytics / Entrepreneurship',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 with 50% in any stream',
        acceptedExams: ['CUET UG', '12th Merit'],
        annualTuition: 215000,
        seatsApprox: '180'
      },
      {
        degree: 'BBA LLB (Hons)',
        specialization: 'Corporate & Cyber Law',
        duration: '5 Years',
        eligibility: 'Class 12 with 50% + CLAT / LSAT India score',
        acceptedExams: ['CLAT', 'LSAT India', 'CUET UG'],
        annualTuition: 220000,
        seatsApprox: '120'
      },
      {
        degree: 'BCA',
        specialization: 'Cloud Computing & Cyber Security',
        duration: '3 Years',
        eligibility: 'Class 12 with 50% + Math/CS',
        acceptedExams: ['12th Merit', 'CUET UG'],
        annualTuition: 165000,
        seatsApprox: '120'
      }
    ],
    annualFeeRange: { min: 165000, max: 310000, display: '₹2.9 Lakh / year (B.Tech)' },
    hostel: {
      available: true,
      details: 'Separate air-conditioned boys and girls hostels with bus transportation across Delhi, Gurgaon, and Faridabad.',
      annualFee: 130000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'NCU Merit-based Tuition Fee Concession', criteria: '90%+ in CBSE/ICSE Class 12 or JEE Main < 50k', coverage: '25% to 100% Tuition Fee Waiver' },
      { name: 'Haryana Domicile Fee Concession', criteria: 'Haryana resident students under state quota', coverage: '25% to 50% Tuition assistance' }
    ],
    placements: {
      highestPackageLPA: 57.0,
      averagePackageLPA: 8.5,
      medianPackageLPA: 7.0,
      placementPercentage: '86%',
      topRecruiters: ['Amazon', 'Deloitte', 'Optum', 'Cadence Design Systems', 'Fidelity', 'Nagarro'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.ncuindia.edu',
    admissionsUrl: 'https://admissions.ncuindia.edu',
    applicationDeadlines: 'Direct Online Application: March–July 2026',
    highlights: ['Located in prime Sector 23A Gurugram with proximity to Delhi airport and Cyber City', 'Academic collaboration with Arizona State University (Cintana Alliance)', 'Consistently recognized for stellar coding and corporate placement drives']
  },
  {
    id: 'sushant-gurugram',
    name: 'Sushant University (formerly Ansal University)',
    shortName: 'Sushant University',
    location: 'Gurugram',
    address: 'Golf Course Road, Sector 55, Gurugram, Haryana 122003',
    type: 'Private University',
    isGovt: false,
    established: 2012,
    nirfRank: { rank: 'Top 10 Private Architecture', category: 'Architecture & Planning', year: '2024' },
    accreditation: 'UGC, Council of Architecture (CoA), Bar Council of India (BCI)',
    courses: [
      {
        degree: 'B.Arch',
        specialization: 'Architecture (Sushant School of Art & Architecture)',
        duration: '5 Years',
        eligibility: 'Class 12 with 50% in PCM + Qualified in NATA or JEE Main Paper 2',
        acceptedExams: ['NATA', 'JEE Main Paper 2'],
        annualTuition: 385000,
        seatsApprox: '120'
      },
      {
        degree: 'B.Des',
        specialization: 'Interior / Product / Visual Communication Design',
        duration: '4 Years',
        eligibility: 'Class 12 in any stream with 50% + Design Aptitude Test',
        acceptedExams: ['UCEED', 'NID DAT', 'Sushant Test'],
        annualTuition: 350000,
        seatsApprox: '90'
      },
      {
        degree: 'BA LLB (Hons)',
        specialization: 'Law and Corporate Governance',
        duration: '5 Years',
        eligibility: 'Class 12 with 50%',
        acceptedExams: ['CLAT', 'LSAT India', 'CUET UG'],
        annualTuition: 220000,
        seatsApprox: '120'
      }
    ],
    annualFeeRange: { min: 220000, max: 410000, display: '₹3.5 – ₹3.9 Lakh / year' },
    hostel: {
      available: true,
      details: 'Comfortable on-campus hostels on Golf Course Road with recreation lounges and gym.',
      annualFee: 140000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Haryana Resident Fee Concession', criteria: 'State domicile quota', coverage: '25% to 50% fee concession' },
      { name: 'Merit Scholarship on 12th Marks', criteria: '85%+ aggregate in 12th', coverage: '20% to 50% Tuition Waiver' }
    ],
    placements: {
      highestPackageLPA: 30.0,
      averagePackageLPA: 7.2,
      medianPackageLPA: 6.0,
      placementPercentage: '81%',
      topRecruiters: ['Morphogenesis', 'Hafeez Contractor', 'AECOM', 'Deloitte', 'HDFC Bank', 'Infosys'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://sushantuniversity.edu.in',
    admissionsUrl: 'https://sushantuniversity.edu.in/admissions',
    applicationDeadlines: 'NATA Rounds / Direct Admissions: April–July 2026',
    highlights: ['Home to Sushant School of Art and Architecture (SSAA), one of India’s most prestigious architecture schools', 'Prime real estate location on Gurugram Golf Course Road', 'Strong global exchange programs with European architectural universities']
  },
  {
    id: 'gdgoenka-gurugram',
    name: 'GD Goenka University',
    shortName: 'GD Goenka',
    location: 'Gurugram',
    address: 'GD Goenka Education City, Sohna Road, Gurugram, Haryana 122103',
    type: 'Private University',
    isGovt: false,
    established: 2013,
    nirfRank: { rank: 'Top 100 Emerging', category: 'Universities', year: '2024' },
    accreditation: 'UGC, AICTE, BCI, PCI Approved, QS I-GAUGE Diamond Rated',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'CSE with AI & Data Science (in association with IBM)',
        duration: '4 Years',
        eligibility: 'Class 12 with 50% in PCM + Goenka Aspire / JEE Main',
        acceptedExams: ['JEE Main', 'GD Goenka Aspire', 'CUET UG'],
        annualTuition: 260000,
        seatsApprox: '300'
      },
      {
        degree: 'B.Pharm',
        specialization: 'Pharmaceutical Sciences',
        duration: '4 Years',
        eligibility: 'Class 12 with 50% in PCB/PCM',
        acceptedExams: ['CUET UG', 'Goenka Aspire'],
        annualTuition: 195000,
        seatsApprox: '100'
      },
      {
        degree: 'BBA',
        specialization: 'International Business / Marketing',
        duration: '3 Years',
        eligibility: 'Class 12 with 50%',
        acceptedExams: ['CUET UG', '12th Merit'],
        annualTuition: 220000,
        seatsApprox: '180'
      }
    ],
    annualFeeRange: { min: 185000, max: 290000, display: '₹2.4 – ₹2.8 Lakh / year' },
    hostel: {
      available: true,
      details: 'Luxury 60-acre campus against Aravalli hills with air-conditioned residential suites, shooting range, and spa.',
      annualFee: 150000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Goenka Aspire Merit Scholarship', criteria: 'Top percentiles in national entrance tests or 90%+ in 12th', coverage: '30% to 100% Tuition Waiver' },
      { name: 'Haryana Domicile Scholarship', criteria: 'State domicile students', coverage: 'State fee waivers' }
    ],
    placements: {
      highestPackageLPA: 32.0,
      averagePackageLPA: 6.8,
      medianPackageLPA: 5.5,
      placementPercentage: '80%',
      topRecruiters: ['IBM', 'Wipro', 'HCL', 'Fortis Healthcare', 'Sun Pharma', 'Marriott Hotels'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.gdgoenkauniversity.com',
    admissionsUrl: 'https://www.gdgoenkauniversity.com/admissions',
    applicationDeadlines: 'Goenka Aspire Test: March–July 2026',
    highlights: ['Scenic 60-acre campus with Aravalli mountain backdrop', 'Collaboration with IBM and Apple authorized training center', 'Strong hospitality and pharmaceutical research infrastructure']
  },
  {
    id: 'bml-munjal-gurugram',
    name: 'BML Munjal University (Hero Group)',
    shortName: 'BMU Gurugram',
    location: 'Gurugram',
    address: '67th Milestone, NH-48, Sidhrawali, Gurugram, Haryana 122413',
    type: 'Private University',
    isGovt: false,
    established: 2014,
    nirfRank: { rank: '#72', category: 'Management', year: '2024' },
    accreditation: 'UGC, AICTE, Bar Council of India, Founded by The Hero Group',
    courses: [
      {
        degree: 'B.Tech',
        specialization: 'Computer Science and Engineering',
        duration: '4 Years',
        eligibility: 'Class 12 with 60% in PCM + JEE Main / BMU-SAT score',
        acceptedExams: ['JEE Main', 'BMU-SAT', 'CUET UG'],
        annualTuition: 325000,
        seatsApprox: '240'
      },
      {
        degree: 'B.Com (Hons)',
        specialization: 'International Accounting & Finance (with ACCA UK)',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 with 60% with Mathematics or Accountancy',
        acceptedExams: ['CUET UG', '12th Merit', 'BMU-SAT'],
        annualTuition: 215000,
        seatsApprox: '90'
      },
      {
        degree: 'BA LLB (Hons)',
        specialization: 'Law and Corporate Compliance',
        duration: '5 Years',
        eligibility: 'Class 12 with 55% + CLAT / LSAT India / BMU-SAT',
        acceptedExams: ['CLAT', 'LSAT India', 'BMU-SAT'],
        annualTuition: 275000,
        seatsApprox: '90'
      }
    ],
    annualFeeRange: { min: 215000, max: 350000, display: '₹2.7 – ₹3.3 Lakh / year' },
    hostel: {
      available: true,
      details: 'Vibrant 50-acre fully residential campus along NH-48 with air-conditioned housing, cafes, and gymnasiums.',
      annualFee: 155000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Dean’s Scholarship on JEE / Board Percentile', criteria: 'JEE Main > 90 percentile or 90%+ in 12th', coverage: '50% to 100% Tuition Waiver' },
      { name: 'Hero Group Social Impact Scholarship', criteria: 'Exceptional talent from underprivileged backgrounds', coverage: '100% full-ride sponsorship' }
    ],
    placements: {
      highestPackageLPA: 42.0,
      averagePackageLPA: 9.2,
      medianPackageLPA: 7.8,
      placementPercentage: '89%',
      topRecruiters: ['Hero MotoCorp', 'ServiceNow', 'Amazon', 'KPMG', 'Grant Thornton', 'TCS', 'L&T Technology Services'],
      sourceYear: '2024'
    },
    websiteUrl: 'https://www.bmu.edu.in',
    admissionsUrl: 'https://admissions.bmu.edu.in',
    applicationDeadlines: 'BMU-SAT Cycles: January–June 2026',
    highlights: ['Founded by The Hero Group with extensive experiential lab learning', 'Academic mentorship with Imperial College London', 'ACCA accredited B.Com and elite corporate law clinical labs']
  },
  {
    id: 'ashoka-delhincr',
    name: 'Ashoka University',
    shortName: 'Ashoka',
    location: 'Gurugram',
    address: 'Plot No. 2, Rajiv Gandhi Education City, Post Rai, Delhi NCR 131029',
    type: 'Private University',
    isGovt: false,
    established: 2014,
    nirfRank: { rank: 'Top 5 Liberal Arts', category: 'Liberal Arts & Sciences', year: '2024' },
    accreditation: 'UGC Recognized Private University, International Advisory Board',
    courses: [
      {
        degree: 'BA (Hons)',
        specialization: 'Economics / Political Science / History / Psychology / English',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 in any stream + Ashoka Aptitude Assessment (AAT) & Holistic Interview',
        acceptedExams: ['AAT (Ashoka Aptitude Test)', 'SAT India', 'ACT'],
        annualTuition: 895000,
        seatsApprox: '450'
      },
      {
        degree: 'B.Sc (Hons)',
        specialization: 'Computer Science / Mathematics / Physics / Biology',
        duration: '3 / 4 Years',
        eligibility: 'Class 12 with relevant science/math domain subjects + AAT',
        acceptedExams: ['AAT', 'SAT India'],
        annualTuition: 895000,
        seatsApprox: '250'
      }
    ],
    annualFeeRange: { min: 850000, max: 950000, display: '₹8.95 Lakh / year (Tuition)' },
    hostel: {
      available: true,
      details: 'Compulsory modern residential campus with state-of-the-art dining, library, and humanities centers.',
      annualFee: 195000,
      boysAndGirls: true
    },
    scholarships: [
      { name: 'Need-Based Financial Aid (Over ₹350 Cr disbursed)', criteria: 'Household income and asset assessment', coverage: '25% to 100% waiver on tuition, residence, and meals' },
      { name: 'Trivedi Fellowship in Biological Sciences', criteria: 'Merit in sciences', coverage: 'Research stipend' }
    ],
    placements: {
      highestPackageLPA: 37.0,
      averagePackageLPA: 11.4,
      medianPackageLPA: 10.0,
      placementPercentage: '92%',
      topRecruiters: ['McKinsey & Company', 'Boston Consulting Group', 'Bain & Co', 'Dalberg Advisors', 'Hindustan Unilever', 'Google', 'Oxford/Harvard PhD Programs'],
      sourceYear: '2024 (Official Career Development Office)'
    },
    websiteUrl: 'https://www.ashoka.edu.in',
    admissionsUrl: 'https://apply.ashoka.edu.in',
    applicationDeadlines: '4 Holistic Admission Rounds: October–June 2026',
    highlights: ['Pioneer of Ivy League style liberal arts and interdisciplinary sciences in India', 'Over 45% of students receive need-based financial aid', 'Distinguished faculty trained at Harvard, Oxford, Cambridge, and Yale']
  }
];

// ================= 30+ COMPREHENSIVE CAREERS =================
export const CAREERS_DATA: Career[] = [
  {
    id: 'software-engineering',
    title: 'Software Engineer & Full-Stack Developer',
    cluster: 'Computer Science & IT',
    relevantStreams: ['pcm', 'pcmb'],
    description: 'Design, architect, and code scalable software applications, cloud services, and interactive digital systems that power modern businesses and daily human life.',
    class11_12Subjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science (optional but beneficial)'],
    qualificationsAndDegrees: ['B.Tech / B.E in Computer Science & Engineering', 'B.Tech in Information Technology', 'BCA + MCA', 'B.Sc in Computer Science'],
    entranceExams: [
      { name: 'JEE Main', conductingBody: 'National Testing Agency (NTA)', link: 'https://jeemain.nta.nic.in', description: 'National exam for NITs, IIITs, DTU, and eligibility for JEE Advanced' },
      { name: 'JEE Advanced', conductingBody: 'IIT Consortium', link: 'https://jeeadv.ac.in', description: 'Mandatory for admissions to all 23 Indian Institutes of Technology' },
      { name: 'CUET UG', conductingBody: 'NTA', link: 'https://cuetug.ntaonline.in', description: 'For central and state university BCA / B.Sc Computer Science courses' }
    ],
    keySkills: ['Data Structures & Algorithms', 'JavaScript / TypeScript / Python', 'System Design', 'Git & Cloud DevOps', 'Logical Problem Solving'],
    workEnvironment: 'Tech companies, fintech firms, global capability centers (GCCs), remote/hybrid workspaces.',
    averageStartingSalary: '₹8 – ₹22 LPA (Top colleges: ₹20 – ₹50+ LPA)',
    growthPotential: 'Exponential. Pathways lead to Tech Lead, Engineering Manager, Chief Technology Officer (CTO), or Tech Founder.',
    educationPathway: [
      'Class 10: Build solid math and logical foundations; start basic programming (Python/C++).',
      'Class 11: Master Physics and Calculus concepts; practice competitive algorithmic problems.',
      'Class 12: Clear board exams with 75%+; appear for JEE Main/Advanced and state entrance tests.',
      'College: Complete B.Tech/BCA; build GitHub open-source projects; complete software internships.',
      'Industry: Junior Software Engineer -> Senior Engineer -> Architect / Tech Lead.'
    ],
    alternativeRoutes: ['BCA + self-taught web/app development + open source contributions', 'Bootcamps & industry certs (AWS/GCP/Meta) after any technical degree'],
    officialLinks: [
      { title: 'National Testing Agency (NTA)', url: 'https://nta.ac.in' },
      { title: 'AICTE Official Portal', url: 'https://www.aicte-india.org' }
    ],
    popularCollegesInNCR: ['IIT Delhi', 'DTU', 'NSUT', 'IIIT-Delhi', 'JIIT Noida', 'Bennett University']
  },
  {
    id: 'doctor-mbbs',
    title: 'Medical Doctor (MBBS) & Specialist Physician',
    cluster: 'Medicine & Healthcare',
    relevantStreams: ['pcb', 'pcmb'],
    description: 'Diagnose diseases, administer therapeutic medical treatments, perform surgical interventions, and lead patient care in clinics, hospitals, and medical research institutes.',
    class11_12Subjects: ['Physics', 'Chemistry', 'Biology (Botany & Zoology)', 'English'],
    qualificationsAndDegrees: ['MBBS (5.5 years with 1 year rotatory internship)', 'MD / MS (3-year specialization)', 'DM / MCh (Super-specialization)'],
    entranceExams: [
      { name: 'NEET UG', conductingBody: 'National Testing Agency (NTA)', link: 'https://exams.nta.ac.in/NEET/', description: 'The single mandatory national entrance exam for all medical colleges across India' },
      { name: 'NEET PG / NExT', conductingBody: 'National Board of Examinations (NBE)', link: 'https://natboard.edu.in', description: 'For postgraduate residency (MD/MS)' }
    ],
    keySkills: ['Clinical diagnosis', 'Anatomical precision', 'Empathy and bedside communication', 'Calm under emergency pressure', 'Commitment to lifelong learning'],
    workEnvironment: 'Tertiary hospitals, trauma centers, community health clinics, medical research labs.',
    averageStartingSalary: '₹8 – ₹15 LPA as Junior Resident (grows to ₹25 – ₹60+ LPA after MD/MS)',
    growthPotential: 'Tremendous social respect, lifelong job security, and clinical leadership.',
    educationPathway: [
      'Class 10: Deepen interest in human biology, nutrition, and physiological systems.',
      'Class 11: Thorough line-by-line mastery of NCERT Biology, Organic Chemistry, and Physics.',
      'Class 12: Rigorous timed mock tests for NEET UG; achieve 50%+ in PCB for board eligibility.',
      'Medical College: 4.5 years of preclinical, paraclinical, and clinical subjects + 1 year paid hospital rotatory internship.',
      'Residency: Clear NExT / NEET PG to complete 3-year MD/MS in Cardiology, Surgery, Pediatrics, or Neurology.'
    ],
    alternativeRoutes: ['BDS (Dental Surgery)', 'BAMS / BHMS (Ayush Medicine)', 'B.Sc Nursing or Allied Healthcare (Radiology, Perfusion Tech)'],
    officialLinks: [
      { title: 'National Medical Commission (NMC)', url: 'https://www.nmc.org.in' },
      { title: 'Medical Counselling Committee (MCC)', url: 'https://mcc.nic.in' }
    ],
    popularCollegesInNCR: ['AIIMS New Delhi', 'MAMC Delhi', 'Sharda University Medical College']
  },
  {
    id: 'chartered-accountant',
    title: 'Chartered Accountant (CA)',
    cluster: 'Chartered Accountancy & Finance',
    relevantStreams: ['comm-math', 'comm-nonmath', 'pcm', 'arts'],
    description: 'India’s apex financial authority for corporate auditing, taxation strategy, financial planning, forensic accounting, and corporate regulatory governance.',
    class11_12Subjects: ['Accountancy', 'Business Studies', 'Economics', 'Mathematics (recommended)'],
    qualificationsAndDegrees: ['CA Designation (conferred by ICAI)', 'B.Com (Hons) simultaneously or standalone'],
    entranceExams: [
      { name: 'CA Foundation', conductingBody: 'Institute of Chartered Accountants of India (ICAI)', link: 'https://www.icai.org', description: 'Entry-level exam taken after Class 12' },
      { name: 'CA Intermediate', conductingBody: 'ICAI', link: 'https://www.icai.org', description: 'Stage 2 testing advanced accounting, taxation, and law' },
      { name: 'CA Final', conductingBody: 'ICAI', link: 'https://www.icai.org', description: 'Final examination undertaken during/after mandatory articleship' }
    ],
    keySkills: ['Financial Auditing', 'Direct & Indirect Tax Laws', 'Forensic Accounting', 'Balance Sheet Analysis', 'Integrity & Ethics'],
    workEnvironment: 'Big 4 audit firms (EY, Deloitte, PwC, KPMG), investment banks, multinational finance departments, independent practice.',
    averageStartingSalary: '₹9 – ₹22 LPA (Campus placement average: ~₹12.5 LPA)',
    growthPotential: 'Direct path to Chief Financial Officer (CFO), Partner at global audit firms, or independent advisory firm founder.',
    educationPathway: [
      'Class 10: Learn accounting logic; follow business and financial news.',
      'Class 11: Build robust accounting entries and trial balance foundation; understand macroeconomics.',
      'Class 12: Register for CA Foundation with ICAI alongside 12th board exams.',
      'Foundation & Inter: Clear CA Foundation; enroll in B.Com (Hons); clear CA Intermediate exams.',
      'Articleship: Complete 2 years of practical articleship training under a practicing CA.',
      'Final & Induction: Clear CA Final and receive Associate Chartered Accountant (ACA) charter.'
    ],
    alternativeRoutes: ['US CPA (Certified Public Accountant)', 'ACCA (UK Qualification)', 'CFA (Chartered Financial Analyst)'],
    officialLinks: [
      { title: 'The Institute of Chartered Accountants of India (ICAI)', url: 'https://www.icai.org' }
    ],
    popularCollegesInNCR: ['SRCC Delhi', 'Hindu College', 'Lady Shri Ram College', 'BML Munjal University']
  },
  {
    id: 'ai-data-scientist',
    title: 'AI & Machine Learning Scientist',
    cluster: 'Engineering & Tech',
    relevantStreams: ['pcm', 'pcmb'],
    description: 'Build predictive machine learning models, neural networks, natural language processing pipelines, and computer vision systems that automate complex intelligence.',
    class11_12Subjects: ['Physics', 'Chemistry', 'Mathematics', 'Computer Science'],
    qualificationsAndDegrees: ['B.Tech in Artificial Intelligence & Data Science', 'B.Tech in CSE', 'B.Sc / M.Sc in Statistics & Applied Mathematics'],
    entranceExams: [
      { name: 'JEE Main & Advanced', conductingBody: 'NTA & IITs', link: 'https://jeeadv.ac.in', description: 'For IITs, IIITs, and NITs offering top AI research labs' },
      { name: 'CUET UG', conductingBody: 'NTA', link: 'https://cuetug.ntaonline.in', description: 'For university B.Sc Mathematics and Statistics honors' }
    ],
    keySkills: ['Linear Algebra & Probability', 'Python (PyTorch / TensorFlow / Scikit-learn)', 'Model Fine-Tuning & Evaluation', 'Big Data Engineering'],
    workEnvironment: 'Global AI labs, autonomous tech companies, healthcare analytics, algorithmic trading desks.',
    averageStartingSalary: '₹12 – ₹28 LPA',
    growthPotential: 'One of the fastest-growing fields globally with high demand for Chief AI Officers and Research Scientists.',
    educationPathway: [
      'Class 10: Master geometry, algebra, and basic logic.',
      'Class 11: Deep dive into functions, calculus, and matrix mathematics.',
      'Class 12: Clear entrance exams; learn Python and Jupyter Notebooks.',
      'College: B.Tech in CSE / AI; conduct research with professors; publish papers in IEEE/NeurIPS.',
      'Post-Grad: Optional M.Tech or PhD in Machine Learning; enter industry as Applied AI Scientist.'
    ],
    alternativeRoutes: ['Degree in Pure Mathematics / Statistics followed by ML online certifications and Kaggle competitions'],
    officialLinks: [
      { title: 'IEEE Computer Society', url: 'https://www.computer.org' }
    ],
    popularCollegesInNCR: ['IIT Delhi', 'IIIT-Delhi', 'DTU', 'NSUT', 'Bennett University']
  },
  {
    id: 'corporate-lawyer',
    title: 'Corporate Lawyer & Legal Counsel',
    cluster: 'Law & Judiciary',
    relevantStreams: ['arts', 'comm-math', 'comm-nonmath', 'pcm'],
    description: 'Advise multinational corporations on mergers, acquisitions, intellectual property, capital markets, and contract negotiation, or represent clients in commercial arbitrations.',
    class11_12Subjects: ['English', 'Legal Studies / Political Science / Economics / Business Studies'],
    qualificationsAndDegrees: ['BA LLB (Hons) / BBA LLB (Hons) - 5 Year Integrated', 'LLM (Master of Laws)'],
    entranceExams: [
      { name: 'CLAT (Common Law Admission Test)', conductingBody: 'Consortium of NLUs', link: 'https://consortiumofnlus.ac.in', description: 'National exam for 24 National Law Universities' },
      { name: 'AILET', conductingBody: 'NLU Delhi', link: 'https://nationallawuniversitydelhi.in', description: 'Dedicated exam for National Law University Delhi' }
    ],
    keySkills: ['Contract drafting', 'Statutory interpretation', 'Commercial acumen', 'Persuasive negotiation', 'Legal research (Manupatra/SCC)'],
    workEnvironment: 'Tier-1 law firms (Cyril Amarchand, Shardul Amarchand, Trilegal), corporate legal departments, high courts.',
    averageStartingSalary: '₹12 – ₹20 LPA (Tier-1 law firms: ₹16 – ₹24 LPA)',
    growthPotential: 'Partner in law firm, General Counsel (GC) of global conglomerate, or Senior Advocate.',
    educationPathway: [
      'Class 10: Read newspapers daily; participate in debates and Model United Nations (MUNs).',
      'Class 11: Start structured CLAT/AILET preparation focusing on reading comprehension, logical reasoning, and current affairs.',
      'Class 12: Clear 12th boards; crack CLAT or AILET; secure admission to premier law school.',
      'Law School: 5 years of legal education; participate in national moot court competitions; complete annual internships at law firms and senior advocates.',
      'Bar: Clear All India Bar Examination (AIBE); join a law firm or in-house team as Associate.'
    ],
    alternativeRoutes: ['3-year LLB after graduation in any stream (BA, B.Com, B.Sc, B.Tech) via CUET PG (DU Faculty of Law)'],
    officialLinks: [
      { title: 'Bar Council of India (BCI)', url: 'https://www.barcouncilofindia.org' },
      { title: 'Consortium of NLUs', url: 'https://consortiumofnlus.ac.in' }
    ],
    popularCollegesInNCR: ['NLU Delhi', 'VIPS Delhi', 'JMI Law', 'Bennett University Law', 'Amity Law School']
  },
  {
    id: 'civil-services-ias',
    title: 'Civil Services Officer (IAS / IPS / IFS)',
    cluster: 'Civil Services & Public Policy',
    relevantStreams: ['arts', 'comm-math', 'comm-nonmath', 'pcm', 'pcb'],
    description: 'Administer government policy, maintain law and order, spearhead rural and urban development programs, and represent India in international diplomatic missions.',
    class11_12Subjects: ['Any stream eligible. Humanities (History, Pol Sci, Geography, Economics) provides strong overlapping foundation.'],
    qualificationsAndDegrees: ['Graduation in any discipline (BA, B.Tech, B.Com, MBBS, etc.) from a recognized university'],
    entranceExams: [
      { name: 'UPSC Civil Services Examination (CSE)', conductingBody: 'Union Public Service Commission', link: 'https://upsc.gov.in', description: '3-stage national exam (Prelims, Mains, Personality Test)' }
    ],
    keySkills: ['Administrative leadership', 'Policy formulation', 'Unbiased public ethics', 'Crisis decision making', 'Inter-departmental coordination'],
    workEnvironment: 'District administration headquarters, state secretariats, central government ministries, embassies abroad.',
    averageStartingSalary: '₹8 – ₹12 LPA + Official government accommodation, transport, and administrative authority',
    growthPotential: 'District Magistrate (DM) -> Divisional Commissioner -> Joint Secretary -> Cabinet Secretary of India (highest bureaucratic post).',
    educationPathway: [
      'Class 10: Build a habit of reading national newspapers (The Hindu / Indian Express); understand Indian geography and history.',
      'Class 11 & 12: Choose subjects of interest; cultivate structured long-form essay writing and analytical thinking.',
      'Graduation: Complete your undergraduate degree with excellence while starting UPSC CSE General Studies syllabus.',
      'Preparation: Deep study of General Studies (History, Polity, Economy, Ethics) + 1 Optional Subject.',
      'UPSC CSE: Clear Preliminary exam (Objective) -> Mains (Descriptive, 9 papers) -> Interview at Dholpur House, New Delhi.',
      'LBSNAA Training: Undergo foundational administrative training at Lal Bahadur Shastri National Academy of Administration in Mussoorie.'
    ],
    alternativeRoutes: ['State Public Service Commissions (UPPSC, BPSC, HPSC)', 'UPSC CDS (Combined Defense Services)'],
    officialLinks: [
      { title: 'Union Public Service Commission (UPSC)', url: 'https://upsc.gov.in' }
    ],
    popularCollegesInNCR: ['Hindu College', 'St. Stephen’s', 'Miranda House', 'Jamia RCA (Residential Coaching Academy)']
  },
  {
    id: 'investment-banker',
    title: 'Investment Banker & Private Equity Analyst',
    cluster: 'Chartered Accountancy & Finance',
    relevantStreams: ['comm-math', 'pcm'],
    description: 'Advise companies on billion-dollar initial public offerings (IPOs), acquisitions, leveraged buyouts, capital raising, and financial restructuring.',
    class11_12Subjects: ['Mathematics', 'Economics', 'Accountancy / Physics', 'Business Studies'],
    qualificationsAndDegrees: ['B.Com (Hons) / BA Economics (Hons) / B.Tech from tier-1 college', 'MBA in Finance (from IIMs / MDI / ISB)', 'CFA Charter'],
    entranceExams: [
      { name: 'CUET UG', conductingBody: 'NTA', link: 'https://cuetug.ntaonline.in', description: 'For admission to SRCC, Hindu College, St. Stephen’s' },
      { name: 'CAT / GMAT', conductingBody: 'IIMs', link: 'https://iimcat.ac.in', description: 'For top MBA finance programs' }
    ],
    keySkills: ['Financial Modeling & DCF Valuation', 'Pitch Book Creation', 'M&A Due Diligence', 'Advanced Excel & Bloomberg', 'High stamina & negotiation'],
    workEnvironment: 'Global investment banking divisions (J.P. Morgan, Morgan Stanley, Goldman Sachs, Avendus Capital), private equity funds.',
    averageStartingSalary: '₹14 – ₹35 LPA (Plus substantial performance bonuses)',
    growthPotential: 'Investment Analyst -> Associate -> Vice President (VP) -> Managing Director (MD) with substantial carried interest.',
    educationPathway: [
      'Class 10: Learn compound interest, algebra, and market dynamics.',
      'Class 11: Excel in Mathematics and Economics; understand corporate balance sheets.',
      'Class 12: Score top percentile in CUET / JEE; gain admission to premier commerce or engineering college.',
      'College: Lead college finance and investment societies; earn CFA Level 1; intern in equity research.',
      'Post-Grad: Optional top-tier MBA (IIM A/B/C or MDI Gurugram); enter as Investment Banking Associate.'
    ],
    alternativeRoutes: ['Corporate Treasury', 'Equity Research', 'Venture Capital Analyst', 'Actuarial Science'],
    officialLinks: [
      { title: 'Securities and Exchange Board of India (SEBI)', url: 'https://www.sebi.gov.in' },
      { title: 'CFA Institute', url: 'https://www.cfainstitute.org' }
    ],
    popularCollegesInNCR: ['SRCC Delhi', 'Hindu College', 'MDI Gurugram', 'Ashoka University']
  },
  {
    id: 'architect',
    title: 'Architect & Sustainable Urban Designer',
    cluster: 'Design & Architecture',
    relevantStreams: ['pcm'],
    description: 'Conceptualize, design, and oversee the construction of sustainable buildings, commercial towers, smart city layouts, and functional spaces.',
    class11_12Subjects: ['Mathematics', 'Physics', 'Chemistry', 'Engineering Graphics / Fine Arts'],
    qualificationsAndDegrees: ['B.Arch (Bachelor of Architecture - 5 Years)', 'M.Arch in Urban Design / Sustainable Architecture'],
    entranceExams: [
      { name: 'NATA (National Aptitude Test in Architecture)', conductingBody: 'Council of Architecture (CoA)', link: 'https://www.nata.in', description: 'Mandatory aptitude test for majority of architecture colleges in India' },
      { name: 'JEE Main Paper 2', conductingBody: 'NTA', link: 'https://jeemain.nta.nic.in', description: 'For admissions to SPAs, NITs, and Jamia' }
    ],
    keySkills: ['3D Spatial Visualization', 'AutoCAD / Revit / Rhino / Grasshopper', 'Sustainable Building Codes (GRIHA/LEED)', 'Structural Mechanics'],
    workEnvironment: 'Architecture design studios, urban planning authorities, infrastructure developers, independent practice.',
    averageStartingSalary: '₹5 – ₹10 LPA (grows significantly with private projects and partner equity)',
    growthPotential: 'Senior Urban Designer, Principal Architect, Infrastructure Consultant to State Governments.',
    educationPathway: [
      'Class 10: Practice perspective sketching, geometry, and design visualization.',
      'Class 11: Master Physics mechanics and coordinate geometry; build an architectural sketchbook.',
      'Class 12: Prepare for NATA and JEE Main Paper 2; secure 50%+ in PCM.',
      'B.Arch College: 5 years of intense architectural studios, building construction labs, and a 6-month practical training internship.',
      'Registration: Register with Council of Architecture (CoA) to practice as a licensed architect in India.'
    ],
    alternativeRoutes: ['B.Plan (Urban Planning)', 'Interior Architecture', 'Landscape Architecture', 'B.Des (Spatial Design)'],
    officialLinks: [
      { title: 'Council of Architecture (CoA)', url: 'https://www.coa.gov.in' }
    ],
    popularCollegesInNCR: ['SPA Delhi', 'Jamia Millia Islamia B.Arch', 'Sushant School of Art & Architecture Gurugram']
  },
  {
    id: 'product-ux-designer',
    title: 'Product & UX/UI Designer',
    cluster: 'Design & Architecture',
    relevantStreams: ['arts', 'comm-math', 'comm-nonmath', 'pcm', 'pcmb'],
    description: 'Craft intuitive digital product experiences, interactive wireframes, design systems, and user research protocols for mobile and web applications.',
    class11_12Subjects: ['Any stream eligible. Psychology, Computer Science, and Fine Arts provide great complementary skills.'],
    qualificationsAndDegrees: ['B.Des in Interaction / Communication / Industrial Design', 'M.Des in User Experience Design', 'Self-taught portfolio with verified case studies'],
    entranceExams: [
      { name: 'UCEED', conductingBody: 'IIT Bombay', link: 'https://uceed.iitb.ac.in', description: 'For B.Des at IIT Delhi, IIT Bombay, IIT Guwahati, and partner institutes' },
      { name: 'NID DAT', conductingBody: 'National Institute of Design', link: 'https://admissions.nid.edu', description: 'For admissions to NID campuses across India' }
    ],
    keySkills: ['User Empathy & Research', 'Figma & Design Systems', 'Information Architecture', 'Prototyping & Micro-interactions', 'Usability Testing'],
    workEnvironment: 'Consumer internet startups, enterprise SaaS companies, design agencies, remote global tech roles.',
    averageStartingSalary: '₹8 – ₹18 LPA (Top tier: ₹20 – ₹35 LPA)',
    growthPotential: 'Staff Product Designer, Head of Design, Chief Experience Officer (CXO).',
    educationPathway: [
      'Class 10: Learn design thinking, visual hierarchy, typography, and sketching.',
      'Class 11: Build awareness of mobile apps UX; practice UCEED and NID aptitude question papers.',
      'Class 12: Clear entrance exams; build a creative portfolio of everyday problem solving.',
      'College: 4 years B.Des in Interaction Design or B.Tech/BA with self-driven digital product case studies.',
      'Industry: UX Design Intern -> Associate Product Designer -> Senior Product Designer.'
    ],
    alternativeRoutes: ['Transition from Front-End Web Development or Psychology into Product Design with a strong Figma portfolio'],
    officialLinks: [
      { title: 'UCEED Official Portal', url: 'https://uceed.iitb.ac.in' },
      { title: 'National Institute of Design (NID)', url: 'https://nid.edu' }
    ],
    popularCollegesInNCR: ['IIT Delhi (B.Des)', 'NIFT Delhi', 'Sushant University Design', 'Bennett University']
  },
  {
    id: 'clinical-psychologist',
    title: 'Clinical Psychologist & Mental Health Counselor',
    cluster: 'Psychology & Mental Health',
    relevantStreams: ['arts', 'pcb', 'pcmb', 'comm-nonmath'],
    description: 'Assess cognitive behavior, conduct psychological evaluations, administer psychotherapy, and support emotional and mental health across clinical and organizational settings.',
    class11_12Subjects: ['Psychology', 'Biology', 'English', 'Sociology / Economics'],
    qualificationsAndDegrees: ['BA / B.Sc (Hons) in Psychology (3/4 years)', 'MA / M.Sc in Clinical Psychology (2 years)', 'M.Phil in Clinical Psychology / Psy.D (RCI Approved)'],
    entranceExams: [
      { name: 'CUET UG', conductingBody: 'NTA', link: 'https://cuetug.ntaonline.in', description: 'For top psychology programs at LSR, Hindu College, and Central Universities' },
      { name: 'CUET PG', conductingBody: 'NTA', link: 'https://pgcuet.samarth.ac.in', description: 'For Masters in Psychology' }
    ],
    keySkills: ['Cognitive Behavioral Therapy (CBT)', 'Diagnostic Psychometry', 'Deep Empathetic Listening', 'Ethics & Confidentiality', 'Crisis De-escalation'],
    workEnvironment: 'Psychiatric hospitals, wellness clinics, university counseling cells, corporate wellness programs, private practice.',
    averageStartingSalary: '₹5 – ₹10 LPA (Substantially higher with licensed private practice and corporate retainers)',
    growthPotential: 'Licensed Clinical Psychologist, Director of Mental Health Institutes, Organizational Psychology Consultant.',
    educationPathway: [
      'Class 10: Read books on human psychology, behavior, and social dynamics.',
      'Class 11: Take Psychology as a core or elective subject; understand developmental and biological psychology.',
      'Class 12: Score well in CUET UG for premier psychology departments like Lady Shri Ram College.',
      'Undergraduate: Complete BA/B.Sc (Hons) Psychology; volunteer at helplines or mental health NGOs.',
      'Postgraduate: Complete MA/M.Sc in Clinical Psychology followed by an RCI-recognized M.Phil or Psy.D to practice as a licensed clinical psychologist in India.'
    ],
    alternativeRoutes: ['Organizational / Industrial Psychologist (Corporate HR & talent development)', 'Sports Psychologist', 'School Counselor'],
    officialLinks: [
      { title: 'Rehabilitation Council of India (RCI)', url: 'https://www.rehabcouncil.nic.in' }
    ],
    popularCollegesInNCR: ['Lady Shri Ram College', 'Amity University Noida', 'Ashoka University', 'Jamia Millia Islamia']
  },
  {
    id: 'commercial-pilot',
    title: 'Commercial Airline Pilot',
    cluster: 'Aviation & Defense',
    relevantStreams: ['pcm'],
    description: 'Command passenger airliners and cargo aircraft across domestic and international routes while maintaining rigorous safety, navigation, and crew coordination protocols.',
    class11_12Subjects: ['Physics', 'Mathematics', 'English (Mandatory as per DGCA regulations)'],
    qualificationsAndDegrees: ['Commercial Pilot License (CPL) issued by DGCA', 'Type Rating on specific aircraft (e.g. A320 / B737)', 'Optional B.Sc in Aviation'],
    entranceExams: [
      { name: 'IGRUA Entrance Exam', conductingBody: 'Indira Gandhi Rashtriya Uran Akademi', link: 'https://igrua.gov.in', description: 'Apex national flight training academy entrance test' },
      { name: 'Airline Cadet Pilot Programs', conductingBody: 'IndiGo / Air India / SpiceJet', link: 'https://www.goindigo.in', description: 'Direct cadet training selection tests' }
    ],
    keySkills: ['Multi-tasking under spatial stress', 'Cockpit Resource Management (CRM)', 'Meteorological analysis', 'Instrument flight accuracy', 'Physical stamina'],
    workEnvironment: 'Airline cockpits, international airports, flight simulators, flight dispatch operations.',
    averageStartingSalary: '₹15 – ₹30 LPA as Junior First Officer (Captains earn ₹60 – ₹1.2 Cr+ per year)',
    growthPotential: 'First Officer -> Senior First Officer -> Captain -> Line Training Captain (LTC) / Chief Pilot.',
    educationPathway: [
      'Class 10: Maintain high physical fitness and 6/6 eye vision (or corrected vision as per DGCA Class 1 rules).',
      'Class 11: Master Physics kinematics and trigonometry.',
      'Class 12: Clear 12th with 50%+ in Physics and Mathematics (Mandatory DGCA eligibility criterion).',
      'Flight Training: Pass DGCA Class 2 and Class 1 medicals; clear 5 DGCA ground theory exams (Navigation, Meteorology, Air Regs, Technical General, RTR); log 200 hours of flying time at an authorized flying school.',
      'Type Rating & Induction: Complete Type Rating on Airbus A320 or Boeing 737; join an airline as Junior First Officer.'
    ],
    alternativeRoutes: ['Indian Air Force Pilot via NDA (National Defence Academy) or AFCAT (Air Force Common Admission Test)'],
    officialLinks: [
      { title: 'Directorate General of Civil Aviation (DGCA)', url: 'https://www.dgca.gov.in' }
    ],
    popularCollegesInNCR: ['IGRUA (Nearby national academy)', 'Government Flying Clubs (Delhi Flying Club)']
  },
  {
    id: 'biotechnologist',
    title: 'Biotechnologist & Genetic Engineer',
    cluster: 'Scientific Research',
    relevantStreams: ['pcb', 'pcmb'],
    description: 'Research cellular systems, CRISPR gene editing, vaccines, biopharmaceuticals, and sustainable biofuels to combat diseases and environmental challenges.',
    class11_12Subjects: ['Biology', 'Chemistry', 'Physics', 'Mathematics (optional but helpful)'],
    qualificationsAndDegrees: ['B.Tech / B.Sc in Biotechnology', 'M.Tech / M.Sc in Biotechnology / Molecular Biology', 'Ph.D. in Genetics / Bio-engineering'],
    entranceExams: [
      { name: 'CUET UG', conductingBody: 'NTA', link: 'https://cuetug.ntaonline.in', description: 'For central university B.Sc/B.Tech Biotech courses' },
      { name: 'JEE Main', conductingBody: 'NTA', link: 'https://jeemain.nta.nic.in', description: 'For B.Tech Biotechnology at DTU, NITs, and central colleges' }
    ],
    keySkills: ['Recombinant DNA technology', 'Cell culture techniques', 'CRISPR/Cas9 gene tools', 'Bio-analytics & Chromatography', 'Scientific writing'],
    workEnvironment: 'Pharmaceutical R&D labs, vaccine manufacturing centers, agri-biotech facilities, academic research centers.',
    averageStartingSalary: '₹6 – ₹14 LPA',
    growthPotential: 'R&D Principal Scientist, Clinical Trials Director, Founder of synthetic biology startups.',
    educationPathway: [
      'Class 10: Develop deep curiosity about genetics, microbial life, and DNA.',
      'Class 11: Master cell structure, biomolecules, and organic chemistry mechanisms.',
      'Class 12: Clear board exams; take CUET / JEE Main for Biotechnology programs.',
      'Undergraduate: 4-year B.Tech or B.Sc in Biotechnology with lab dissertations.',
      'Postgraduate & Industry: Join biotech giants (Biocon, Serum Institute, Bharat Biotech) or pursue MS/Ph.D. in genetic engineering.'
    ],
    alternativeRoutes: ['Bioinformatics & Computational Biology', 'Food Technology', 'Microbiology', 'Pharmacology'],
    officialLinks: [
      { title: 'Department of Biotechnology (DBT), Govt of India', url: 'https://dbtindia.gov.in' }
    ],
    popularCollegesInNCR: ['DTU Biotechnology', 'Jamia Millia Islamia', 'Sharda University', 'Amity University Noida']
  },
  {
    id: 'investigative-journalist',
    title: 'Investigative Journalist & Digital Media Producer',
    cluster: 'Journalism & Media',
    relevantStreams: ['arts', 'comm-nonmath', 'comm-math', 'pcm', 'pcb'],
    description: 'Investigate public interest stories, report news from the field, write analytical columns, and produce broadcast documentaries across television and digital platforms.',
    class11_12Subjects: ['English', 'Political Science', 'History', 'Sociology / Economics'],
    qualificationsAndDegrees: ['BA in Journalism and Mass Communication (BA JMC)', 'PG Diploma in Journalism from IIMC', 'Master of Mass Communication (MMC)'],
    entranceExams: [
      { name: 'IIMC Entrance Exam', conductingBody: 'Indian Institute of Mass Communication', link: 'https://iimc.gov.in', description: 'Premier postgraduate journalism institute in India' },
      { name: 'CUET UG', conductingBody: 'NTA', link: 'https://cuetug.ntaonline.in', description: 'For undergraduate journalism at Delhi University' }
    ],
    keySkills: ['Investigative interviewing', 'Long-form narrative writing', 'Fact checking & OSINT tools', 'Video editing & audio podcasting', 'Media ethics and law'],
    workEnvironment: 'Leading newsrooms, digital media organizations, field reporting assignments, podcast networks, independent media portals.',
    averageStartingSalary: '₹5 – ₹11 LPA',
    growthPotential: 'Senior Editor, Foreign Bureau Chief, News Anchor, Independent Documentary Producer.',
    educationPathway: [
      'Class 10: Read multiple newspapers daily; practice writing essays and opinion pieces.',
      'Class 11: Follow national and geopolitical developments; start a personal blog or school journal.',
      'Class 12: Clear board exams; take CUET UG for premier journalism programs like LSR or VIPS.',
      'College: Complete BA (JMC); build a byline portfolio; complete internships with newsrooms and digital outlets.',
      'Postgrad / Industry: Crack IIMC or Jamia MCRC; enter as Trainee Reporter / Multimedia Producer.'
    ],
    alternativeRoutes: ['Corporate Public Relations (PR)', 'Podcasting & Independent Media Substack', 'Content Direction & Documentary Filmmaking'],
    officialLinks: [
      { title: 'Press Council of India', url: 'https://presscouncil.nic.in' },
      { title: 'Indian Institute of Mass Communication (IIMC)', url: 'https://iimc.gov.in' }
    ],
    popularCollegesInNCR: ['Lady Shri Ram College', 'Jamia Millia Islamia (MCRC)', 'VIPS Delhi', 'Bennett University']
  },
  {
    id: 'entrepreneur',
    title: 'Tech & Business Entrepreneur (Startup Founder)',
    cluster: 'Business & Entrepreneurship',
    relevantStreams: ['pcm', 'comm-math', 'comm-nonmath', 'arts', 'pcmb'],
    description: 'Identify unmet market needs, develop innovative products, assemble high-performing teams, raise venture capital, and scale disruptive commercial enterprises.',
    class11_12Subjects: ['Any stream. Mathematics, Economics, Business Studies, and Computer Science offer the strongest foundational utility.'],
    qualificationsAndDegrees: ['B.Tech / BBA / B.Com / BA in Economics (Degrees provide foundational network, skills, and discipline)'],
    entranceExams: [
      { name: 'JEE Main / Advanced', conductingBody: 'NTA & IITs', link: 'https://jeemain.nta.nic.in', description: 'Premier tech incubators at IIT Delhi, DTU' },
      { name: 'CUET UG / IPMAT', conductingBody: 'NTA / IIMs', link: 'https://cuetug.ntaonline.in', description: 'For top business institutions' }
    ],
    keySkills: ['Product-Market Fit validation', 'Capital allocation & fundraising', 'Recruiting & team inspiration', 'Relentless resilience & adaptability', 'Customer obsession'],
    workEnvironment: 'Startup incubators, co-working tech hubs, direct customer field locations.',
    averageStartingSalary: 'Variable (Equity ownership + founder stipend; potential for immense wealth creation on valuation)',
    growthPotential: 'Uncapped. Build multi-million or billion-dollar enterprises that generate thousands of jobs.',
    educationPathway: [
      'Class 10: Learn how businesses make money; understand basic accounting and code an MVP project.',
      'Class 11: Solve real problems for peers; participate in entrepreneurship olympiads and hackathons.',
      'Class 12: Secure admission to an institution with vibrant alumni networks and startup incubators.',
      'College: Launch experimental side-projects; participate in campus incubator programs (e.g. IIT Delhi TBIU); apply for angel grants.',
      'Venture Launch: Incorporate startup, validate initial paying customers, and raise seed venture capital.'
    ],
    alternativeRoutes: ['Gain 2-4 years of experience as a high-performing product manager or software engineer in a hyper-growth scaleup before launching a venture'],
    officialLinks: [
      { title: 'Startup India Portal (Govt of India)', url: 'https://www.startupindia.gov.in' }
    ],
    popularCollegesInNCR: ['IIT Delhi', 'DTU', 'SRCC Delhi', 'Bennett University', 'Shiv Nadar University']
  }
];

// ================= STREAM QUIZ QUESTIONS =================
export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question: 'When faced with a complex real-world challenge, what kind of problems excite you most?',
    subtitle: 'Choose the problem style you instinctively gravitate towards.',
    options: [
      {
        text: 'Figuring out how physical machines, software codes, and mathematical equations work',
        explanation: 'Points to strong analytical and logical reasoning found in Science PCM.',
        scores: { pcm: 3, pcb: 0, pcmb: 2, 'comm-math': 1, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'Investigating diseases, living organisms, biological systems, and how the human body functions',
        explanation: 'Points directly to life sciences and medical curiosity found in Science PCB.',
        scores: { pcm: 0, pcb: 3, pcmb: 2, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'Understanding how companies make profits, stock markets fluctuate, and financial economies operate',
        explanation: 'Points towards commercial acumen and financial market interest.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 3, 'comm-nonmath': 3, arts: 1 }
      },
      {
        text: 'Analyzing why human societies behave the way they do, historical events, laws, and creative expression',
        explanation: 'Points towards deep critical inquiry, social sciences, and humanities.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 0, 'comm-nonmath': 1, arts: 3 }
      }
    ]
  },
  {
    id: 2,
    question: 'How do you feel about high-level Mathematics (calculus, trigonometry, coordinate geometry)?',
    subtitle: 'Be honest about your comfort and enjoyment level with abstract calculations.',
    options: [
      {
        text: 'I genuinely enjoy solving equations and applying math to complex physical or tech problems.',
        explanation: 'Strong fit for STEM streams that demand rigorous math.',
        scores: { pcm: 3, pcb: 0, pcmb: 2, 'comm-math': 2, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'I like practical math for money, accounting, statistics, and business calculations, but not theoretical physics.',
        explanation: 'Ideal for Commerce with Mathematics.',
        scores: { pcm: 1, pcb: 0, pcmb: 0, 'comm-math': 3, 'comm-nonmath': 1, arts: 0 }
      },
      {
        text: 'I find advanced math tedious and prefer learning concepts through descriptive reading, case studies, and diagrams.',
        explanation: 'Points to PCB, Commerce without Math, or Humanities.',
        scores: { pcm: 0, pcb: 2, pcmb: 0, 'comm-math': 0, 'comm-nonmath': 3, arts: 3 }
      },
      {
        text: 'I am equally fascinated by both math proofs and biological mysteries and do not want to give up either yet.',
        explanation: 'Strong indicator for the dual PCMB combination.',
        scores: { pcm: 1, pcb: 1, pcmb: 4, 'comm-math': 1, 'comm-nonmath': 0, arts: 0 }
      }
    ]
  },
  {
    id: 3,
    question: 'If you had to work on a weekend capstone project, what would you enthusiastically choose to build?',
    subtitle: 'Think about what would make you lose track of time in a good way.',
    options: [
      {
        text: 'Programming an interactive web game, building a mini drone, or calculating rocket trajectories.',
        explanation: 'Indicates passion for computer science and engineering.',
        scores: { pcm: 3, pcb: 0, pcmb: 2, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'Conducting a lab experiment on plant cell genetics, studying medical case histories, or testing herbal antibacterial properties.',
        explanation: 'Indicates passion for medicine, healthcare, and life sciences.',
        scores: { pcm: 0, pcb: 3, pcmb: 2, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'Launching a mini online business, building a stock portfolio simulation, or analyzing brand marketing campaigns.',
        explanation: 'Indicates natural business instinct and entrepreneurial spirit.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 3, 'comm-nonmath': 3, arts: 1 }
      },
      {
        text: 'Filming a short investigative documentary, staging a courtroom mock trial debate, or writing an essay on international policy.',
        explanation: 'Indicates law, journalism, public policy, or creative arts.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 0, 'comm-nonmath': 1, arts: 3 }
      }
    ]
  },
  {
    id: 4,
    question: 'What kind of work environment do you picture yourself thriving in 10 years from now?',
    subtitle: 'Envision where you feel most energized during a daily 8-hour shift.',
    options: [
      {
        text: 'Modern tech innovation lab, software engineering studio, or space research facility.',
        explanation: 'Aligns with Science PCM / PCMB.',
        scores: { pcm: 3, pcb: 0, pcmb: 2, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'Hospital operation theatre, diagnostic clinic, healthcare consultation room, or biotech research lab.',
        explanation: 'Aligns with Medicine & Life Sciences.',
        scores: { pcm: 0, pcb: 3, pcmb: 2, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'Corporate headquarters, investment bank trading floor, audit boardroom, or managing my own startup enterprise.',
        explanation: 'Aligns with Commerce & Management.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 3, 'comm-nonmath': 3, arts: 0 }
      },
      {
        text: 'District collectorate / government secretariat, high court courtroom, media broadcasting studio, or design firm.',
        explanation: 'Aligns with Civil Services, Law, Media, or Humanities.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 0, 'comm-nonmath': 1, arts: 3 }
      }
    ]
  },
  {
    id: 5,
    question: 'How do you prefer to absorb and master new study material?',
    subtitle: 'Reflect on your primary learning style in school.',
    options: [
      {
        text: 'By deriving mathematical proofs, solving numerical problems, and applying logical formulas.',
        explanation: 'Quant and analytical learning preference.',
        scores: { pcm: 3, pcb: 0, pcmb: 1, 'comm-math': 2, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'Through detailed anatomical diagrams, biological cycles, classifications, and practical lab observations.',
        explanation: 'Visual, biological, and classification preference.',
        scores: { pcm: 0, pcb: 3, pcmb: 2, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'Through case studies of successful companies, financial spreadsheets, rules of accounting, and market news.',
        explanation: 'Applied commercial and business case analysis.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 3, 'comm-nonmath': 3, arts: 0 }
      },
      {
        text: 'By reading long-form analytical articles, debating conflicting viewpoints, and writing structured arguments.',
        explanation: 'Textual analysis, critical synthesis, and qualitative reasoning.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 0, 'comm-nonmath': 1, arts: 3 }
      }
    ]
  },
  {
    id: 6,
    question: 'What type of books, documentaries, or news headlines immediately catch your attention?',
    subtitle: 'What do you spontaneously click on when browsing?',
    options: [
      {
        text: 'New AI models, quantum computing breakthroughs, aerospace exploration, and engineering marvels.',
        explanation: 'Technology, computing, and physical sciences interest.',
        scores: { pcm: 3, pcb: 0, pcmb: 2, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'Medical discoveries, neuroscience, surgical breakthroughs, pandemic epidemiology, and wildlife conservation.',
        explanation: 'Healthcare, life sciences, and environmental biology.',
        scores: { pcm: 0, pcb: 3, pcmb: 2, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'Startup acquisitions, unicorn valuations, stock market trends, RBI monetary policy, and personal finance.',
        explanation: 'Financial markets and business strategy.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 3, 'comm-nonmath': 3, arts: 0 }
      },
      {
        text: 'Supreme Court verdicts, international geopolitical treaties, human psychology experiments, and historical analyses.',
        explanation: 'Public policy, jurisprudence, history, and psychology.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 0, 'comm-nonmath': 1, arts: 3 }
      }
    ]
  },
  {
    id: 7,
    question: 'When an unexpected crisis occurs in a team project, what is your instinctive contribution?',
    subtitle: 'Identify your natural problem-solving role.',
    options: [
      {
        text: 'I dive into the technical details, debug broken tools, and figure out the exact mechanical or logical fix.',
        explanation: 'Technical problem-solving and systems orientation.',
        scores: { pcm: 3, pcb: 0, pcmb: 1, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'I maintain patient calm, check on team members’ wellbeing, and look for health, safety, or biological solutions.',
        explanation: 'Care, observation, and empathetic service mindset.',
        scores: { pcm: 0, pcb: 3, pcmb: 1, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'I look at the budget, reorganize resources, negotiate deadlines, and ensure the project remains commercially viable.',
        explanation: 'Resource optimization, management, and commercial diplomacy.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 2, 'comm-nonmath': 3, arts: 1 }
      },
      {
        text: 'I research precedents, articulate the situation clearly to authorities, write the communication, and resolve the policy impasse.',
        explanation: 'Legal interpretation, communication, and public articulation.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 0, 'comm-nonmath': 1, arts: 3 }
      }
    ]
  },
  {
    id: 8,
    question: 'What is your primary motivation when thinking about your future career impact?',
    subtitle: 'What ultimate achievement would make you feel most fulfilled?',
    options: [
      {
        text: 'Inventing cutting-edge technology, building software used by millions, or advancing scientific knowledge.',
        explanation: 'Technological invention and technical problem solving.',
        scores: { pcm: 3, pcb: 0, pcmb: 2, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'Directly alleviating human physical suffering, saving lives during medical emergencies, and restoring health.',
        explanation: 'Healing, compassionate care, and healthcare delivery.',
        scores: { pcm: 0, pcb: 3, pcmb: 2, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'Creating substantial economic wealth, building sustainable enterprise corporations, and creating employment.',
        explanation: 'Wealth creation, financial leadership, and business expansion.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 3, 'comm-nonmath': 3, arts: 0 }
      },
      {
        text: 'Upholding justice for the vulnerable, reforming national public policies, or shaping society through truth and design.',
        explanation: 'Social justice, governance reform, and cultural impact.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 0, 'comm-nonmath': 1, arts: 3 }
      }
    ]
  },
  {
    id: 9,
    question: 'How do you respond to prolonged hours of focused reading and descriptive writing?',
    subtitle: 'Evaluating your endurance for text-heavy academic disciplines.',
    options: [
      {
        text: 'I get restless with long essays; I prefer working on numerical equations, logic puzzles, or computer screens.',
        explanation: 'Better suited for quantitative STEM fields.',
        scores: { pcm: 3, pcb: 0, pcmb: 1, 'comm-math': 1, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'I can read long chapters as long as they explain scientific facts, physiological processes, or medical cases.',
        explanation: 'Suited for dense biological and medical reading.',
        scores: { pcm: 0, pcb: 3, pcmb: 1, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'I enjoy reading business case studies, financial reports, and analyzing real-world brand strategies.',
        explanation: 'Suited for commerce and business administration.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 2, 'comm-nonmath': 3, arts: 1 }
      },
      {
        text: 'I love reading historical accounts, philosophical treaties, literature, and writing in-depth argumentative essays.',
        explanation: 'Core strength of humanities and legal scholars.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 0, 'comm-nonmath': 1, arts: 3 }
      }
    ]
  },
  {
    id: 10,
    question: 'How do you view competitive examinations like JEE, NEET, CUET, and CLAT?',
    subtitle: 'Understanding your readiness for different examination formats.',
    options: [
      {
        text: 'I am ready to practice rigorous objective physics and math problems every day for exams like JEE Main and Advanced.',
        explanation: 'High alignment with JEE/engineering preparation.',
        scores: { pcm: 3, pcb: 0, pcmb: 2, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'I am committed to memorizing extensive biological classifications and solving speed-based NCERT questions for NEET.',
        explanation: 'High alignment with NEET/medical preparation.',
        scores: { pcm: 0, pcb: 3, pcmb: 2, 'comm-math': 0, 'comm-nonmath': 0, arts: 0 }
      },
      {
        text: 'I prefer exams testing logical reasoning, commercial aptitude, and college admissions via CUET UG / CA Foundation.',
        explanation: 'Alignment with Commerce and Economics admissions.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 3, 'comm-nonmath': 3, arts: 1 }
      },
      {
        text: 'I excel in exams testing rapid reading comprehension, current affairs, legal aptitude, and qualitative synthesis (CLAT/CUET).',
        explanation: 'Alignment with CLAT, NID, and Humanities CUET.',
        scores: { pcm: 0, pcb: 0, pcmb: 0, 'comm-math': 0, 'comm-nonmath': 1, arts: 3 }
      }
    ]
  }
];

// ================= FUTURE ROADMAP TEMPLATES =================
export const CAREER_ROADMAPS: Record<string, RoadmapStage[]> = {
  default: [
    {
      stage: 'Class 10 Exploration',
      timeline: 'Class 10 (Age 15–16)',
      goal: 'Discover your authentic academic inclinations and choose the right Class 11 stream.',
      milestones: [
        { id: 'm1', title: 'Stream Aptitude Assessment', details: 'Take the FuturePath Stream Selection Quiz and discuss with teachers and parents.', actionItem: 'Identify top 2 preferred streams.' },
        { id: 'm2', title: 'NCERT Foundation Mastery', details: 'Ensure thorough conceptual clarity in Class 10 Math, Science, and Social Science.', actionItem: 'Score 75%+ in foundational board subjects.' },
        { id: 'm3', title: 'Subject Combination Selection', details: 'Choose 5-6 subjects in Class 11 that align with your long-term entrance exam eligibility.', actionItem: 'Confirm school subject offerings.' }
      ]
    },
    {
      stage: 'Class 11 Foundation Building',
      timeline: 'Class 11 (Age 16–17)',
      goal: 'Master core subject fundamentals and build regular, disciplined study habits.',
      milestones: [
        { id: 'm4', title: 'NCERT In-Depth Study', details: 'Class 11 forms 50% of all national entrance exam syllabi (JEE, NEET, CUET, CLAT).', actionItem: 'Complete textbook exercises without rote memorization.' },
        { id: 'm5', title: 'Skill & Extracurricular Development', details: 'Participate in olympiads, coding contests, debate clubs, or commerce societies.', actionItem: 'Build 1-2 verifiable project portfolios.' },
        { id: 'm6', title: 'Entrance Exam Syllabus Mapping', details: 'Download official syllabus from NTA, BCI, or ICAI and map chapters to your school curriculum.', actionItem: 'Create a weekly study schedule.' }
      ]
    },
    {
      stage: 'Class 12 Exam Preparation & College Applications',
      timeline: 'Class 12 (Age 17–18)',
      goal: 'Balance board exam percentage with competitive entrance exam preparation and college forms.',
      milestones: [
        { id: 'm7', title: 'Complete Syllabus by November', details: 'Finish Class 12 syllabus early to leave 3-4 months strictly for revision and mock tests.', actionItem: 'Take full-length timed mock tests every weekend.' },
        { id: 'm8', title: 'Track College Application Calendars', details: 'Register for JEE, NEET, CUET UG, CLAT, NIFT, or university entrance tests on official portals.', actionItem: 'Maintain an application calendar spreadsheet.' },
        { id: 'm9', title: 'Board Examinations & Cutoffs', details: 'Score high in 12th boards to satisfy college eligibility criteria (e.g. 75% for JEE, 50-60% for CUET).', actionItem: 'Obtain board marksheets and category certificates.' }
      ]
    },
    {
      stage: 'Undergraduate College & Specialization',
      timeline: 'Years 1 to 4 in College (Age 18–22)',
      goal: 'Acquire industry-relevant technical and soft skills, build projects, and secure internships.',
      milestones: [
        { id: 'm10', title: 'Maintain Strong Academic GPA', details: 'A CGPA of 8.0+ keeps doors open for campus placements and top global master’s scholarships.', actionItem: 'Focus on core department subjects.' },
        { id: 'm11', title: 'Summer Internships & Industry Exposure', details: 'Complete at least 2 practical internships in relevant companies, labs, or law firms.', actionItem: 'Build a polished LinkedIn profile and resume.' },
        { id: 'm12', title: 'Capstone Project & Campus Placements', details: 'Prepare for campus recruitment drives, competitive coding, case studies, or mock interviews.', actionItem: 'Target tier-1 placement packages.' }
      ]
    },
    {
      stage: 'Post-Graduation & Professional Career',
      timeline: 'Post-College (Age 22+)',
      goal: 'Transition into professional excellence, higher qualifications, or leadership.',
      milestones: [
        { id: 'm13', title: 'Industry Induction', details: 'Join a leading organization as a full-time associate; learn practical organizational workflows.', actionItem: 'Identify mentors in your field.' },
        { id: 'm14', title: 'Higher Studies & Certifications', details: 'Consider specialized Master’s (M.Tech, MS abroad, MBA via CAT/GMAT, MD/MS, or LLM).', actionItem: 'Prepare for GATE, CAT, GRE, or professional certifications.' },
        { id: 'm15', title: 'Senior Leadership / Entrepreneurship', details: 'Grow into technical architects, general managers, partners, or launch your own venture.', actionItem: 'Build industry reputation and mentorship network.' }
      ]
    }
  ]
};
