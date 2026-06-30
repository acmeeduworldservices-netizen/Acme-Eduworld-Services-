import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShieldCheck, 
  Check, 
  AlertTriangle, 
  Download, 
  HelpCircle,
  FileText,
  Sliders,
  Sparkles,
  RefreshCw,
  Building,
  GraduationCap,
  BookOpen,
  Award,
  Users,
  FlaskConical,
  Atom,
  Cpu,
  Dna,
  ShieldAlert,
  ChevronRight,
  ClipboardCheck,
  CheckSquare,
  Square
} from 'lucide-react';

interface AuditItem {
  id: string;
  label: string;
  description: string;
  weight: number; 
}

interface AuditCategory {
  id: string;
  title: string;
  icon: any;
  items: AuditItem[];
}

type SelectedCountry = 'NG' | 'KE' | 'GH';
type AuditMode = 'institutional' | 'digitallabs';

// 1. NG (Nigeria) Institutional templates
const NG_INSTITUTIONAL: AuditCategory[] = [
  {
    id: 'ng_academic',
    title: 'Ministry of Education & WAEC/NECO Registration Standards',
    icon: Award,
    items: [
      { id: 'ng_lic', label: 'Ministry of Education Approval Letter', description: 'Possess active physical operating approval credentials issued by state MoE / Quality Assurance Bureau.', weight: 12 },
      { id: 'ng_waec_reg', label: 'WAEC Center Registration Code', description: 'Certified center examination layout matching WAEC specs with standard desks spaced 1.5 meters apart.', weight: 10 },
      { id: 'ng_neco_reg', label: 'NECO Placement Conformity', description: 'Secure vault safe box configuration (double-key locking system) for examination questions storage.', weight: 8 }
    ]
  },
  {
    id: 'ng_staffing',
    title: 'TRCN Licensing & Lecturer Ratios',
    icon: Users,
    items: [
      { id: 'ng_trcn', label: 'TRCN Licensed Faculty Members', description: 'At least 70% of general instructors possess active Teachers Registration Council of Nigeria licenses.', weight: 10 },
      { id: 'ng_ratio', label: 'Academic Staff-Candidate Density Balance', description: 'Maintains healthy student-teacher administrative ratio below 35:1 for core courses.', weight: 8 },
      { id: 'ng_pro_dev', label: 'Annual Teacher Development Retraining', description: 'Core staff completes at least 30 hours of MoE-approved pedagogical methodology courses annually.', weight: 7 }
    ]
  },
  {
    id: 'ng_safety_gov',
    title: 'Hydration, Sanitary Codes & Governance',
    icon: ShieldCheck,
    items: [
      { id: 'ng_hygiene', label: 'Sanitary Blocks & Hygiene Compliances', description: 'Modern, separate convenience rooms for male and female candidates with automated running water.', weight: 8 },
      { id: 'ng_safeguard', label: 'Active Governing Board & Child Safeguarding Policy', description: 'Board of Trustees has ratified and signed child safe safeguarding framework charts.', weight: 7 }
    ]
  }
];

// 2. KE (Kenya) Institutional templates
const KE_INSTITUTIONAL: AuditCategory[] = [
  {
    id: 'ke_cbc',
    title: 'KICD Competency Based Curriculum (CBC) Guidelines',
    icon: BookOpen,
    items: [
      { id: 'ke_cbc_approval', label: 'KICD Curriculum Implementation Permit', description: 'School holds valid Kenya Institute of Curriculum Development operating licensing codes.', weight: 12 },
      { id: 'ke_assessment', label: 'Junior / Senior Secondary Assessment Models', description: 'Active integration of regular formative assessments aligned to KNEC guidelines with digital logs.', weight: 10 },
      { id: 'ke_materials', label: 'Approved CBC Textbooks & Syllabi Kits', description: 'Physical core reference materials strictly sourced from KICD approved textbook registries.', weight: 8 }
    ]
  },
  {
    id: 'ke_tsc',
    title: 'TSC Teachers Registration & Ratios',
    icon: Users,
    items: [
      { id: 'ke_tsc_reg', label: 'TSC-Registered Subject Leads', description: 'Senior instructors are actively registered with the Teachers Service Commission (TSC).', weight: 10 },
      { id: 'ke_class_ratio', label: 'CBC Class Workspace Ratio', description: 'Classroom dimensions maintain standard CBC working space allocations (min 1.2 sq. meters per student).', weight: 8 },
      { id: 'ke_competency', label: 'Continuous ICT Literacy Seminars', description: 'Faculty completes mandatory digital literacy workshops to coordinate online assessments.', weight: 7 }
    ]
  },
  {
    id: 'ke_knec_safety',
    title: 'KNEC Examination Safeguards & Safety',
    icon: ShieldCheck,
    items: [
      { id: 'ke_security_muster', label: 'Muster Points & Structural Escapes', description: 'Formally mapped fire escape escape routes and clear physical muster coordinates approved by county health officials.', weight: 8 },
      { id: 'ke_knec_vault', label: 'KNEC Tamper-Proof exam custody cabinets', description: 'Heavy metal cabinets inside secure, fortified, double-locked registry vaults.', weight: 7 }
    ]
  }
];

// 3. GH (Ghana) Institutional templates
const GH_INSTITUTIONAL: AuditCategory[] = [
  {
    id: 'gh_nasia',
    title: 'NaSIA Registration & National Standards',
    icon: Building,
    items: [
      { id: 'gh_nasia_lic', label: 'NaSIA Operational Operating License', description: 'Ghana National Schools Inspectorate Authority provisional or pathway operating license.', weight: 12 },
      { id: 'gh_nasia_fees', label: 'Fee Schedules & Financial Audits', description: 'Transparency in cost lists and registered tuition frameworks filed directly with NaSIA regulators.', weight: 8 },
      { id: 'gh_curric_map', label: 'GES Basic & Senior High Syllabi Conformity', description: 'Curriculum alignments meticulously mapped to Ghana Education Service (GES) specifications.', weight: 10 }
    ]
  },
  {
    id: 'gh_ntc',
    title: 'NTC Professional Licensing & Staff',
    icon: Users,
    items: [
      { id: 'gh_ntc_license', label: 'NTC Accredited Professional Faculty', description: 'Core math and science instructors hold National Teaching Council (NTC) licenses.', weight: 10 },
      { id: 'gh_staff_mentoring', label: 'GES Professional Mentoring Protocols', description: 'Structured induction mentoring classes coordinated for newly recruited teachers.', weight: 7 },
      { id: 'gh_ratio_standards', label: 'Standard Classroom Desk Spacings', description: 'Desk allocation conforms to GES safety ratios below 30:1 with high-contrast displays.', weight: 8 }
    ]
  },
  {
    id: 'gh_safety_placement',
    title: 'WASSCE Center Placement Guidelines & Health',
    icon: ShieldCheck,
    items: [
      { id: 'gh_health_station', label: 'First-Aid Unit & Safe Drinking-Water Points', description: 'Functional first-aid station and NaSIA-compliant local potable drinking-water source.', weight: 8 },
      { id: 'gh_exam_strongroom', label: 'WASSCE Strongroom Safe Custody Vault', description: 'Reinforced concrete strongroom with lockboxes for question papers custodial security.', weight: 7 }
    ]
  }
];

// 4. DIGITAL LABS AUDIT checklist (shared or used as separate audit categories)
const DIGITAL_LAB_AUDIT: AuditCategory[] = [
  {
    id: 'lab_physics',
    title: 'Physics Lab Technical Inventory Audit',
    icon: Atom,
    items: [
      { id: 'inv_op_bench', label: 'Standard Dual-Voltage Optical Benches', description: 'At least 5 operational bench rigs with graduated screen tracks, focal length convex/concave lenses, and illumination sources.', weight: 10 },
      { id: 'inv_electric', label: 'Electronic Testing Kits & Resistance Boards', description: 'Calibrated multimeters, ammeters, standard resistance coils, slide-wire rheostats, and lead accumulator batteries.', weight: 10 },
      { id: 'inv_mechanics', label: 'Pulleys, Pendulums & Balance Scales', description: 'Double and single pulley blocks, metal pendulums, helical springs for Hooke’s Law, and high-precision triple beam balance scales.', weight: 8 },
      { id: 'inv_phys_escape', label: 'Physics Laboratory muster points & fire blankets', description: 'Fully mounted safety fire blankets and dry powder extinguishers inside the physics lab bay.', weight: 7 }
    ]
  },
  {
    id: 'lab_chemistry',
    title: 'Chemistry Lab Safety & Reagent Inventory Audit',
    icon: FlaskConical,
    items: [
      { id: 'inv_fume_hood', label: 'Fume Extraction Extraction Hood Filter', description: 'Operational forced-air fume hood with safety transparent display screen for acid and combustion reactions.', weight: 12 },
      { id: 'inv_reagent_cabinet', label: 'Chemical Storage Locked Cabinetry', description: 'Reinforced metal toxic/acid safe storage cabinets with prominent local hazardous safety labels.', weight: 10 },
      { id: 'inv_burners', label: 'Bunsen Burners & Specialized Fuel Grid', description: 'Safe gas manifold pipeline with separate controls or individual portable refillable gas burner systems (minimum 10 functional units).', weight: 8 },
      { id: 'inv_safety_shower', label: 'Acid Eye-Wash Station & Emergency Shower', description: 'High-pressure eye-wash basin and gravity safety shower plumbed directly to running water source.', weight: 10 }
    ]
  },
  {
    id: 'lab_biology',
    title: 'Biology Lab Microscopes & Biohazard Audit',
    icon: Dna,
    items: [
      { id: 'inv_micro_digital', label: 'Optical/Digital Core Microscopes', description: 'At least 8 high-contrast compound microscopes with adjustable light mirrors or LED illumination plates.', weight: 10 },
      { id: 'inv_models', label: 'Anatomical Skeletal & Organ Replicas', description: 'Anatomical human torso models, complete skeletal stands, and structural plant cellular replicas for lessons.', weight: 8 },
      { id: 'inv_dissection', label: 'Hygienic Surgical Dissection Kits', description: 'Stainless steel scalpels, biological needles, forensic magnifying panes, and silicone dissecting wax trays.', weight: 8 },
      { id: 'inv_biohazard', label: 'Formal Biohazard Fluid Disposal Containers', description: 'Dedicated biomedical waste bins and formal decontamination fluid buffers for cleaning slides.', weight: 6 }
    ]
  },
  {
    id: 'lab_computer',
    title: 'Computer CBT Testing Laboratory Technical Audit',
    icon: Cpu,
    items: [
      { id: 'inv_cbt_density', label: 'Workstation Workstations Capacity Check', description: 'At least 30 dual-core network workstations with separate high-contrast terminals and functional keyboards/mice.', weight: 12 },
      { id: 'inv_cbt_network', label: 'Local Gigabit LAN Latency Metric', description: 'Ethernet routers and local server latency benchmarks maintained below 15ms internally.', weight: 10 },
      { id: 'inv_cbt_ups', label: 'CBT Lab 1200VA UPS backup battery arrays', description: 'Smart UPS power configurations guaranteeing classroom power retention for at least 45 minutes of examination.', weight: 10 },
      { id: 'inv_cbt_firewall', label: 'Safe exam lockup browser/firewall configs', description: 'Network is isolated during assessments with local firewalls active blocking public web domains.', weight: 8 }
    ]
  }
];

export default function AccreditationReadinessTool() {
  const [country, setCountry] = useState<SelectedCountry>('NG');
  const [auditMode, setAuditMode] = useState<AuditMode>('institutional');
  const [institutionName, setInstitutionName] = useState('');
  const [showPrintReport, setShowPrintReport] = useState(false);

  // Checked map representation
  const [checkedIds, setCheckedIds] = useState<Record<string, boolean>>({
    ng_lic: true,
    ng_waec_reg: true,
    ng_trcn: true,
    ng_hygiene: true,
    ke_cbc_approval: true,
    ke_tsc_reg: true,
    ke_security_muster: true,
    gh_nasia_lic: true,
    gh_ntc_license: true,
    gh_health_station: true,
    inv_op_bench: true,
    inv_electric: true,
    inv_fume_hood: true,
    inv_micro_digital: true,
    inv_cbt_density: true,
    inv_cbt_ups: true
  });

  // Decide current active audit category sets based on state (Country + Mode)
  const activeCategories = useMemo(() => {
    if (auditMode === 'digitallabs') {
      return DIGITAL_LAB_AUDIT;
    }
    if (country === 'KE') return KE_INSTITUTIONAL;
    if (country === 'GH') return GH_INSTITUTIONAL;
    return NG_INSTITUTIONAL;
  }, [country, auditMode]);

  const toggleItem = (id: string) => {
    setCheckedIds(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleReset = () => {
    setCheckedIds({});
    setShowPrintReport(false);
  };

  const handleSelectAll = () => {
    const allIds: Record<string, boolean> = { ...checkedIds };
    activeCategories.forEach(cat => {
      cat.items.forEach(item => {
        allIds[item.id] = true;
      });
    });
    setCheckedIds(allIds);
  };

  // Compute stats on fly
  const stats = useMemo(() => {
    let totalPossible = 0;
    let earned = 0;
    const categoryBreakdown: Record<string, { earned: number; total: number }> = {};

    activeCategories.forEach(cat => {
      let catPossible = 0;
      let catEarned = 0;

      cat.items.forEach(item => {
        totalPossible += item.weight;
        catPossible += item.weight;

        if (checkedIds[item.id]) {
          earned += item.weight;
          catEarned += item.weight;
        }
      });

      categoryBreakdown[cat.id] = {
        earned: catEarned,
        total: catPossible
      };
    });

    const scorePct = Math.round((earned / totalPossible) * 100) || 0;

    let tierLabel = 'Critical Regulatory Non-compliance';
    let tierColor = 'text-rose-500 bg-rose-500/10 border-rose-500/20';
    let diagnosticAdvice = 'Your establishment has core structural non-compliance issues. Call the ACME Advisors team immediately at +2348022358009 to prioritize structural teaching/facility safety interventions before regulatory scheduling.';

    if (scorePct >= 90) {
      tierLabel = 'Exceeds Accreditation Standards';
      tierColor = 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
      diagnosticAdvice = 'Excellent status! Your school center boasts supreme parameters. Your documentation and spatial layouts are fully prepared for ministerial/external inspection. Contact ACME to schedule a mock trial rehearsal!';
    } else if (scorePct >= 72) {
      tierLabel = 'Fully Compliant (Ready with Minor Refinements)';
      tierColor = 'text-teal-400 bg-teal-500/10 border-teal-500/20';
      diagnosticAdvice = 'Your establishment meets all baseline benchmarks. To achieve a flawless evaluation, focus on continuous methodology courses and perform a routine double-locking inspection on your exam safes.';
    } else if (scorePct >= 50) {
      tierLabel = 'Conditional Compliance Threshold';
      tierColor = 'text-amber-500 bg-amber-500/10 border-amber-500/20';
      diagnosticAdvice = 'Warning: Your readiness score places your center at risk of regulatory citation or conditional license. Major laboratory inventories or teacher registration certificates are currently missing. Contact ACME to procure standard equipment blueprints.';
    }

    return {
      earned,
      totalPossible,
      scorePct,
      tierLabel,
      tierColor,
      diagnosticAdvice,
      categoryBreakdown
    };
  }, [checkedIds, activeCategories]);

  const countryLabels: Record<SelectedCountry, string> = {
    NG: 'Nigeria (Ministry of Education & WAEC/NECO Registration)',
    KE: 'Kenya (KICD CBC Standards & TSC Code Approvals)',
    GH: 'Ghana (NaSIA Regulations & WASSCE Facility Permits)'
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-8 shadow-xl relative text-left">
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header and Branding Panel */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-800 pb-5">
        <div className="space-y-1.5">
          <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-black px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/15 rounded-lg select-none">
            Regulatory Compliance Hub
          </span>
          <h2 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight pt-1">
            Regional Accreditation &amp; Lab Audit Hub
          </h2>
          <p className="text-[12px] text-slate-400 max-w-xl font-semibold">
            Evaluate your school facilities against Nigeria (MoE/WAEC), Kenya (KICD/TSC), and Ghana (NaSIA) registration templates. Map equipment lists within the digital science and CBT workstation auditor.
          </p>
        </div>
        
        {/* Reset / All buttons */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleReset}
            className="p-2.5 text-[10.5px] font-mono tracking-wider font-extrabold text-slate-400 hover:text-white bg-slate-950/40 hover:bg-slate-850 rounded-xl border border-slate-800 flex items-center gap-1.5 cursor-pointer"
            title="Reset Checked audit fields"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>RESET AUDIT</span>
          </button>
          <button
            type="button"
            onClick={handleSelectAll}
            className="p-2.5 text-[10.5px] font-mono tracking-wider font-extrabold text-emerald-400 hover:text-white bg-emerald-950/20 hover:bg-emerald-600 hover:text-slate-950 rounded-xl border border-emerald-500/20 flex items-center gap-1.5 cursor-pointer shadow-inner"
          >
            <Check className="w-3.5 h-3.5" />
            <span>CHECK ALL CURRENT</span>
          </button>
        </div>
      </div>

      {/* Selector Deck with Tabs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 bg-slate-950/60 p-5 rounded-2.5xl border border-slate-800/60 items-center">
        
        {/* State/Framework selection */}
        <div className="lg:col-span-4 space-y-2">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">1. Operational Auditor Mode</span>
          <div className="flex gap-2.5">
            <button
              onClick={() => setAuditMode('institutional')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl border select-none transition-all cursor-pointer ${
                auditMode === 'institutional'
                  ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-md font-black'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
              }`}
            >
              Institutional Licensing
            </button>
            <button
              onClick={() => setAuditMode('digitallabs')}
              className={`flex-1 py-2 text-xs font-bold rounded-xl border select-none transition-all cursor-pointer ${
                auditMode === 'digitallabs'
                  ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-md font-black'
                  : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
              }`}
            >
              Digital Lab Auditor
            </button>
          </div>
        </div>

        {/* Dynamic target Country selection (only relevant if mode is institutional) */}
        <div className="lg:col-span-4 space-y-2">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">2. Target Region / Country</span>
          {auditMode === 'institutional' ? (
            <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
              {(['NG', 'KE', 'GH'] as SelectedCountry[]).map(c => (
                <button
                  key={c}
                  onClick={() => setCountry(c)}
                  className={`flex-1 py-1.5 text-xs font-extrabold rounded-lg select-none transition-all cursor-pointer flex justify-center items-center gap-1.5 ${
                    country === c
                      ? 'bg-slate-800 text-white shadow font-black'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span>{c === 'NG' ? '🇳🇬 NG' : c === 'KE' ? '🇰🇪 KE' : '🇬🇭 GH'}</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="bg-slate-900 border border-slate-800 px-3.5 py-2 text-xs rounded-xl text-emerald-450 text-emerald-400 font-mono font-bold flex items-center gap-1.5 select-none leading-none">
              <FlaskConical className="w-3.5 h-3.5" />
              <span>Universal Regional Laboratory Grid</span>
            </div>
          )}
        </div>

        {/* Institution / Facility Input */}
        <div className="lg:col-span-4 space-y-2">
          <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider block">3. School / Center Name</span>
          <input
            type="text"
            value={institutionName}
            onChange={(e) => setInstitutionName(e.target.value)}
            placeholder="e.g. Acme Premier High, Lagos"
            className="w-full bg-slate-900 border border-slate-800 px-3.5 py-2 text-xs rounded-xl focus:outline-none focus:border-emerald-500 text-slate-200 placeholder:text-slate-500 font-medium"
          />
        </div>

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: ACTIVE AUDIT ITEMS */}
        <div className="lg:col-span-7 space-y-6">
          <div className="flex items-center justify-between pb-1">
            <h3 className="font-display font-black text-sm text-slate-100 uppercase tracking-tight flex items-center gap-1.5">
              <ClipboardCheck className="w-4.5 h-4.5 text-emerald-400" />
              <span>
                {auditMode === 'institutional' 
                  ? `${countryLabels[country]} Evaluation Checklist` 
                  : 'Digital Equipment & Spatials Checklist'}
              </span>
            </h3>
          </div>

          {activeCategories.map((cat, idx) => {
            const CatIcon = cat.icon;
            return (
              <div key={cat.id} className="bg-slate-950/40 border border-slate-850 p-5 rounded-2.5xl space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-850">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/15 flex items-center justify-center text-emerald-400 shadow-inner">
                      <CatIcon className="w-4.5 h-4.5" />
                    </div>
                    <div>
                      <h4 className="font-display font-black text-xs text-slate-100 uppercase tracking-tight">{cat.title}</h4>
                      <p className="text-[10px] font-mono text-slate-500 font-extrabold uppercase mt-0.5">SECTION 0{idx + 1}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono font-black text-amber-400 bg-amber-500/5 px-2.5 py-1 rounded-md border border-amber-500/15 select-none leading-none">
                    Weights: {cat.items.reduce((acc, curr) => acc + curr.weight, 0)} Pts
                  </span>
                </div>

                {/* Items in category */}
                <div className="space-y-3">
                  {cat.items.map((item) => {
                    const isChecked = checkedIds[item.id] || false;
                    return (
                      <div
                        key={item.id}
                        onClick={() => toggleItem(item.id)}
                        className={`p-3.5 rounded-xl border transition-all cursor-pointer select-none flex items-start gap-3.5 ${
                          isChecked 
                            ? 'bg-emerald-950/20 border-emerald-500/30' 
                            : 'bg-slate-900/40 border-slate-800 hover:border-slate-750'
                        }`}
                      >
                        <div className={`w-5 h-5 rounded-lg border flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isChecked 
                            ? 'bg-emerald-500 border-emerald-500 text-slate-950' 
                            : 'border-slate-700 bg-slate-950 text-transparent'
                        }`}>
                          <Check className="w-3.5 h-3.5 stroke-[3px]" />
                        </div>

                        <div className="space-y-0.5 flex-1">
                          <div className="flex items-center justify-between gap-3">
                            <span className={`text-[12px] font-sans font-black leading-none ${isChecked ? 'text-white' : 'text-slate-300'}`}>
                              {item.label}
                            </span>
                            <span className="text-[9.5px] font-mono font-black text-slate-450 uppercase whitespace-nowrap">+{item.weight} pts</span>
                          </div>
                          <p className="text-[11px] text-slate-400 leading-relaxed font-semibold pt-1">
                            {item.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT COLUMN: LIVEMARKS scorecard */}
        <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800/80 rounded-2xl p-6.5 flex flex-col justify-between space-y-6 lg:sticky lg:top-28">
          <div className="space-y-5">
            <div>
              <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-slate-500">Telemetry Status Engine</span>
              <h3 className="font-display font-black text-base text-white uppercase mt-0.5 tracking-tight flex items-center gap-1.5">
                <Sliders className="w-4 h-4 text-emerald-450 text-emerald-400" />
                <span>Regulatory Safety Verdict</span>
              </h3>
            </div>

            {/* Dial gauge layout using CSS state */}
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-2.5xl flex flex-col items-center justify-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-36 h-36 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
              
              <div className="relative w-40 h-40 flex items-center justify-center">
                {/* Visual SVG Ring */}
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="68"
                    stroke="#141b21"
                    strokeWidth="11"
                    fill="transparent"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="68"
                    stroke={stats.scorePct >= 90 ? '#10b981' : stats.scorePct >= 72 ? '#14b8a6' : stats.scorePct >= 50 ? '#f59e0b' : '#f43f5e'}
                    strokeWidth="11"
                    strokeDasharray={2 * Math.PI * 68}
                    strokeDashoffset={2 * Math.PI * 68 * (1 - stats.scorePct / 100)}
                    fill="transparent"
                    className="transition-all duration-300 ease-out"
                    strokeLinecap="round"
                  />
                </svg>
                
                {/* Score value centered */}
                <div className="absolute inset-0 flex flex-col justify-center items-center text-center space-y-0.5">
                  <span className="text-3xl font-display font-black text-white select-none leading-none">
                    {stats.scorePct}%
                  </span>
                  <span className="text-[10px] font-mono uppercase text-slate-500 font-extrabold leading-none tracking-wider">Readiness</span>
                  <p className="text-[10px] font-mono font-black text-emerald-400 leading-none pt-1">
                    {stats.earned} / {stats.totalPossible} pts
                  </p>
                </div>
              </div>

              {/* Threshold indicator badge */}
              <div className={`mt-4 border px-4 py-1.5 rounded-xl text-[10.5px] uppercase font-mono font-bold tracking-wider leading-none text-center select-none ${stats.tierColor}`}>
                {stats.tierLabel}
              </div>
            </div>

            {/* Diagnostic Advice Message */}
            <div className="bg-slate-900 border border-slate-800/80 p-4 rounded-xl space-y-2">
              <span className="text-[9px] font-mono font-bold uppercase text-slate-500 flex items-center gap-1.5 select-none font-extrabold">
                <ShieldAlert className="w-4 h-4 text-amber-500" />
                <span>ACME Diagnostic Review</span>
              </span>
              <p className="text-[11px] text-slate-300 leading-relaxed font-semibold">
                {stats.diagnosticAdvice}
              </p>
            </div>

            {/* Category breakdown bar indicator lists */}
            <div className="space-y-3.5 pt-2">
              <span className="text-[9.5px] font-mono font-black uppercase text-slate-450 tracking-wider block">Compliance Component Scorecard:</span>
              <div className="space-y-2.5">
                {activeCategories.map(cat => {
                  const catStats = stats.categoryBreakdown[cat.id];
                  const catPct = Math.round((catStats.earned / catStats.total) * 100) || 0;
                  return (
                    <div key={cat.id} className="space-y-1">
                      <div className="flex justify-between items-center text-[10px] font-mono font-extrabold text-slate-400 uppercase">
                        <span className="truncate max-w-[200px]">{cat.title}</span>
                        <span>{catStats.earned} / {catStats.total} pts</span>
                      </div>
                      <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-slate-800/50">
                        <div 
                          className="h-full bg-emerald-500 rounded-full transition-all duration-300"
                          style={{ width: `${catPct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="border-t border-slate-850 pt-5 flex items-center gap-3">
            <button
              type="button"
              onClick={() => setShowPrintReport(true)}
              className="flex-1 py-3 bg-slate-900 hover:bg-slate-850 border border-slate-800 text-slate-300 hover:text-white font-mono font-black text-[10.5px] tracking-wider uppercase rounded-xl transition-all cursor-pointer select-none flex items-center justify-center gap-1.5"
            >
              <FileText className="w-4 h-4 text-amber-500" />
              <span>PREVIEW DETAILED REPORT</span>
            </button>
          </div>
        </div>

      </div>

      {/* Printable Diagnostic Report popup window */}
      <AnimatePresence>
        {showPrintReport && (
          <div className="fixed inset-0 bg-slate-950/90 backdrop-blur-md z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white text-slate-900 rounded-3xl max-w-2xl w-full shadow-2xl p-8 space-y-6 overflow-y-auto max-h-[90vh] relative border border-slate-200"
            >
              <button
                type="button"
                onClick={() => setShowPrintReport(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer select-none"
                title="Close report"
              >
                ✕
              </button>

              {/* REPORT BRAND HEADER */}
              <div className="border-b-2 border-slate-900 pb-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-display font-black text-lg tracking-tight bg-slate-900 text-white px-2 py-0.5 rounded uppercase leading-none">ACME</span>
                    <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-black">ADVISORY BOARD</span>
                  </div>
                  <h3 className="text-sm font-mono uppercase font-black text-slate-900 mt-1 leading-none">Acme Eduworld Services Ltd</h3>
                  <p className="text-[10px] font-mono text-slate-500 uppercase font-bold">Registration RC : 1948293</p>
                </div>

                <div className="text-right">
                  <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-mono font-bold uppercase rounded px-2.5 py-0.5 select-none leading-none">
                    Accreditation Ledger
                  </span>
                  <p className="text-[10px] font-mono text-slate-500 mt-1 uppercase font-bold">DATE: June 2026</p>
                </div>
              </div>

              {/* AUDITED FIRM SUMMARY */}
              <div className="bg-slate-50 p-4.5 rounded-xl space-y-2 text-xs text-left">
                <div className="grid grid-cols-2 gap-2 font-mono">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block font-bold">Institution Audited:</span>
                    <span className="font-bold text-slate-900">{institutionName || 'Unregistered Academy Center'}</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block font-bold">Audit Framework Template:</span>
                    <span className="font-bold text-slate-900 truncate">
                      {auditMode === 'institutional' ? `MoE Institutional: ${countryLabels[country]}` : 'Digital Inventory: Physics, Chemistry, Biology & CBT Labs'}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-200/50 text-[11px] font-mono">
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block font-bold">Cumulative Score:</span>
                    <span className="font-bold text-slate-900">{stats.earned} / {stats.totalPossible} pts</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block font-bold">Passing Ratio:</span>
                    <span className={`font-bold ${stats.scorePct >= 72 ? 'text-emerald-700' : 'text-amber-600'}`}>{stats.scorePct}% Verified</span>
                  </div>
                  <div>
                    <span className="text-[9px] text-slate-500 uppercase block font-bold">Verdict Status:</span>
                    <span className="font-bold text-slate-900 truncate">{stats.tierLabel}</span>
                  </div>
                </div>
              </div>

              {/* DETAILED STATS STATEMENT */}
              <div className="space-y-3 text-left">
                <h4 className="text-xs font-mono font-black text-slate-950 uppercase border-b border-slate-200 pb-1">Detailed Parameter Checklist Breakdown:</h4>
                <div className="space-y-2 text-xs font-mono font-medium">
                  {activeCategories.map(cat => {
                    const catStats = stats.categoryBreakdown[cat.id];
                    return (
                      <div key={cat.id} className="flex justify-between items-center bg-slate-50/50 p-2.5 rounded-lg border border-slate-100">
                        <span className="font-bold text-slate-800">{cat.title}</span>
                        <span className="font-bold text-slate-600">({catStats.earned} / {catStats.total} pts) Passed</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* ACTIONABLE CORRECTIVE ROADMAP */}
              <div className="space-y-4 pt-1 text-left">
                <h4 className="text-xs font-mono font-black text-slate-950 uppercase border-b border-slate-200 pb-1">Unresolved Compliance Gaps &amp; Corrective roadmap:</h4>
                <div className="space-y-2">
                  {/* Find missing items and list them */}
                  {activeCategories.some(cat => cat.items.some(it => !checkedIds[it.id])) ? (
                    activeCategories.map(cat => (
                      cat.items.filter(it => !checkedIds[it.id]).map(item => (
                        <div key={item.id} className="bg-rose-50/60 p-3 rounded-lg border border-rose-100/50 text-xs flex gap-2.5 items-start">
                          <AlertTriangle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
                          <div className="space-y-0.5">
                            <span className="font-bold font-mono text-[10.5px] text-rose-950 uppercase">{item.label} (Required)</span>
                            <p className="text-slate-600 font-medium leading-normal">{item.description}</p>
                          </div>
                        </div>
                      ))
                    )).flat()
                  ) : (
                    <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 text-xs flex gap-2.5 items-center">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                      <span className="font-mono font-bold text-emerald-900 uppercase">All structural licensing parameters successfully aligned! No critical corrections required.</span>
                    </div>
                  )}
                </div>
              </div>

              {/* ACTIONS FOOTER */}
              <div className="pt-4 border-t-2 border-dashed border-slate-250 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs">
                <span className="text-[10px] text-slate-500 italic font-medium leading-none text-left">
                  *This dynamic advisory report is generated by ACME Regulatory Sync and is compliant with MoE (NG), KICD (KE), and NaSIA (GH) baseline guidelines.
                </span>
                
                <div className="flex gap-2.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      window.print();
                    }}
                    className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white font-bold font-mono text-[10.5px] tracking-wider uppercase rounded-xl flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>PRINT REPORT</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPrintReport(false)}
                    className="px-4 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-705 font-bold font-mono text-[10.5px] tracking-wider uppercase rounded-xl cursor-pointer"
                  >
                    <span>CLOSE</span>
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
