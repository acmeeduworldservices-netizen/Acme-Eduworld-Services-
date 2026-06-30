/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BusinessDivision, FlagshipProgram, ExecutiveLeader, RoadmapNode, TaglineStatement } from './types';

export const EXCELLENCE_TAGLINES: TaglineStatement[] = [
  { text: "Empowering Minds, Creating Opportunities", subtext: "Fostering academic excellence and personal growth." },
  { text: "Affordable Online Zoom Tutoring", subtext: "Master GMAT, GRE, ACCA, WAEC, NECO & IGCSE with expert online guidance." },
  { text: "Learning Beyond Boundaries", subtext: "Expanding access to world-class educational tools and research." },
  { text: "Building Capacity, Transforming Futures", subtext: "Developing the next generation of African leaders and visionaries." },
  { text: "Education • Innovation • Excellence", subtext: "Pioneering new approaches to learning and execution." },
  { text: "Developing People for Global Impact", subtext: "Cultivating competencies that matter in a changing world." }
];

export const CORPORATE_VISION = "To become a leading educational and human capital development organization that transforms lives through quality education, innovation, research, skills development, and professional excellence.";

export const CORPORATE_MISSION = "To provide accessible, innovative, and impactful educational solutions that equip learners, educators, institutions, and organizations with the knowledge, skills, and competencies needed for success in a rapidly changing world.";

export const BUSINESS_DIVISIONS: BusinessDivision[] = [
  {
    id: "academic-academy",
    name: "ACME Academic Academy",
    iconName: "GraduationCap",
    tagline: "Uncompromising academic standards from foundation to peak.",
    description: "Our core academy provides foundational support, test preparation, and rigorous academic mentorship to prepare the next generation of scholars.",
    services: [
      "WAEC, NECO, JAMB, GCE preparatory coaching",
      "Cambridge IGCSE & AS/A-Level curriculum mastery",
      "Live Zoom online tutoring and interactive test prep",
      "Comprehensive Primary and Secondary school tutoring",
      "Holiday enrichment and accelerated coaching classes"
    ],
    colorTheme: "emerald",
    expandedDesc: "Building the intellectual cornerstone for African youth. We bridge academic curricula gaps by focusing on foundational mastery, spatial comprehension, and exam efficacy, turning test preparation into active, lifelong cognitive development.",
    targetAudience: "Primary/secondary school students, pre-university candidates, and special-needs learners looking for highly structured academic coaching.",
    category: "Educational"
  },
  {
    id: "professional-institute",
    name: "ACME Professional Institute",
    iconName: "Briefcase",
    tagline: "Developing real competencies for modern workplace leadership.",
    description: "Focuses on providing executive certifications and continuous training programs to scale administrative, project, and leadership performance.",
    services: [
      "GMAT, GRE, ACCA & CITN prep and credential guidance",
      "Professional accounting certification enablement",
      "Modern Bookkeeping & financial administration systems",
      "Strategic Human Resource Management training",
      "Project Management (PMP/Agile frameworks) pathways",
      "Practical Business Administration workshops",
      "Value-centric Leadership Development programs"
    ],
    colorTheme: "blue",
    expandedDesc: "Empowering human capital with globally-recognized professional frameworks. Our courses are led by accredited industry practitioners who transform complex academic concepts into operational models that drive efficiency in private and public sectors.",
    targetAudience: "Corporate staff, mid-level executives, self-financed professionals, and organizations looking to boost employee performance metrics.",
    category: "Professional"
  },
  {
    id: "school-consultancy",
    name: "ACME School Consultancy Unit",
    iconName: "Building2",
    tagline: "Architecting high-performance modern educational institutions.",
    description: "Serves as the strategic operational backbone for school proprietors, ensuring statutory regulatory compliance and premier structural design.",
    services: [
      "School registration, licensing, and compliance logistics",
      "Bespoke curriculum design and structural development",
      "Comprehensive technical audits and operational reviews",
      "Vetted educator recruitment and talent pipeline systems",
      "Strategic institutional branding and community marketing",
      "Modern School Management Systems (SMS) deployment",
      "Accreditation support and regulatory compliance validation"
    ],
    colorTheme: "amber",
    expandedDesc: "Elevating the standards of educational administration. We consult with founders and boards to turn vision statement designs into functioning, self-sustaining high-quality academic centers of excellence.",
    targetAudience: "School proprietors, educational boards, institutional startup investors, and public sector administrators.",
    category: "Consultancy"
  },
  {
    id: "research-dev",
    name: "ACME Research & Development Centre",
    iconName: "LineChart",
    tagline: "Powering decisions with robust data and academic rigor.",
    description: "Provides analytical services, empirical research, and advanced postgraduate methodology advising for academia and industry sectors.",
    services: [
      "Rigorous Educational research and program exploration",
      "Advanced quantitative and qualitative data analysis",
      "Comprehensive Monitoring & Evaluation (M&E) systems",
      "Institutional survey administration and design",
      "Undergraduate & Postgraduate Academic project guidance",
      "High-level Thesis and dissertation methodological coaching",
      "Strategic Institutional research and planning diagnostics"
    ],
    colorTheme: "emerald",
    expandedDesc: "Serving as a catalyst for evidence-based decision making in African education. We bring robust data collection, mathematical modeling, and rigorous survey development to public policy and private enterprise needs.",
    targetAudience: "Postgraduate researchers, academic institutions, NGOs, corporate development centers, and public researchers.",
    category: "Research"
  },
  {
    id: "digital-skills",
    name: "ACME Digital Skills Hub",
    iconName: "Monitor",
    tagline: "Empowering creators and builders with 21st-century digital toolkits.",
    description: "Equips candidates with practical, in-demand technical competencies from graphics and video editing to artificial intelligence application.",
    services: [
      "Fundamental Computer Appreciation and security compliance",
      "Professional Graphics Design and structural typography",
      "Dynamic Video Editing and audio visual synthesis",
      "Responsive Web Design and front-end development parameters",
      "Data-driven Digital Marketing and automated analytics",
      "Practical Business Intelligence and Data Analytics systems",
      "Strategic Artificial Intelligence applications and prompting",
      "Scalable digital Content Creation and media distribution"
    ],
    colorTheme: "purple",
    expandedDesc: "Cultivating the digital pipeline for the remote and local economy. Our hub avoids theoretical lectures in favor of 100% project-based building, ensuring every graduate maintains an active physical or digital portfolio.",
    targetAudience: "Young professionals, career-switchers, digital creatives, and tech enthusiast youth.",
    category: "Professional"
  },
  {
    id: "publishing-house",
    name: "ACME Publishing House",
    iconName: "BookOpen",
    tagline: "Codifying knowledge and research into high-fidelity prints.",
    description: "Disseminates educational material, training manuals, and scholarly journals in printed and electronic formats across national domains.",
    services: [
      "Curriculum-aligned Textbooks for all educational tiers",
      "Interactive student Workbooks and physical lesson notes",
      "Bespoke professional corporate Training Manuals",
      "Peer-reviewed academic research Journals and briefings",
      "Interactive distributed E-books and mobile learning nodes",
      "Validated Question & Answer (Exam) compilations and briefs"
    ],
    colorTheme: "rose",
    expandedDesc: "Providing contextualized educational and professional literature. By partnering with experienced educators in West Africa, we design content that is culturally and contextually resonant to local learning dynamics.",
    targetAudience: "Teachers, student groups, libraries, corporate training organizations, and research bodies.",
    category: "Educational"
  },
  {
    id: "leadership-entrepreneurship",
    name: "ACME Leadership & Entrepreneurship Academy",
    iconName: "Compass",
    tagline: "Incubating ethical changemakers and sustainable enterprises.",
    description: "Inspires youth and young leaders to design impact-driven ventures, develop professional presence, and acquire critical life values.",
    services: [
      "Year-round Youth Leadership development bootcamps",
      "Practical Entrepreneurship training and mock pitching",
      "High-impact Public Speaking and confidence building",
      "Essential Financial Literacy and wealth accumulation modules",
      "One-on-one professional Career Coaching diagnostics",
      "Structured personal development frameworks"
    ],
    colorTheme: "violet",
    expandedDesc: "Cultivating the mental shift required for authentic leadership. We expose young minds to real-world business challenges, community service opportunities, and active mentorship from notable corporate figures.",
    targetAudience: "Secondary and tertiary students, emerging startup founders, young activists, and managers.",
    category: "Professional"
  },
  {
    id: "international-education",
    name: "ACME International Education Desk",
    iconName: "Globe",
    tagline: "Connecting scholars with global potential and opportunities.",
    description: "Facilitates clean admissions pipelines, international scholarships, and linguistic preparation for global institutions.",
    services: [
      "Personalized Study Abroad Advisory and matching criteria",
      "Advanced Scholarship Application strategy preparation",
      "Fast-track International Admissions coordination",
      "Highly structured IELTS, TOEFL prep classes",
      "Language proficiency and intercultural integration seminars",
      "Bilateral Educational Exchange programs setup"
    ],
    colorTheme: "teal",
    expandedDesc: "Creating borderless paths to academic development. We demystify study visas and application processes, matching student profiles to international institutional needs in Canada, Europe, USA, and Asia.",
    targetAudience: "Scholars planning for postgraduate study abroad, parents of high-school graduates, and international institutional partners.",
    category: "Consultancy"
  }
];

export const FLAGSHIP_PROGRAMS: FlagshipProgram[] = [
  {
    id: "future-leaders",
    name: "ACME Future Leaders Project",
    tagline: "Nurturing the Next Generation of Visionary Thinkers",
    description: "A year-round, highly structured leadership and mentorship initiative designed specifically for secondary school students. The project pairs candidates with career captains, offering them monthly modules in ethics, public presentation, resource management, and social civic action.",
    duration: "1 Year (Hybrid schedule)",
    targetAudience: "Secondary school students (ages 11-17)",
    careerGoal: "Public Leadership",
    difficulty: "Beginner",
    timeCommitment: "Part-Time",
    curriculumMajorPillars: [
      "Ethical Governance and Civic Responsibility",
      "Critical Problem-Solving & Case Study Analysis",
      "Confidence, Oratory and Debate Mastery",
      "Youth Impact Community Action Projects"
    ],
    keyBenefits: [
      "Guaranteed placement with a dedicated corporate or civic mentor",
      "Custom Leadership Portfolio to support study opportunities",
      "Invitations to the Annual ACME Youth assembly and summits",
      "Early leadership induction and certificate award"
    ],
    impactMetric: {
      value: "500+",
      label: "Emerging Leaders Mentored"
    },
    iconName: "Sparkles"
  },
  {
    id: "teachers-excellence",
    name: "ACME Teachers Excellence Program (TEP)",
    tagline: "Up-Skilling Educators for 21st-Century Pedagogical Standards",
    description: "A continuous development accelerator that provides modern classroom methodologies, school technology resources, behavioral analysis, and curriculum planning skills to current educators and school executives.",
    duration: "6 Months Cohorts",
    targetAudience: "Primary/Secondary Teachers, Subject Experts, & School Principals",
    careerGoal: "Education Management",
    difficulty: "Advanced",
    timeCommitment: "Part-Time",
    curriculumMajorPillars: [
      "Modern Pedagogy and Student Engagement Strategies",
      "EdTech Classroom Systems Integration",
      "Special Needs and Inclusivity Management",
      "Educational Administration & Leadership Skills"
    ],
    keyBenefits: [
      "Acquisition of accredited CPD pedagogic micro-credentials",
      "Direct hands-on training with contemporary digital learning tools",
      "Resource templates for customized lesson preparation",
      "Post-cohort professional support network access"
    ],
    impactMetric: {
      value: "1,200+",
      label: "Teachers Certified Across Districts"
    },
    iconName: "Award"
  },
  {
    id: "graduate-employability",
    name: "ACME Graduate Employability Program (GEP)",
    tagline: "Bridging the Gap Between Tertiary Classrooms and Modern Industry",
    description: "An intensive workforce preparation Bootcamp. We train recent graduates in soft skills, design criteria, analytical logic, software applications, and entrepreneurial execution. The program concludes with an exclusive recruitment fair.",
    duration: "12 Weeks (Intensive)",
    targetAudience: "Recent University and Polytechnic Graduates",
    careerGoal: "Corporate Employment",
    difficulty: "Intermediate",
    timeCommitment: "Full-Time",
    curriculumMajorPillars: [
      "Professional Business Communication & Presence",
      "Digital Toolkits (Advanced Productivity, AI & Excel)",
      "Agile Project Principles & Team Collaboration",
      "Financial Hygiene & Entrepreneurial Initiative"
    ],
    keyBenefits: [
      "Professional CV appraisal and mock employment trials",
      "Vastly increased competitiveness in regional recruitment rounds",
      "Exclusive entry to the ACME Corporate Hiring Network",
      "Fully certified workplace preparedness badge"
    ],
    impactMetric: {
      value: "84%",
      label: "Direct Employment Placement Rate"
    },
    iconName: "ShieldCheck"
  },
  {
    id: "stem-innovation",
    name: "ACME STEM Innovation Program",
    tagline: "Decoding the Technology and Innovation Framework of Tomorrow",
    description: "An active, project-focused robotics, coding, science fabrication, and mathematical conceptual thinking curriculum. The program introduces creative computing, visual algorithms, and physical design prototypes early to foster genuine engineering confidence.",
    duration: "Saturdays / Terminal Holidays",
    targetAudience: "Young aspiring creators (ages 7-16)",
    careerGoal: "Tech & Engineering",
    difficulty: "Beginner to Intermediate",
    timeCommitment: "Weekend",
    curriculumMajorPillars: [
      "Visual & Script-based Coding (Scratch, Python Basics)",
      "Robotics Control & Hardware Synthesis Basics",
      "Interactive Mathematics & Logical Deduction Cards",
      "Science Fabrication and Sustainable Tech Projects"
    ],
    keyBenefits: [
      "Hands-on workspace and kits including components",
      "Mentored development of customized digital games or apps",
      "Annual STEM Exhibition and tournament attendance opportunities",
      "Fosters logic patterns essential for global modern certifications"
    ],
    groupSize: "Limited to 15 per dynamic lab",
    impactMetric: {
      value: "350+",
      label: "Custom STEM Prototypes Developed"
    },
    iconName: "Cpu"
  },
  {
    id: "online-exam-tutoring",
    name: "Interactive Online Exam Masterclass",
    tagline: "Affordable & Professional Zoom Tutoring for Global Certifications",
    description: "A highly interactive, remote learning program delivered via Zoom. We offer affordable, comprehensive tutoring specifically tailored for top international and continental examinations including GMAT, GRE, ACCA, CITN, Cambridge IGCSE, Cambridge AS/A Levels, WAEC, and NECO. Perfect for remote learners aiming for academic and professional excellence.",
    duration: "Flexible (4 - 12 Weeks)",
    targetAudience: "Exam Candidates, Students, and Professionals",
    careerGoal: "Exam Success & Certification",
    difficulty: "Advanced",
    timeCommitment: "Part-Time",
    curriculumMajorPillars: [
      "Rigorous Past-Question Analytics & Mock Sessions",
      "GMAT, GRE & ACCA Professional Mentorship",
      "Cambridge IGCSE & A-Level Syllabus Mastery",
      "WAEC, NECO & CITN Exam Formatting Guidelines"
    ],
    keyBenefits: [
      "Fully remote, live interactive Zoom classes",
      "Affordable pricing with flexible learning schedules",
      "Access to premium digital libraries and mock test software",
      "Instructed by certified pedagogical experts and industry specialists"
    ],
    groupSize: "Small-group & 1-on-1 options available",
    impactMetric: {
       value: "95%",
       label: "First-attempt Exam Pass Rate"
    },
    iconName: "MonitorPlay"
  }
];

export const EXECUTIVE_ORGANIZATION: ExecutiveLeader[] = [
  {
    id: "ceo",
    title: "Executive Director / CEO",
    name: "Mr Aromire Temitope. A.",
    department: "Executive Committee / Directorate General",
    avatar: "/src/assets/images/ceo_avatar_1781217574071.jpg",
    credentials: "ND, HND in Accountancy, B.Sc (Edu) in Economics, ACA, TRCN, M.Sc in Accounting",
    mandate: "Drive the strategic master plan of ACME, overseeing all business divisions, initiating regional partnerships, and piloting the corporate evolution into a pan-African educational powerhouse.",
    responsibilities: [
      "Primary oversight on organizational health and mission consistency",
      "High-level liaison with institutional regulatory bodies and ministries",
      "Leading structural expansion efforts and capital deployment policies",
      "Chairing executive board and management advisory operations"
    ]
  },
  {
    id: "academic-director",
    title: "Academic Director",
    name: "Dr. Evelyn Amadi",
    department: "ACME Academic Academy & University Pathways",
    avatar: "/src/assets/images/academic_director_1781255922640.jpg",
    mandate: "Ensure educational curriculum excellence, direct secondary/primary coaching standards, lead test-preparation pedagogy, and validate intellectual outcomes.",
    responsibilities: [
      "Supervision of learning syllabi and lesson material validation",
      "Continuous appraisal of tutor efficiency and academic strategies",
      "Direct development of special educational support integrations",
      "Strategic coordination of university foundation blueprints"
    ]
  },
  {
    id: "training-director",
    title: "Director of Training & Development",
    name: "Prof. Ibrahim Danjuma",
    department: "ACME Professional Institute & Leadership Academies",
    avatar: "/src/assets/images/training_director_1781255937721.jpg",
    mandate: "Lead post-graduate and executive professional program development, supervise the Teacher Excellence series, and direct continuous capacity frameworks.",
    responsibilities: [
      "Overseeing certified professional course frameworks (HR, PM, Accounts)",
      "Supervising leadership development curriculum for children and executives",
      "Initiating professional affiliations with international certification boards",
      "Curating modern corporate workforce upskilling seminars"
    ]
  },
  {
    id: "research-director",
    title: "Director of Research & Consultancy",
    name: "Dr. Chioma Nwachukwu",
    department: "ACME Research & R&D Centre & Consultancy Unit",
    avatar: "/src/assets/images/research_director_1781255951167.jpg",
    mandate: "Direct methodology frameworks, manage academic and developmental program review contracts, organize data-science coaching, and oversee school consult audits.",
    responsibilities: [
      "Approving empirical research models and quantitative data surveys",
      "Overseeing school advisory services and registration support pipelines",
      "Leading postgraduate dissertation/thesis coaching programs",
      "Handling consultancy contracts and institutional audits"
    ]
  },
  {
    id: "operations-director",
    title: "Director of Operations",
    name: "Mr. Seyi Faloseyi",
    department: "Corporate Operations & Digital Hub Support",
    avatar: "/src/assets/images/operations_director_1781255962986.jpg",
    mandate: "Direct physical and digital delivery, protect site infrastructure safety, monitor the Publishing House workflows, and streamline programmatic deployment of courses.",
    responsibilities: [
      "Direct supervision of ACME Digital Skills Hub operations",
      "Overlooking school branding and management system implementation",
      "Procurement of hardware and materials for labs and publishing presses",
      "System security and logistics across all local physical locations"
    ]
  },
  {
    id: "finance-director",
    title: "Director of Finance",
    name: "Mrs. Fatima Umar, FCA",
    department: "Financial Administrative Control Unit",
    avatar: "/src/assets/images/finance_director_1781255977372.jpg",
    mandate: "Ensure financial hygiene, execute audit controls, budget educational activities correctly, and structure competitive course subscription prices.",
    responsibilities: [
      "Direct control over corporate accounting and book-keeping records",
      "Advising the board on expansion grants and capital investments",
      "Structuring fee packages, discounts, and scholarship grants",
      "Fiduciary compliance and financial report submissions"
    ]
  },
  {
    id: "partnerships-director",
    title: "Director of Marketing & Partnerships",
    name: "Mr. Chinedu Okafor",
    department: "International Education Desk & Regional Partnerships",
    avatar: "/src/assets/images/partnerships_director_1781255992323.jpg",
    mandate: "Drive corporate growth through international school partnerships, structure study-abroad pathways, and administer scholarship pipelines.",
    responsibilities: [
      "Formulating national brand perception and digital marketing strategies",
      "Negotiating collaborative packages with international universities",
      "Coordinating international study advisory operations",
      "Managing academic exchange programs and localized student forums"
    ]
  }
];

export const ROADMAP_YEARS: RoadmapNode[] = [
  {
    yearRange: "Years 1 - 3",
    title: "Foundation & Modern Prep Consolidation",
    phase: "Phase I",
    focus: "Scaling Tutorial and Skills Centres into Digital Hubs",
    description: "Focuses on solidifying national dominance in Academic Coaching (WAEC/JAMB), expanding digital skills training, launching the accredited Teachers Excellence Program, and equipping modern digital learning facilities.",
    milestones: [
      "Establishing 3 regional hub campuses across Nigeria",
      "Inducting over 1,500 active educators into the Teachers Excellence Program",
      "Launching the ACME LMS for comprehensive offline-to-online study access"
    ]
  },
  {
    yearRange: "Years 4 - 6",
    title: "Continental Consultancy & Professional Expansion",
    phase: "Phase II",
    focus: "Establishing Strategic Consultancy and Research Hubs",
    description: "Evolving into a major institutional consultancy, administering professional certifications, publishing curriculum texts across the state, and formalizing studies abroad.",
    milestones: [
      "Accreditation of ACME Professional Institute with global executive bodies",
      "Consultancy and licensing of over 100 new private primary-secondary schools",
      "Pioneering independent academic research journals in West Africa"
    ]
  },
  {
    yearRange: "Years 7 - 10",
    title: "The Pan-African Human Capital Enterprise",
    phase: "Phase III",
    focus: "Constructing World-Class Academies and Platforms",
    description: "Becoming the crown jewel of African educational enterprise: establishing the ACME World Graduate School, distributed publishing, and leading STEM development on the continent.",
    milestones: [
      "Opening the ACME Future Leaders Campus & Innovation Center in major cities",
      "Strategic partnerships with the African Union on graduate employability",
      "Full digital platform scaling to support over 1 million remote learners across Africa"
    ]
  }
];
