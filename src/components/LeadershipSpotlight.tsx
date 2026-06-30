import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  Award,
  BookOpen, 
  Linkedin, 
  Mail, 
  ChevronRight, 
  X,
  ShieldCheck,
  Briefcase,
  Loader2
} from 'lucide-react';

interface Leader {
  id: string;
  name: string;
  role: string;
  category: 'board' | 'academic';
  avatarLetter: string;
  avatarBgColor: string;
  bioSummary: string;
  fullBio: string;
  credentials: string[];
  achievements: string[];
  email: string;
  linkedin: string;
}

const LEADERS: Leader[] = [
  {
    id: 'dr-evelyn-adebayo',
    name: 'Dr. Evelyn Adebayo',
    role: 'Board Chairperson & Senior Advisor on Policy',
    category: 'board',
    avatarLetter: 'EA',
    avatarBgColor: 'bg-emerald-950 text-emerald-400 border-emerald-500/25',
    bioSummary: 'Distinguished educationist with 25+ years in international policy development and regional licensing integration.',
    fullBio: 'Dr. Evelyn Adebayo has spent over two decades working at the intersection of educational reform and public administration. As a former senior consultant with various global developmental agencies, she brings high-fidelity governance frameworks to ACME. She guides our institutional licensing strategies and spearheads our partnerships with regional ministries of education to ensure all ACME programs are accredited and universally recognized.',
    credentials: [
      'Ph.D. in Educational Policy — Harvard University',
      'M.A. in Public Administration — University of Ibadan',
      'Senior Fellow, African Academy of Education Governance'
    ],
    achievements: [
      'Drafted the 2018 Secondary STEM Education Integration Framework.',
      'Represented academic governance panels at UNESCO conferences in Geneva.',
      'Secured cross-border curriculum licensing alliances for over 50 regional affiliates.'
    ],
    email: 'e.adebayo@acme-eduworld.com',
    linkedin: 'https://linkedin.com/in/evelyn-adebayo-acme'
  },
  {
    id: 'prof-chidi-okafor',
    name: 'Prof. Chidi Okafor',
    role: 'Academic Director & Cognitive Research Lead',
    category: 'academic',
    avatarLetter: 'CO',
    avatarBgColor: 'bg-slate-900 text-amber-400 border-amber-500/25',
    bioSummary: 'Pioneering researcher in adaptive cognitive learning pathways and interactive student testing standards.',
    fullBio: 'Professor Chidi Okafor is a renowned researcher in learning psychology and assessment methodologies. He oversees all ACME curriculum tracks, ensuring they are rooted in the latest empirical cognitive science. Prof. Okafor’s proprietary "Adaptive Competency Framework" has been praised for boosting student board examination success rates (WAEC, JAMB, Cambridge, GRE) to historic averages.',
    credentials: [
      'Ph.D. in Cognitive Development & Learning Models — University of Ibadan',
      'M.Ed. in Assessment & Evaluation — University of Ghana',
      'Editorial Board Member, West African Journal of Educational Research'
    ],
    achievements: [
      'Developed the ACME Computer-Based Diagnostic Assessment System.',
      'Published 40+ peer-reviewed papers on student motivation and adaptive exam preparation.',
      'Received the 2021 Excellence in Cognitive Resource Development award.'
    ],
    email: 'c.okafor@acme-eduworld.com',
    linkedin: 'https://linkedin.com/in/chidi-okafor-acme'
  },
  {
    id: 'mrs-amina-yusuf',
    name: 'Mrs. Amina Yusuf',
    role: 'Exec. Director of Vocational & Capacity Building',
    category: 'board',
    avatarLetter: 'AY',
    avatarBgColor: 'bg-slate-900 text-teal-400 border-teal-500/25',
    bioSummary: 'Senior human capital expert bridging the gap between tertiary institutions and elite industry placement.',
    fullBio: 'Mrs. Amina Yusuf directs ACME\'s professional development, HR training, and corporate capacity programs. With her extensive corporate background, she designs the Graduate Employability Initiative (GEI) and serves as our liaison with major financial, engineering, and tech organizations throughout West Africa to secure placements for our high-impact cohorts.',
    credentials: [
      'M.B.A. in International Human Resource Management — London School of Economics',
      'B.Sc. in Business Administration — Covenant University',
      'Certified Member, Chartered Institute of Personnel Management (CIPM)'
    ],
    achievements: [
      'Created partnerships with 120+ standard African corporate organizations for internship placement.',
      'Over the last five years, mentored 2,500+ professionals into senior managerial positions.',
      'Launched the Women in Executive STEM leadership coaching track.'
    ],
    email: 'a.yusuf@acme-eduworld.com',
    linkedin: 'https://linkedin.com/in/amina-yusuf-acme'
  },
  {
    id: 'barrister-tariq-mensah',
    name: 'Barrister Tariq Mensah',
    role: 'Board Secretary & Chief Legal Counsel',
    category: 'academic',
    avatarLetter: 'TM',
    avatarBgColor: 'bg-emerald-950/80 text-emerald-300 border-emerald-500/10',
    bioSummary: 'Expert in corporate law, international education protocols, and academic hub compliance audits.',
    fullBio: 'Barrister Tariq Mensah supervises compliance, licensing, and ethical governance across all ACME hubs, partner schools, and online coaching platforms. He counsels founders of schools on legal licensing parameters, school zoning, staff audit obligations, and cross-border higher educational standards.',
    credentials: [
      'LL.M. in International Education Law & Policy — University of Ghana',
      'Barrister at Law (B.L.) — Nigeria Law School',
      'Legal Counsel, Academic Licensing and Accreditation Association'
    ],
    achievements: [
      'Resolved cross-border licensing mandates for ACME’s expansion in Ghana, Nigeria, and Kenya.',
      'Conducted 150+ legal compliance seminars for private secondary education administrators.',
      'Serves as chief ethical arbitrator for student/academic exchange programs.'
    ],
    email: 't.mensah@acme-eduworld.com',
    linkedin: 'https://linkedin.com/in/tariq-mensah-acme'
  }
];

export default function LeadershipSpotlight() {
  const [selectedLeader, setSelectedLeader] = useState<Leader | null>(null);
  const [isBioLoading, setIsBioLoading] = useState<boolean>(false);
  const [loadingStep, setLoadingStep] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<'all' | 'board' | 'academic'>('all');

  const handleOpenBio = (leader: Leader) => {
    setSelectedLeader(leader);
    setIsBioLoading(true);
    setLoadingStep('Accessing institutional directory...');

    setTimeout(() => {
      setLoadingStep('Decrypting verified achievements...');
    }, 450);

    setTimeout(() => {
      setIsBioLoading(false);
    }, 950);
  };

  const filteredLeaders = LEADERS.filter(
    (leader) => activeFilter === 'all' || leader.category === activeFilter
  );

  return (
    <section id="leadership-spotlight" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      {/* Header section with badge */}
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="text-[10px] font-mono tracking-widest text-emerald-600 uppercase font-black px-2.5 py-1 bg-emerald-50 border border-emerald-100 rounded-full select-none">
          Governance & Standards
        </span>
        <h2 className="font-display font-black text-2.5xl sm:text-3xl text-slate-950 mt-3 tracking-tight">
          Leadership Spotlight
        </h2>
        <p className="text-[12px] leading-relaxed text-slate-500 mt-2 max-w-lg mx-auto">
          Meet the experienced board trustees and academic directors coordinating strategic growth, regional compliance, and elite curricula standards at ACME.
        </p>
        <div className="w-12 h-1 bg-emerald-605 mx-auto mt-4 rounded-full" />
      </div>

      {/* Filter Tabs */}
      <div className="flex justify-center items-center gap-1.5 mb-10 max-w-xs mx-auto bg-slate-100 p-1.5 rounded-2xl border border-slate-200/50">
        <button
          onClick={() => setActiveFilter('all')}
          className={`text-[10.5px] font-sans font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
            activeFilter === 'all'
              ? 'bg-white text-slate-950 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          All
        </button>
        <button
          onClick={() => setActiveFilter('board')}
          className={`text-[10.5px] font-sans font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
            activeFilter === 'board'
              ? 'bg-white text-slate-950 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          Board
        </button>
        <button
          onClick={() => setActiveFilter('academic')}
          className={`text-[10.5px] font-sans font-bold uppercase tracking-wider px-3.5 py-2 rounded-xl transition-all cursor-pointer ${
            activeFilter === 'academic'
              ? 'bg-white text-slate-950 shadow-sm'
              : 'text-slate-500 hover:text-slate-900'
          }`}
        >
          Directors
        </button>
      </div>

      {/* Leaders Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <AnimatePresence mode="popLayout">
          {filteredLeaders.map((leader) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -15 }}
              transition={{ duration: 0.3 }}
              key={leader.id}
              whileHover={{ 
                y: -6, 
                borderColor: 'rgba(16, 185, 129, 0.4)',
                boxShadow: '0 20px 25px -5px rgba(16, 185, 129, 0.05)'
              }}
              className="bg-white border border-slate-200/85 rounded-2xl p-6 flex flex-col justify-between transition-colors duration-300 relative group overflow-hidden"
            >
              {/* Corner Design Trim */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-emerald-500/5 to-transparent rounded-tr-2xl pointer-events-none" />
              
              <div className="space-y-4">
                {/* Visual Avatar Identifier */}
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-display font-black text-lg border shadow-sm ${leader.avatarBgColor}`}>
                  {leader.avatarLetter}
                </div>

                <div className="space-y-1">
                  <span className={`text-[8.5px] font-mono font-bold tracking-widest uppercase px-2 py-0.5 rounded ${
                    leader.category === 'board' 
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-100/50' 
                      : 'bg-amber-50 text-amber-700 border border-amber-100/50'
                  }`}>
                    {leader.category === 'board' ? 'Governing Board' : 'Academic Board'}
                  </span>
                  <h3 className="font-display font-black text-sm text-slate-900 group-hover:text-emerald-800 transition-colors pt-1.5">
                    {leader.name}
                  </h3>
                  <p className="text-[10px] font-mono font-extrabold text-[#748094] uppercase leading-tight">
                    {leader.role}
                  </p>
                </div>

                <p className="text-[11.5px] text-slate-500 leading-relaxed font-sans font-normal line-clamp-3">
                  {leader.bioSummary}
                </p>
              </div>

              <div className="pt-5 mt-5 border-t border-slate-100/80 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => handleOpenBio(leader)}
                  className="text-[10.5px] font-sans font-black uppercase tracking-wider text-emerald-700 group hover:text-slate-950 flex items-center gap-1.5 cursor-pointer mt-1"
                >
                  <span>View Biographies</span>
                  <ChevronRight className="w-3.5 h-3.5 text-emerald-600 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Interactive Biography Detailed Lightbox */}
      <AnimatePresence>
        {selectedLeader && (
          <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white border border-slate-800/10 rounded-3xl max-w-3xl w-full shadow-2xl overflow-hidden relative font-sans flex flex-col md:flex-row"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setSelectedLeader(null)}
                className="absolute top-4 right-4 z-20 p-2 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
                title="Close Biographies Panel"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Column - Decorative Info Visual */}
              <div className="md:w-72 bg-slate-950 text-white p-8 flex flex-col justify-between relative overflow-hidden shrink-0 border-r border-slate-900">
                <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
                <div className="space-y-6 z-10">
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center font-display font-black text-xl border shadow-md ${selectedLeader.avatarBgColor}`}>
                    {selectedLeader.avatarLetter}
                  </div>
                  <div>
                    <h4 className="font-display font-black text-base text-white tracking-tight">{selectedLeader.name}</h4>
                    <p className="text-[10px] font-mono text-emerald-400 font-extrabold uppercase tracking-wide mt-1 leading-snug">
                      {selectedLeader.role}
                    </p>
                  </div>
                </div>

                <div className="space-y-2 pt-8 z-10 border-t border-slate-900">
                  <div className="flex items-center gap-2.5 text-[10.5px] text-slate-400 hover:text-white transition-colors">
                    <Mail className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
                    <span className="font-mono truncate">{selectedLeader.email}</span>
                  </div>
                  <a
                    href={selectedLeader.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-2.5 text-[10.5px] text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    <Linkedin className="w-3.5 h-3.5 shrink-0 text-emerald-500" />
                    <span className="font-mono truncate">Connected on LinkedIn</span>
                  </a>
                </div>
              </div>

              {/* Right Column - Core Biographies */}
              {isBioLoading ? (
                <div className="flex-1 p-8 overflow-y-auto max-h-[85vh] md:max-h-[550px] space-y-6 flex flex-col justify-center min-h-[350px]">
                  <div className="space-y-4 animate-pulse">
                    <div className="h-3 bg-slate-200 rounded w-1/4" />
                    <div className="h-6 bg-slate-200 rounded w-1/2" />
                    <div className="space-y-2.5 pt-2">
                      <div className="h-4 bg-slate-100/90 rounded w-full" />
                      <div className="h-4 bg-slate-100/90 rounded w-5/6" />
                      <div className="h-4 bg-slate-100/90 rounded w-4/5" />
                    </div>
                    <div className="h-4 bg-slate-100/90 rounded w-11/12" />
                  </div>

                  <div className="space-y-3 animate-pulse pt-4 border-t border-slate-100">
                    <div className="h-3 bg-slate-200 rounded w-1/3" />
                    <div className="space-y-2">
                      <div className="h-4 bg-slate-100/90 rounded w-3/4" />
                      <div className="h-4 bg-slate-100/90 rounded w-2/3" />
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 text-xs font-mono text-emerald-600 font-bold bg-emerald-50 border border-emerald-100/50 p-3 rounded-2xl select-none mt-2">
                    <Loader2 className="w-4 h-4 animate-spin text-emerald-600 shrink-0" />
                    <span>{loadingStep}</span>
                  </div>
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="flex-1 p-8 overflow-y-auto max-h-[85vh] md:max-h-[550px] space-y-6"
                >
                  <div>
                    <span className="text-[8.5px] font-mono font-bold tracking-widest text-emerald-600 uppercase bg-emerald-50 border border-emerald-100/50 px-2 py-0.5 rounded select-none">
                      Overview Profile
                    </span>
                    <h3 className="text-base font-display font-black text-slate-950 mt-1.5">
                      Professional Biography
                    </h3>
                    <p className="text-[11.5px] leading-relaxed text-slate-600 mt-2 font-normal font-sans">
                      {selectedLeader.fullBio}
                    </p>
                  </div>

                  {/* Educational Track Credentials */}
                  <div className="space-y-2.5">
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#5e6677] flex items-center gap-1.5 select-none font-bold">
                      <GraduationCap className="w-4 h-4 text-emerald-600" />
                      <span>Academic Credentials</span>
                    </h4>
                    <ul className="space-y-1.5 pl-0">
                      {selectedLeader.credentials.map((cred, idx) => (
                        <li key={idx} className="text-[11px] text-slate-500 font-medium leading-normal flex items-start gap-2">
                          <span className="text-emerald-500 shrink-0 text-[10px] mt-0.5">•</span>
                          <span>{cred}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Regional Strategic Achievements */}
                  <div className="space-y-2.5">
                    <h4 className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#5e6677] flex items-center gap-1.5 select-none font-bold">
                      <Award className="w-4 h-4 text-amber-500" />
                      <span>Selected Institutional Impact</span>
                    </h4>
                    <ul className="space-y-1.5 pl-0">
                      {selectedLeader.achievements.map((ach, idx) => (
                        <li key={idx} className="text-[11px] text-slate-505 font-medium leading-normal flex items-start gap-2">
                          <span className="text-amber-500 shrink-0 text-[10px] mt-0.5">✓</span>
                          <span>{ach}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
