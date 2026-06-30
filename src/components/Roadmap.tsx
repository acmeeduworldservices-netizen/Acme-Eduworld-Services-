/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Milestone, 
  ChevronRight, 
  TrendingUp, 
  Award, 
  MapPin, 
  Sparkles,
  Building2,
  BookOpen,
  LineChart,
  Monitor,
  CheckCircle2,
  Plus,
  Compass,
  Globe,
  Coins,
  ShieldCheck,
  Zap,
  Layers,
  GraduationCap,
  Briefcase,
  Layers3,
  Flame,
  CheckSquare,
  Square,
  ArrowUpRight,
  Database,
  ArrowRightCircle,
  Clock
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS_DIVISIONS } from '../data';

interface YearPlan {
  year: number;
  yearLabel: string;
  title: string;
  phase: string;
  focus: string;
  divisionId: string;
  divisionName: string;
  iconName: string;
  budget: string;
  infrastructure: string;
  description: string;
  kpis: { name: string; target: string; current: number }[];
  milestones: string[];
}

// Complete 10-Year Long-Term Plan for the ACME corporate matrix
const TEN_YEAR_PLANS: YearPlan[] = [
  {
    year: 1,
    yearLabel: "Year 1",
    title: "Regional Academy Standardisation & Data Warehousing",
    phase: "Phase I: Foundation & digital prep consolidation (Years 1 - 3)",
    focus: "Scaling core tutorials into high-performance classrooms & mapping learning logs",
    divisionId: "academic-academy",
    divisionName: "ACME Academic Academy",
    iconName: "GraduationCap",
    budget: "₦45,000,000.00 (Operations & Academics CapEx)",
    infrastructure: "3 Regional Hub Study Centers, 1 Core Server Cluster Node",
    description: "During Year 1, we focus on establishing elite WAEC, NECO, and JAMB prep standards in selected metropolitan locations, while creating a secure centralized database for diagnostic learning evaluation scores.",
    kpis: [
      { name: "Syllabi coverage index", target: "100%", current: 95 },
      { name: "Active preparatory cohorts", target: "15 groups", current: 12 },
      { name: "JAMB mock evaluations sync", target: "5,000 candidates", current: 4200 }
    ],
    milestones: [
      "Launch specialized hybrid learning classrooms in Ibadan and Enugu branches",
      "Deploy state-of-the-art server analytics database for academic diagnostics logs",
      "Enroll and train 45 elite course coordinators for the Academy's tutorial squads"
    ]
  },
  {
    year: 2,
    yearLabel: "Year 2",
    title: "LMS Deployment & Project-Based Media Hub Scaling",
    phase: "Phase I: Foundation & digital prep consolidation (Years 1 - 3)",
    focus: "Standardizing remote digital skills delivery & publishing dynamic web dashboards",
    divisionId: "digital-skills",
    divisionName: "ACME Digital Skills Hub",
    iconName: "Monitor",
    budget: "₦60,000,000.00 (Software Infrastructure & Digital Hardware)",
    infrastructure: "15 Digital Training Labs under joint venture model",
    description: "Year 2 scales up the digital learning envelope by deploying the official interactive ACME Learning Management System (LMS) and equipping high-speed labs with professional graphics, video editing, and programming workspaces.",
    kpis: [
      { name: "Online active subscribers", target: "25,000 learners", current: 18000 },
      { name: "Verified graphic & media portfolios", target: "1,200 outputs", current: 950 },
      { name: "Virtual CBT classroom nodes", target: "10 operational hubs", current: 8 }
    ],
    milestones: [
      "Roll out the primary secure ACME mobile application globally",
      "Set up state-of-the-art graphic production and rendering arrays inside Abuja studios",
      "Integrate automated peer-grading systems into continuous web development tracks"
    ]
  },
  {
    year: 3,
    yearLabel: "Year 3",
    title: "The Teachers Excellence Program (TEP) Expansion",
    phase: "Phase I: Foundation & digital prep consolidation (Years 1 - 3)",
    focus: "Bespoke pedagogical standardisation and STEM digital licensing",
    divisionId: "professional-institute",
    divisionName: "ACME Professional Institute",
    iconName: "Briefcase",
    budget: "₦75,000,000.00 (Curriculum Approvals, Regional Workshops & Seminars)",
    infrastructure: "6 Strategic Teachers Resource Centers inside State Capitals",
    description: "Concluding Phase I by bridging professional instructor gaps, introducing high-fidelity pedagogical methodology pathways, and certifications tailored for corporate management and leadership.",
    kpis: [
      { name: "Certified educational managers", target: "1,500 active licences", current: 1100 },
      { name: "Private school endorsement volume", target: "25 centers", current: 18 },
      { name: "Executive coaching evaluation rates", target: "94% average", current: 90 }
    ],
    milestones: [
      "Secure federal regulatory endorsement for the Teachers Excellence framework",
      "Organize the central Education Leaders Summit in Lagos with 500+ participants",
      "Establish accredited project management curricula customized for private colleges"
    ]
  },
  {
    year: 4,
    yearLabel: "Year 4",
    title: "School Management Systems (SMS) Deployment & Institutional Audits",
    phase: "Phase II: Continental Consultancy & Professional Expansion (Years 4 - 6)",
    focus: "Licensing and structuring premium educational infrastructure across state lines",
    divisionId: "school-consultancy",
    divisionName: "ACME School Consultancy Unit",
    iconName: "Building2",
    budget: "₦90,000,000.00 (Institutional Partnerships & ERP Integrations)",
    infrastructure: "20 Dynamic Operational Audit Teams, Regional Tech Support desks",
    description: "Launch of Phase II turns eyes toward structural consultancy, auditing, branding, and licensing private institutions with international administration tools and curriculum matrices.",
    kpis: [
      { name: "Fully audited institutions", target: "150 campuses", current: 105 },
      { name: "Custom ERP installations deployed", target: "80 systems", current: 52 },
      { name: "Accreditation validations processed", target: "100% adherence", current: 90 }
    ],
    milestones: [
      "Deploy custom integrated school management platforms to partner colleges",
      "Deliver compliance frameworks and blueprints to secondary school associations",
      "Host institutional training cohorts in school governance, marketing, and safety operations"
    ]
  },
  {
    year: 5,
    yearLabel: "Year 5",
    title: "Empirical Analytics & Postgraduate Thesis advisory",
    phase: "Phase II: Continental Consultancy & Professional Expansion (Years 4 - 6)",
    focus: "Designing high-precision data models & postgraduate quantitative survey suites",
    divisionId: "research-dev",
    divisionName: "ACME Research & Development Centre",
    iconName: "LineChart",
    budget: "₦110,000,000.00 (High-Performance compute rigs & Analytics licenses)",
    infrastructure: "1 Premium Core Quantitative Laboratory with dedicated server cluster",
    description: "Expanding mathematical modeling capability, hosting monitoring and evaluation surveys for developmental agencies, and enabling Master and Doctoral students to perfect methodology structures.",
    kpis: [
      { name: "Strategic advisory contracts", target: "30 partnerships", current: 22 },
      { name: "Postgraduate candidates guided", target: "600 students", current: 480 },
      { name: "Research publication indices", target: "20 peer citations", current: 12 }
    ],
    milestones: [
      "Launch the Peer-Reviewed ACME West African Journal of Methodological Analytics",
      "Sign a core research agreement with multilateral regional NGOs for impact audit consulting",
      "Acquire corporate licenses for machine-learning modeling software for postgraduate labs"
    ]
  },
  {
    year: 6,
    yearLabel: "Year 6",
    title: "Universal Printing House Development & Textbooks Dispatch",
    phase: "Phase II: Continental Consultancy & Professional Expansion (Years 4 - 6)",
    focus: "Codifying West African curriculum notes and training papers into physical models",
    divisionId: "publishing-house",
    divisionName: "ACME Publishing House",
    iconName: "BookOpen",
    budget: "₦130,000,000.00 (Rotary Lithographic Press & secure Binding Systems)",
    infrastructure: "1 Dedicated Production Facility in secure industrial zone",
    description: "Providing high-fidelity physical printed materials, specialized workbook modules, and interactive textbooks to thousands of students and training groups across Africa.",
    kpis: [
      { name: "Instructional volumes dispatched", target: "200k printed books", current: 140000 },
      { name: "Partner institutional bookstores", target: "220 accounts", current: 165 },
      { name: "Active digital textbook codes", target: "50k subscribers", current: 35000 }
    ],
    milestones: [
      "Equip Lagos printing plant with high-volume digital laser press grids",
      "Establish regional retail logistics agreements across multiple West African cities",
      "Publish 5 core classroom titles specifically covering secondary school chemistry, physics, and computer studies"
    ]
  },
  {
    year: 7,
    yearLabel: "Year 7",
    title: "Flagship Corporate Campus Complex Ground Breaking",
    phase: "Phase III: The Pan-African Human Capital Enterprise (Years 7 - 10)",
    focus: "Constructing immersive physical ecosystems for leadership and startups",
    divisionId: "leadership-entrepreneurship",
    divisionName: "ACME Leadership Academy",
    iconName: "Compass",
    budget: "₦250,000,000.00 (Land Acquisition, Architectural Engineering & CapEx)",
    infrastructure: "1 Premium Educational Complex, 400-Seat Lecture Auditorium",
    description: "Ground-breaking milestone for Phase III: launching the ACME central capital campus, designed to host elite resident scholars in tech, entrepreneurship, and ethics.",
    kpis: [
      { name: "Campus milestone timeline", target: "100% satisfaction", current: 80 },
      { name: "Venture incubation proposals", target: "40 prototypes", current: 28 },
      { name: "Alumni capital fundraising", target: "$500k secured", current: 350000 }
    ],
    milestones: [
      "Finalize land purchase and verify structural green environmental footprints",
      "Design 8 comprehensive youth incubation tracts for venture analysis and development",
      "Coordinate international startup networks to provide venture capital mentorship"
    ]
  },
  {
    year: 8,
    yearLabel: "Year 8",
    title: "Global University Pathways & Standardized Linguistic Prep",
    phase: "Phase III: The Pan-African Human Capital Enterprise (Years 7 - 10)",
    focus: "Setting secure pipelines for international scholarship admissions",
    divisionId: "international-education",
    divisionName: "ACME International Education Desk",
    iconName: "Globe",
    budget: "₦180,000,000.00 (Advisory grants & bilateral student exchange models)",
    infrastructure: "Linguistic practice laboratory desks, direct high-speed video link matrices",
    description: "Developing robust channels to connect top African talent with top-ranked global universities, while scaling standard language preparations like IELTS and TOEFL.",
    kpis: [
      { name: "Placed candidates internationally", target: "505 students", current: 380 },
      { name: "Candidates with IELTS scores score >7.5", target: "88% ratio", current: 82 },
      { name: "Bilateral university covenants", target: "30 schools", current: 21 }
    ],
    milestones: [
      "Deploy localized professional tutoring hubs specifically focused on global visa interview preparations",
      "Sign bilaterally accredited progression agreements with elite Canadian and UK colleges",
      "Sponsor 10 disadvantaged first-generation learners on full global exchange courses"
    ]
  },
  {
    year: 9,
    yearLabel: "Year 9",
    title: "Cross-Border Ministry Alliances & Audit Licensing",
    phase: "Phase III: The Pan-African Human Capital Enterprise (Years 7 - 10)",
    focus: "Standardizing educational models in targets like Ghana, Rwanda, and Uganda",
    divisionId: "school-consultancy",
    divisionName: "ACME School Consultancy Unit",
    iconName: "Layers",
    budget: "₦220,000,000.00 (International trade advisory, licensing briefs)",
    infrastructure: "Cross-Border Headquarters in Accra, Kigali, and Nairobi",
    description: "Deepening regional integration by partnering with national ministries of education, standardizing the ACME School Improvement program on a governmental level.",
    kpis: [
      { name: "International licensing contracts", target: "5 sovereign states", current: 3 },
      { name: "Institutional compliance rates", target: "96% average", current: 92 },
      { name: "Consultants deployed abroad", target: "40 experts", current: 30 }
    ],
    milestones: [
      "Complete the Kigali research pilot on low-cost adaptive school designs",
      "Obtain state authorization from Rwanda Education Board for consulting pipelines",
      "Setup inter-state leadership debates with over 10,000 hybrid student viewers"
    ]
  },
  {
    year: 10,
    yearLabel: "Year 10",
    title: "The ACME World Graduate School & Multi-Million LMS Reach",
    phase: "Phase III: The Pan-African Human Capital Enterprise (Years 7 - 10)",
    focus: "Attaining full professional vocational university status and pan-African network supremacy",
    divisionId: "professional-institute",
    divisionName: "ACME Professional Institute",
    iconName: "Award",
    budget: "₦400,000,000.00 (Doctoral Endowments, Cloud System cluster investments)",
    infrastructure: "1 Fully Accredited Hybrid Graduate Academy, Pan-African CDN arrays",
    description: "The ultimate peak of the 10-year strategy: a fully accredited virtual and physical graduate institution delivering industry-validated diplomas, executive programs, and massive distributed training suites across Africa.",
    kpis: [
      { name: "Active learner footprint", target: "1,000,000 members", current: 750000 },
      { name: "Executive placement benchmarks", target: "98% placement", current: 94 },
      { name: "Endowment fund valuation", target: "₦500M seed", current: 410000000 }
    ],
    milestones: [
      "Acquire university status for our continuous professional training institute",
      "Launch specialized postgraduate executive certificates in strategic technology governance",
      "Graduate the pinnacle Year 10 elite student leaders cohort into multinational corporations"
    ]
  }
];

export default function Roadmap() {
  const [selectedYearIndex, setSelectedYearIndex] = useState<number>(0);
  const [checkedMilestones, setCheckedMilestones] = useState<Record<string, boolean>>({});

  const activeYear = TEN_YEAR_PLANS[selectedYearIndex];

  // Helper to resolve colors dynamically per Phase
  const getPhaseStyles = (phaseText: string) => {
    if (phaseText.includes("Phase I")) {
      return {
        badgeBg: "bg-emerald-950/80 border-emerald-500/30 text-emerald-400",
        accentColor: "emerald"
      };
    } else if (phaseText.includes("Phase II")) {
      return {
        badgeBg: "bg-blue-950/80 border-blue-500/30 text-blue-400",
        accentColor: "blue"
      };
    } else {
      return {
        badgeBg: "bg-amber-950/80 border-amber-500/30 text-amber-400",
        accentColor: "amber"
      };
    }
  };

  const styleProps = getPhaseStyles(activeYear.phase);

  // Toggle milestone checkbox
  const toggleMilestone = (milestoneKey: string) => {
    setCheckedMilestones(prev => ({
      ...prev,
      [milestoneKey]: !prev[milestoneKey]
    }));
  };

  // Select all Milestones for simulated verification
  const selectAllActiveYearMilestones = () => {
    const updated = { ...checkedMilestones };
    activeYear.milestones.forEach((_, idx) => {
      const key = `${activeYear.year}-${idx}`;
      updated[key] = true;
    });
    setCheckedMilestones(updated);
  };

  // Reset all simulated Milestones
  const resetAllMilestones = () => {
    setCheckedMilestones({});
  };

  // Check how many milestones are checked for the core year
  const getYearMilestonesCheckedCount = (yearNum: number) => {
    const yearPlan = TEN_YEAR_PLANS.find(p => p.year === yearNum);
    if (!yearPlan) return 0;
    let checked = 0;
    yearPlan.milestones.forEach((_, idx) => {
      if (checkedMilestones[`${yearNum}-${idx}`]) {
        checked++;
      }
    });
    return checked;
  };

  // Year Progress Percentage (0-100)
  const getYearProgress = (yearNum: number) => {
    const yearPlan = TEN_YEAR_PLANS.find(p => p.year === yearNum);
    if (!yearPlan) return 0;
    const checked = getYearMilestonesCheckedCount(yearNum);
    const total = yearPlan.milestones.length;
    // Base readiness starts at 30% representing existing core assets
    const completionGain = Math.round((checked / total) * 70);
    return 30 + completionGain;
  };

  // Compute total simulated Corporate Impact Score
  const calculateInstitutionalReadyScore = () => {
    // Collect all year sub-milestones
    let grandTotalUnique = 0;
    let grandCheckedUnique = 0;

    TEN_YEAR_PLANS.forEach((plan) => {
      plan.milestones.forEach((_, idx) => {
        grandTotalUnique++;
        if (checkedMilestones[`${plan.year}-${idx}`]) {
          grandCheckedUnique++;
        }
      });
    });

    // Base current state starts at 42% institutional compliance index
    const computedGain = Math.round((grandCheckedUnique / grandTotalUnique) * 58);
    return 42 + computedGain;
  };

  const institutionalScore = calculateInstitutionalReadyScore();

  // Helper to retrieve appropriate divisions data
  const currentDivisionDetails = BUSINESS_DIVISIONS.find(div => div.id === activeYear.divisionId);

  // Auto-align and click specific milestones based on active nodes
  const handleNodeClick = (idx: number) => {
    setSelectedYearIndex(idx);
  };

  return (
    <div id="roadmap-root" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 text-slate-100 selection:bg-emerald-500/20 selection:text-emerald-300">
      
      {/* Static Premium Breadcrumb navigation visual info */}
      <div className="mb-6 flex items-center gap-2 text-xs font-mono text-slate-400">
        <span className="hover:text-white transition-colors cursor-pointer select-none">ACME Home</span>
        <ChevronRight className="w-3 h-3 text-slate-600" />
        <span className="hover:text-white transition-colors cursor-pointer select-none">Strategic Planning</span>
        <ChevronRight className="w-3 h-3 text-slate-600" />
        <span className="text-emerald-400 font-bold select-none">10-Year Evolution Roadmap</span>
      </div>

      {/* Elegantly Polished Editorial Header on Slate Base */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-slate-800 mb-12">
        <div className="max-w-3xl space-y-3">
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full px-3 py-1 text-[11px] font-mono tracking-wider text-emerald-400 font-bold uppercase">
            <Layers className="w-3.5 h-3.5" />
            <span>Interactive Corporate Evolution Portal</span>
          </div>
          <h1 className="font-display font-black text-3xl sm:text-4xl text-white tracking-tight leading-none">
            Corporate Matrix Expansion Timeline
          </h1>
          <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed">
            Click on chronological milestones to analyze financial models, infrastructural allocations, division alignments, and diagnostic indicators mapping our transition from preparatory training centers to a leading pan-African education conglomerate.
          </p>
        </div>

        {/* Global Controls & Simulator Meter Block */}
        <div className="shrink-0 flex items-center gap-3">
          <button
            onClick={resetAllMilestones}
            className="px-3 py-1.5 bg-slate-850 hover:bg-slate-800 border border-slate-750 text-slate-300 hover:text-white rounded-lg text-xs font-mono tracking-wide transition-all cursor-pointer flex items-center gap-1.5"
            title="Reset simulated milestones"
          >
            Reset Simulator
          </button>
          
          <div className="bg-slate-950 p-3.5 rounded-2xl border border-slate-800 flex items-center gap-4 shadow-xl">
            <div className="relative flex items-center justify-center">
              {/* Glowing decorative Ring */}
              <div className="absolute inset-0 bg-emerald-500/25 blur-md rounded-full animate-pulse pointer-events-none" />
              <div className="w-11 h-11 rounded-full border-2 border-emerald-500 flex flex-col items-center justify-center bg-slate-900 font-mono text-center z-10 shrink-0 select-none">
                <span className="text-[14px] font-black text-emerald-400 leading-none">{institutionalScore}%</span>
              </div>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest font-mono text-slate-500 block">Matrix Impact Index</span>
              <span className="text-xs font-bold font-sans text-slate-200">
                {institutionalScore < 50 ? 'Developing Infrastructure' : institutionalScore < 75 ? 'Regional Scale Auditing' : 'Pan-African Hegemony'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Chronological interactive track for Years 1 - 10 */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl mb-12 relative overflow-hidden">
        {/* Decorative ambient background blur */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-600/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex justify-between items-center mb-6">
          <span className="text-[11px] font-mono tracking-widest text-[#5e6677] uppercase font-bold flex items-center gap-2">
            <Clock className="w-4 h-4 text-emerald-500" />
            <span>Chronological 10-Year Milestone Selection Nodes</span>
          </span>
          <span className="text-[10px] bg-slate-950 rounded-lg px-2.5 py-1 text-slate-400 border border-slate-850 font-mono">
            Node selected: Year {activeYear.year} / Phase {selectedYearIndex < 3 ? 'I' : selectedYearIndex < 6 ? 'II' : 'III'}
          </span>
        </div>

        {/* Dynamic Horizontal Node Connector Track */}
        <div className="relative pt-6 pb-12 overflow-x-auto select-none scrollbar-none">
          <div className="min-w-[760px] relative px-4">
            
            {/* The Background Connection Rail line */}
            <div className="absolute left-6 right-6 top-[28px] h-1 bg-slate-800 rounded-full z-0" />
            
            {/* Simulated Live Track progress line indicator */}
            <div 
              className="absolute left-[24px] top-[28px] h-1 bg-gradient-to-r from-emerald-500 via-blue-500 to-amber-500 rounded-full z-0 transition-all duration-500"
              style={{ width: `${(selectedYearIndex / (TEN_YEAR_PLANS.length - 1)) * 95}%` }}
            />

            {/* Clickable chronological circles */}
            <div className="flex justify-between relative z-10">
              {TEN_YEAR_PLANS.map((plan, idx) => {
                const isSelected = idx === selectedYearIndex;
                const progressScore = getYearProgress(plan.year);
                const isPartiallyChecked = getYearMilestonesCheckedCount(plan.year) > 0;
                
                let ringOutlineColor = "border-slate-800 hover:border-slate-500 bg-slate-900 text-slate-400";
                if (isSelected) {
                  ringOutlineColor = "border-white bg-slate-950 text-white ring-4 ring-emerald-500/20";
                } else if (isPartiallyChecked) {
                  ringOutlineColor = "border-emerald-500 bg-slate-950 text-emerald-400";
                }

                return (
                  <button
                    key={plan.year}
                    onClick={() => handleNodeClick(idx)}
                    className="flex flex-col items-center focus:outline-none cursor-pointer group transition-all shrink-0 w-16"
                  >
                    {/* Node Core Bubble */}
                    <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center transition-all duration-300 font-mono text-xs font-bold ${ringOutlineColor}`}>
                      {plan.year}
                    </div>

                    {/* Progress feedback percentage tag below bubble */}
                    <div className="mt-2 text-[10px] font-mono text-slate-400 font-medium group-hover:text-white transition-all">
                      {plan.yearLabel}
                    </div>

                    {/* Mini dynamic completion block dots */}
                    <div className="mt-1.5 flex items-center gap-1">
                      {plan.milestones.map((_, mIdx) => {
                        const mChecked = checkedMilestones[`${plan.year}-${mIdx}`];
                        return (
                          <span 
                            key={mIdx} 
                            className={`w-1.5 h-1.5 rounded-full transition-all ${
                              mChecked ? 'bg-emerald-400' : 'bg-slate-700'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </button>
                );
              })}
            </div>

          </div>
        </div>

        {/* Overview Timeline legend tags */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-t border-slate-850 pt-5 text-center text-xs font-sans text-slate-400">
          <div className="flex items-center justify-center gap-2 bg-slate-950/40 p-2.5 rounded-xl border border-slate-850/60">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
            <span className="font-semibold text-slate-350">Phase I (Years 1 - 3): Foundation Calibration</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-slate-950/40 p-2.5 rounded-xl border border-slate-850/60">
            <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block" />
            <span className="font-semibold text-slate-350">Phase II (Years 4 - 6): Continental Expansion</span>
          </div>
          <div className="flex items-center justify-center gap-2 bg-slate-950/40 p-2.5 rounded-xl border border-slate-850/60">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" />
            <span className="font-semibold text-slate-350">Phase III (Years 7 - 10): Pan-African Scale</span>
          </div>
        </div>

      </div>

      {/* Main Details Configuration Grid & Simulator Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Interactive Blueprint Deck (span-7 or 8) */}
        <div className="lg:col-span-8 flex flex-col justify-between space-y-6">
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeYear.year}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-2xl flex-1 relative"
            >
              {/* Corner Ambient Division Indicator badge */}
              <div className="absolute top-6 right-6 hidden sm:flex items-center gap-2 text-[10px] font-mono text-slate-400 bg-slate-950/80 px-3 py-1.5 rounded-xl border border-slate-800">
                <Database className="w-3.5 h-3.5 text-emerald-400" />
                <span>ID: {activeYear.divisionId}</span>
              </div>

              <div className="space-y-6">
                
                {/* Year Title Metadata row */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 border-b border-slate-800 pb-5">
                  <div className="flex items-center gap-2.5">
                    <span className={`px-3 py-1 rounded-lg border text-xs font-mono font-black uppercase tracking-wider block ${styleProps.badgeBg}`}>
                      {activeYear.yearLabel} Plan
                    </span>
                    <span className="text-slate-400 font-mono text-xs font-bold">// {activeYear.phase}</span>
                  </div>
                </div>

                {/* Primary Objective Section */}
                <div className="space-y-2">
                  <span className="text-[10px] uppercase font-mono tracking-widest text-emerald-400 font-bold block">Year Core Title Focus</span>
                  <h2 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight lead-tight">
                    {activeYear.title}
                  </h2>
                  <p className="text-sm text-slate-300 leading-relaxed font-sans max-w-2xl bg-slate-950 p-4 rounded-xl border border-slate-850">
                    {activeYear.description}
                  </p>
                </div>

                {/* Micro bento specifications - Budget & Infrastructure */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div className="bg-slate-950/65 border border-slate-850 p-4.5 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2 font-mono text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                      <Coins className="w-4 h-4 text-emerald-400" />
                      <span>Financial Capital Model</span>
                    </div>
                    <p className="text-white text-xs sm:text-sm font-black font-mono tracking-tight">{activeYear.budget}</p>
                    <p className="text-[10px] text-slate-500 italic">Target resource funding limits per year.</p>
                  </div>

                  <div className="bg-slate-950/65 border border-slate-850 p-4.5 rounded-2xl space-y-2">
                    <div className="flex items-center gap-2 font-mono text-slate-400 text-[10px] uppercase font-bold tracking-wider">
                      <Building2 className="w-4 h-4 text-theme-color-icon text-blue-400" />
                      <span>Infrastructural Forecast</span>
                    </div>
                    <p className="text-white text-xs sm:text-sm font-bold font-sans tracking-normal">{activeYear.infrastructure}</p>
                    <p className="text-[10px] text-slate-500 italic">Physical/Cloud structures deployed across Nigeria & target states.</p>
                  </div>
                </div>

                {/* Dynamic Milestones Implementation checklist */}
                <div className="space-y-3 pt-3">
                  <div className="flex justify-between items-center text-[10px] font-mono tracking-widest text-[#5e6677] uppercase font-bold">
                    <span>Simulated Operational Action Steps</span>
                    <button
                      type="button"
                      onClick={selectAllActiveYearMilestones}
                      className="text-emerald-400 hover:underline hover:text-emerald-300 transition-colors uppercase font-mono focus:outline-none"
                    >
                      Verify All Year Milestones
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {activeYear.milestones.map((milestone, idx) => {
                      const mKey = `${activeYear.year}-${idx}`;
                      const isComplete = !!checkedMilestones[mKey];

                      return (
                        <div
                          key={idx}
                          onClick={() => toggleMilestone(mKey)}
                          className={`p-3 rounded-xl border text-xs sm:text-sm transition-all duration-200 cursor-pointer flex items-center justify-between gap-3 ${
                            isComplete 
                              ? 'bg-emerald-950/30 border-emerald-500/35 text-slate-100 font-medium' 
                              : 'bg-slate-950/60 border-slate-850 text-slate-350 hover:bg-slate-950/90'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-mono text-[9px] text-slate-500 bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded-md min-w-[32px] block text-center">
                              Goal {idx + 1}
                            </span>
                            <span className={`text-[12.5px] leading-relaxed ${isComplete ? 'line-through text-slate-450' : 'text-slate-200'}`}>
                              {milestone}
                            </span>
                          </div>

                          <div className="shrink-0">
                            {isComplete ? (
                              <div className="p-1 px-2.5 font-mono text-[9.5px] font-bold bg-emerald-500 text-slate-950 rounded-lg flex items-center gap-1">
                                <ShieldCheck className="w-3.5 h-3.5" />
                                <span>VERIFIED</span>
                              </div>
                            ) : (
                              <div className="p-1 px-2.5 font-mono text-[9.5px] font-bold bg-slate-800 text-slate-400 rounded-lg hover:text-white hover:bg-slate-755 transition-all">
                                <span>SIMULATE</span>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

        </div>

        {/* Right Sidebar - KPI Visualizations & Division linkage context */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Bento Block 1: Active Year Diagnostics gauges */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              <h3 className="font-display font-bold text-sm text-slate-100 uppercase tracking-wide">Yearly KPI Targets Metrics</h3>
            </div>

            <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
              These verified metrics indicate active baseline outcomes expected from successful regional implementation during <span className="text-white font-semibold">Year {activeYear.year}</span>:
            </p>

            {/* KPI Progress stack */}
            <div className="space-y-4">
              {activeYear.kpis.map((kpi, kIdx) => {
                // Adjust index dynamically based on simulated checkbox completions
                const progressGainFromCheck = getYearMilestonesCheckedCount(activeYear.year) * 10;
                const dynamicCurrent = Math.min(100, kpi.current + progressGainFromCheck);

                return (
                  <div key={kIdx} className="space-y-1.5 bg-slate-950 p-3 rounded-2xl border border-slate-850/80">
                    <div className="flex justify-between items-center text-xs">
                      <span className="font-sans font-bold text-slate-300">{kpi.name}</span>
                      <span className="font-mono text-[10px] text-emerald-400 font-semibold">{kpi.target} Target</span>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <div className="flex-1 bg-slate-900 h-1.5 rounded-full overflow-hidden">
                        <div 
                          className="bg-emerald-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${(dynamicCurrent / 100) * 100}%` }}
                        />
                      </div>
                      <span className="font-mono text-[10px] text-slate-450 min-w-[28px] text-right">
                        {dynamicCurrent}%
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Simulated Resource Node Readiness gauge */}
            <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 text-center space-y-2">
              <span className="text-[10px] uppercase font-mono tracking-wider font-bold text-slate-400 block">Year {activeYear.year} Readiness Rating</span>
              <div className="flex items-center justify-center gap-1 ml-auto mr-auto w-full">
                {[...Array(5)].map((_, starIdx) => {
                  const checkedCount = getYearMilestonesCheckedCount(activeYear.year);
                  const activeStar = starIdx < (checkedCount + 2); // default starts at 2
                  return (
                    <Flame 
                      key={starIdx} 
                      className={`w-4 h-4 transition-all ${activeStar ? 'text-amber-400 fill-amber-400' : 'text-slate-700'}`} 
                    />
                  );
                })}
              </div>
              <p className="text-[10.5px] text-slate-450 italic">
                {getYearMilestonesCheckedCount(activeYear.year) === activeYear.milestones.length 
                  ? "✓ Year operational compliance completely secure." 
                  : "Optimize checklist actions to simulate complete readiness."
                }
              </p>
            </div>
          </div>

          {/* Bento Block 2: Division Alignment Linkage */}
          {currentDivisionDetails && (
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-400" />
                  <h3 className="font-display font-extrabold text-xs text-slate-100 uppercase tracking-wide">Division Alignment</h3>
                </div>
                <span className="text-[8.5px] font-mono uppercase bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded border border-emerald-500/15">
                  Assigned Unit
                </span>
              </div>

              <div className="space-y-1">
                <span className="text-[9px] uppercase tracking-widest text-slate-500 font-mono block">Responsible Pillar Node</span>
                <span className="text-[13.5px] font-semibold text-white block truncate leading-tight">
                  {currentDivisionDetails.name}
                </span>
                <span className="text-[10px] italic text-emerald-300 block leading-snug">
                  "{currentDivisionDetails.tagline}"
                </span>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
                Our 10-year plans assign ownership of Year {activeYear.year} actions directly to the academic experts inside this branch matrix.
              </p>

              {/* Mini service bullets inside sidebar */}
              <div className="space-y-1.5 pt-1.5">
                <span className="text-[8px] font-mono tracking-widest text-[#5e6677] uppercase font-black block">Pillar Core Mandate Services</span>
                <div className="space-y-1.5">
                  {currentDivisionDetails.services.slice(0, 3).map((svc, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-1.5 bg-slate-950 p-2 rounded-lg border border-slate-850 text-[10.5px] text-slate-300 leading-normal">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 mt-1" />
                      <span>{svc}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-2 text-right">
                <a 
                  href={`?tab=divisions&division=${activeYear.divisionId}`} 
                  className="inline-flex items-center gap-1 text-[10px] text-emerald-400 hover:text-emerald-300 font-mono font-bold uppercase transition-all"
                  title="Navigate directly to assigned corporate division"
                >
                  <span>Explore Division Profile</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}

          {/* Strategic realization continuous assurance statement */}
          <div className="bg-slate-950/80 border border-slate-850 p-5 rounded-2xl text-center">
            <span className="text-[9.5px] font-mono text-slate-500 block uppercase tracking-wider">ACME Institutional Advisory and Review</span>
            <p className="text-[10px] text-slate-400 mt-1 leading-normal italic">
              "The Board implements ongoing strategic audits every quarter to synchronize resource models with national currency indexes, student matriculation rates, and remote computing server metrics."
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
