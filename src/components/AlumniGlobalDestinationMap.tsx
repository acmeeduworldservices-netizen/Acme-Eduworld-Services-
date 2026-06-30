import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Globe, 
  MapPin, 
  GraduationCap, 
  Award, 
  Sparkles, 
  ArrowRight,
  TrendingUp,
  SlidersHorizontal,
  DollarSign
} from 'lucide-react';

const LAGOS_HQ_COORDS = { x: 512, y: 242 }; // Center coordinates in Africa on our 1000x500 canvas

interface Destination {
  id: string;
  institution: string;
  city: string;
  country: string;
  category: 'STEM' | 'Finance' | 'Policy' | 'Business' | 'Medical';
  coords: { x: number; y: number }; // SVG canvas 1000x500 projection
  alumniCount: number;
  avgScholarship: string;
  testScoreAvg: string;
  keyAlumni: { name: string; cohort: string; role: string }[];
  accentColor: string;
}

const DESTINATIONS: Destination[] = [
  {
    id: 'harvard',
    institution: 'Harvard University',
    city: 'Cambridge, MA',
    country: 'United States',
    category: 'Policy',
    coords: { x: 260, y: 130 },
    alumniCount: 14,
    avgScholarship: '$65,000 / Yr',
    testScoreAvg: 'GRE 328 / GMAT 730',
    accentColor: 'rose',
    keyAlumni: [
      { name: 'Dr. Temilade Alao', cohort: 'GEP Cohort 2023', role: 'M.P.P. Harvard Kennedy School' },
      { name: 'Kunle Adeleke, Esq.', cohort: 'FLA Cohort 2021', role: 'Harvard Law School Fellow' }
    ]
  },
  {
    id: 'lse',
    institution: 'London School of Economics',
    city: 'London',
    country: 'United Kingdom',
    category: 'Finance',
    coords: { x: 495, y: 105 },
    alumniCount: 22,
    avgScholarship: '£38,500 / Yr',
    testScoreAvg: 'GMAT 710 / GPA 4.80/5.0',
    accentColor: 'sky',
    keyAlumni: [
      { name: 'Chinedu Eze', cohort: 'FLA Cohort 2020', role: 'M.Sc. Finance & Economics (Chevening Scholar)' },
      { name: 'Fatima Yar’Adua', cohort: 'GEP Cohort 2022', role: 'M.Sc. Public Administration' }
    ]
  },
  {
    id: 'oxford',
    institution: 'University of Oxford',
    city: 'Oxford',
    country: 'United Kingdom',
    category: 'Policy',
    coords: { x: 485, y: 112 },
    alumniCount: 8,
    avgScholarship: 'Full Scholarship',
    testScoreAvg: 'IELTS 8.5 / GPA 4.92/5.0',
    accentColor: 'rose',
    keyAlumni: [
      { name: 'Tosin Babalola', cohort: 'FLA Cohort 2019', role: 'Rhodes Scholar - Master of Public Policy' },
      { name: 'Amara Nwosu', cohort: 'TEP Graduate 2020', role: 'Blavatnik School of Government Fellow' }
    ]
  },
  {
    id: 'mit',
    institution: 'Massachusetts Institute of Technology',
    city: 'Cambridge, MA',
    country: 'United States',
    category: 'STEM',
    coords: { x: 255, y: 122 },
    alumniCount: 11,
    avgScholarship: '$82,000 / Yr',
    testScoreAvg: 'GRE Quantitative 170 / 170',
    accentColor: 'emerald',
    keyAlumni: [
      { name: 'Chimezie Okafor', cohort: 'TEP Graduate 2022', role: 'Ph.D. Candidate in Computer Science (AI Research)' },
      { name: 'Yusuf Bello', cohort: 'FLA Cohort 2021', role: 'M.S. Robotics and Intelligent Systems' }
    ]
  },
  {
    id: 'uct',
    institution: 'University of Cape Town',
    city: 'Cape Town',
    country: 'South Africa',
    category: 'Business',
    coords: { x: 550, y: 395 },
    alumniCount: 45,
    avgScholarship: 'R 180,000 / Yr',
    testScoreAvg: 'GMAT 680 / GPA 4.2/5.0',
    accentColor: 'amber',
    keyAlumni: [
      { name: 'Sipho Ndlovu', cohort: 'FLA Cohort 2018', role: 'UCT Graduate School of Business MBA' },
      { name: 'Abebi Adebayo', cohort: 'GEP Cohort 2020', role: 'M.Sc. Development Economics' }
    ]
  },
  {
    id: 'toronto',
    institution: 'University of Toronto',
    city: 'Toronto',
    country: 'Canada',
    category: 'STEM',
    coords: { x: 235, y: 110 },
    alumniCount: 19,
    avgScholarship: '$42,000 CAD',
    testScoreAvg: 'IELTS 8.0 / GRE 325',
    accentColor: 'emerald',
    keyAlumni: [
      { name: 'Ngozi Okonjo', cohort: 'TEP Graduate 2021', role: 'M.Sc. Bio-informatics & Genetics Research' },
      { name: 'David Mensah', cohort: 'FLA Cohort 2020', role: 'Software Engineer at Shopify Toronto' }
    ]
  },
  {
    id: 'nust',
    institution: 'Namibia Univ of Science & Tech',
    city: 'Windhoek',
    country: 'Namibia',
    category: 'STEM',
    coords: { x: 545, y: 355 },
    alumniCount: 16,
    avgScholarship: 'SADC Grant',
    testScoreAvg: 'GPA 4.40 / 5.00',
    accentColor: 'emerald',
    keyAlumni: [
      { name: 'Ester Nangolo', cohort: 'TEP Graduate 2023', role: 'AI Cloud Architect / Tech Officer' },
      { name: 'Immanuel Ndonga', cohort: 'FLA Cohort 2019', role: 'M.Sc. Cybersecurity Operations' }
    ]
  },
  {
    id: 'legon',
    institution: 'University of Ghana (Legon)',
    city: 'Accra',
    country: 'Ghana',
    category: 'Finance',
    coords: { x: 485, y: 245 },
    alumniCount: 38,
    avgScholarship: 'WASCAL Fellowship',
    testScoreAvg: 'GPA 3.85 / 4.00',
    accentColor: 'sky',
    keyAlumni: [
      { name: 'Kofi Owusu', cohort: 'FLA Cohort 2021', role: 'Advisory Associate at KPMG West Africa' },
      { name: 'Efua Mensah', cohort: 'GEP Graduate 2019', role: 'Policy Analyst at Ministry of Finance Ghana' }
    ]
  },
  {
    id: 'makerere',
    institution: 'Makerere University',
    city: 'Kampala',
    country: 'Uganda',
    category: 'Medical',
    coords: { x: 575, y: 285 },
    alumniCount: 29,
    avgScholarship: 'WHO Africa Grant',
    testScoreAvg: 'MCAT 512 Equivalent / Bio GPA 5.0',
    accentColor: 'emerald',
    keyAlumni: [
      { name: 'Dr. Koffi Mensah', cohort: 'FLA Cohort 2019', role: 'Epidemiological Field Director' },
      { name: 'Zainab Umar', cohort: 'TEP Graduate 2021', role: 'Cardiovascular Research Specialist' }
    ]
  }
];

export default function AlumniGlobalDestinationMap() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'STEM' | 'Finance' | 'Policy' | 'Business' | 'Medical'>('all');
  const [hoveredDest, setHoveredDest] = useState<Destination | null>(null);
  const [activeDest, setActiveDest] = useState<Destination | null>(DESTINATIONS[0]);

  const filteredDestinations = DESTINATIONS.filter(
    (dest) => selectedCategory === 'all' || dest.category === selectedCategory
  );

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden p-6 sm:p-8 space-y-6 shadow-xl relative">
      <div className="absolute top-0 right-0 w-80 h-80 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
      
      {/* Header Info */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-1">
          <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-black px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/15 rounded-lg select-none">
            GLOBAL PLACEMENT IMPACT
          </span>
          <h2 className="font-display font-black text-xl sm:text-2xl text-white tracking-tight pt-1">
            Alumni Global Destination Map
          </h2>
          <p className="text-[12px] text-slate-400 max-w-xl">
            Interactive geo-visualization mapping elite corporate and postgraduate scholarship placements secured by ACME cohorts across North America, Europe, Asia, and larger Africa.
          </p>
        </div>
        
        {/* Floating Counter stats */}
        <div className="flex items-center gap-4 bg-slate-950/80 border border-slate-800/80 px-4.5 py-3 rounded-2xl shrink-0">
          <div className="space-y-0.5">
            <p className="text-[10px] font-mono font-bold uppercase text-slate-500">Global Locations</p>
            <p className="text-xl font-display font-black text-amber-400">120+ Universities</p>
          </div>
          <div className="w-px h-8 bg-slate-800" />
          <div className="space-y-0.5">
            <p className="text-[10px] font-mono font-bold uppercase text-slate-500">Scholars Tracked</p>
            <p className="text-xl font-display font-black text-emerald-400">2,500+ Alumni</p>
          </div>
        </div>
      </div>

      {/* Filters Box */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-slate-950/50 p-3 rounded-2.5xl border border-slate-800/60">
        <div className="flex items-center gap-2 text-slate-400 text-xs font-mono font-bold pl-2">
          <SlidersHorizontal className="w-4 h-4 text-emerald-400" />
          <span>Cohort Academic Target:</span>
        </div>
        
        <div className="flex flex-wrap gap-1.5">
          {[
            { id: 'all', label: 'All Fields' },
            { id: 'STEM', label: 'STEM & AI' },
            { id: 'Finance', label: 'Finance & Econ' },
            { id: 'Policy', label: 'Public Policy' },
            { id: 'Business', label: 'Business Admin' },
            { id: 'Medical', label: 'Medicine & Health' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`text-[10.5px] font-mono tracking-wider font-extrabold uppercase px-3.5 py-1.5 rounded-xl transition-all cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-emerald-500 text-slate-950 font-black shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Dynamic SVG Vector World Map (Col span 7) */}
        <div className="lg:col-span-7 h-[420px] rounded-2xl overflow-hidden border border-slate-800 bg-slate-950 relative z-0 select-none">
          
          {/* Subtle Grid background pattern inside map wrapper */}
          <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none" />
          
          <svg 
            className="w-full h-full" 
            viewBox="0 0 1000 500" 
            style={{ background: '#030712' }}
          >
            {/* Minimalist Vector Continents Paths */}
            <g fill="rgba(30, 41, 59, 0.2)" stroke="rgba(71, 85, 105, 0.15)" strokeWidth="1">
              {/* North America */}
              <path d="M 80,40 L 330,40 Q 360,110 320,160 Q 250,210 180,210 Q 140,160 100,100 Z" />
              {/* South America */}
              <path d="M 180,210 Q 250,210 290,260 L 320,320 Q 300,420 250,470 L 220,380 Z" />
              {/* Eurasia (Europe + Asia) */}
              <path d="M 380,30 L 960,30 L 980,280 Q 820,320 720,280 Q 560,280 430,160 Z" />
              {/* Africa */}
              <path d="M 430,160 Q 580,180 610,240 L 640,320 Q 580,410 560,450 L 510,400 Q 420,290 410,240 Z" />
              {/* Australia */}
              <path d="M 780,340 Q 920,340 930,410 L 860,450 Q 800,410 780,340 Z" />
              {/* Greenland */}
              <path d="M 300,10 L 410,10 L 380,45 L 310,40 Z" />
            </g>

            {/* Arched Bezier Flight Paths (Originating from Lagos, Nigeria) */}
            {filteredDestinations.map((dest) => {
              const isActive = activeDest?.id === dest.id;
              const isHovered = hoveredDest?.id === dest.id;
              const pathColor = 
                dest.accentColor === 'rose' ? '#f43f5e' : 
                dest.accentColor === 'sky' ? '#38bdf8' : 
                dest.accentColor === 'emerald' ? '#34d399' : 
                dest.accentColor === 'amber' ? '#fbbf24' : '#2dd4bf';

              // Control point for a beautiful high curve arch
              const midX = (LAGOS_HQ_COORDS.x + dest.coords.x) / 2;
              const midY = Math.min(LAGOS_HQ_COORDS.y, dest.coords.y) - 60; // Pull curve upwards

              return (
                <g key={`path-${dest.id}`}>
                  {/* Subtle pulsing background line */}
                  <path
                    d={`M ${LAGOS_HQ_COORDS.x},${LAGOS_HQ_COORDS.y} Q ${midX},${midY} ${dest.coords.x},${dest.coords.y}`}
                    fill="none"
                    stroke={pathColor}
                    strokeWidth={isActive || isHovered ? 2.5 : 1}
                    strokeDasharray={isActive ? "none" : "4 6"}
                    opacity={isActive ? 0.9 : isHovered ? 0.7 : 0.3}
                    className="transition-all duration-300"
                  />
                  {/* Animated meteor/pulse moving along the active path */}
                  {isActive && (
                    <circle r="4" fill="#ffffff" className="animate-pulse">
                      <animateMotion
                        path={`M ${LAGOS_HQ_COORDS.x},${LAGOS_HQ_COORDS.y} Q ${midX},${midY} ${dest.coords.x},${dest.coords.y}`}
                        dur="2.5s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}
                </g>
              );
            })}

            {/* Lagos HQ Hub Center Node */}
            <g transform={`translate(${LAGOS_HQ_COORDS.x}, ${LAGOS_HQ_COORDS.y})`}>
              <circle r="12" fill="rgba(16, 185, 129, 0.2)" className="animate-ping" />
              <circle r="6" fill="#10b981" stroke="#ffffff" strokeWidth="2" className="shadow-lg" />
            </g>

            {/* University Nodes */}
            {filteredDestinations.map((dest) => {
              const isActive = activeDest?.id === dest.id;
              const isHovered = hoveredDest?.id === dest.id;
              const nodeColor = 
                dest.accentColor === 'rose' ? '#f43f5e' : 
                dest.accentColor === 'sky' ? '#38bdf8' : 
                dest.accentColor === 'emerald' ? '#34d399' : 
                dest.accentColor === 'amber' ? '#fbbf24' : '#2dd4bf';

              return (
                <g 
                  key={`node-${dest.id}`} 
                  transform={`translate(${dest.coords.x}, ${dest.coords.y})`}
                  className="cursor-pointer"
                  onClick={() => setActiveDest(dest)}
                  onMouseEnter={() => setHoveredDest(dest)}
                  onMouseLeave={() => setHoveredDest(null)}
                >
                  <circle 
                    r={isActive ? 10 : isHovered ? 8 : 5} 
                    fill={nodeColor} 
                    opacity={isActive || isHovered ? 0.4 : 0.8}
                    className="transition-all duration-300"
                  />
                  <circle 
                    r={isActive ? 5 : isHovered ? 4.5 : 3.5} 
                    fill="#ffffff" 
                    stroke={nodeColor}
                    strokeWidth="2"
                    className="transition-all duration-300"
                  />
                </g>
              );
            })}
          </svg>
          
          {/* Map Overlay Badge */}
          {hoveredDest && (
            <div className="absolute bottom-4 left-4 bg-slate-950/90 border border-slate-800 p-3 rounded-xl z-20 pointer-events-none max-w-xs transition-opacity duration-200">
              <span className="text-[9px] font-mono uppercase text-emerald-400 font-bold block">{hoveredDest.category} Tracking</span>
              <p className="font-display font-black text-white text-[12.5px] leading-tight pt-0.5">{hoveredDest.institution}</p>
              <p className="text-[10.5px] text-slate-400">{hoveredDest.city}, {hoveredDest.country}</p>
            </div>
          )}
        </div>

        {/* Selected Destination Highlights Sidebar (Col span 5) */}
        <div className="lg:col-span-5 bg-slate-950/80 border border-slate-800/80 rounded-2xl p-6 flex flex-col justify-between space-y-6">
          {activeDest ? (
            <div className="space-y-5">
              {/* Institution Title panel */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className={`text-[8.5px] font-mono leading-none tracking-widest font-black uppercase px-2 py-1 rounded-sm border ${
                    activeDest.category === 'STEM' ? 'bg-emerald-500/10 text-emerald-450 border-emerald-500/20' :
                    activeDest.category === 'Finance' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                    activeDest.category === 'Policy' ? 'bg-rose-500/10 text-rose-450 border-rose-500/20' :
                    activeDest.category === 'Business' ? 'bg-amber-500/10 text-amber-450 border-amber-500/20' :
                    'bg-teal-500/10 text-teal-450 border-teal-500/20'
                  }`}>
                    {activeDest.category} Placement Tracking
                  </span>
                  <div className="flex items-center gap-1 text-[11px] font-mono text-slate-400 font-bold">
                    <MapPin className="w-3.5 h-3.5 text-slate-500" />
                    <span>{activeDest.city}</span>
                  </div>
                </div>
                
                <h3 className="font-display font-black text-lg sm:text-xl text-white tracking-tight leading-snug">
                  {activeDest.institution}
                </h3>
                <p className="text-[11px] text-slate-400 font-semibold uppercase leading-none">
                  {activeDest.country}
                </p>
              </div>

              {/* Recruitment / Placement Metrics */}
              <div className="grid grid-cols-2 gap-3.5 pt-1">
                <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl space-y-1">
                  <span className="text-[9px] font-mono font-bold uppercase text-slate-500 flex items-center gap-1 select-none">
                    <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
                    <span>Placed Alumni</span>
                  </span>
                  <p className="font-display font-black text-slate-100 text-lg leading-none">{activeDest.alumniCount} Candidates</p>
                </div>

                <div className="bg-slate-900 border border-slate-800 p-3 rounded-xl space-y-1">
                  <span className="text-[9px] font-mono font-bold uppercase text-slate-500 flex items-center gap-1 select-none">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Avg Grants</span>
                  </span>
                  <p className="font-display font-black text-emerald-400 text-base leading-none truncate" title={activeDest.avgScholarship}>
                    {activeDest.avgScholarship}
                  </p>
                </div>
              </div>

              {/* Requirement standards */}
              <div className="bg-slate-900 border border-slate-800/80 p-3.5 rounded-xl space-y-1">
                <span className="text-[9px] font-mono font-bold uppercase text-slate-500 flex items-center gap-1 select-none">
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Avg Admissions Scores</span>
                </span>
                <p className="text-xs font-mono font-extrabold text-slate-200">
                  {activeDest.testScoreAvg}
                </p>
              </div>

              {/* Featured Alumni Profiles */}
              <div className="space-y-2.5">
                <span className="text-[10px] font-mono font-black uppercase text-slate-400 tracking-wider block">Featured Cohort Alumni:</span>
                <div className="space-y-2">
                  {activeDest.keyAlumni.map((alum, i) => (
                    <div key={i} className="bg-slate-900/50 border border-slate-850 p-3 rounded-xl hover:bg-slate-900 transition-colors">
                      <div className="flex justify-between items-start gap-2">
                        <span className="font-display font-extrabold text-xs text-white leading-snug">{alum.name}</span>
                        <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/10 font-bold select-none whitespace-nowrap">{alum.cohort}</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1 leading-snug">{alum.role}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-center items-center text-center p-6 space-y-2.5">
              <Globe className="w-10 h-10 text-slate-700 animate-[spin_5s_linear_infinite]" />
              <div>
                <p className="text-stone-300 font-extrabold text-sm uppercase font-mono">No Institution Selected</p>
                <p className="text-stone-500 text-xs max-w-xs mx-auto">Select any global research marker on the active layout map representation to review regional placements.</p>
              </div>
            </div>
          )}

          {/* Prompt footer action */}
          <div className="border-t border-slate-800/80 pt-4 text-center">
            <span className="text-[10.5px] font-sans text-slate-500 flex items-center justify-center gap-1.5 font-bold">
              <span>Ready for global placement training?</span>
              <ArrowRight className="w-3.5 h-3.5 text-emerald-500" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
