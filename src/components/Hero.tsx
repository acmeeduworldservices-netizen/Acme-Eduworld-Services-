import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { 
  Search, 
  Award, 
  Sparkles,
  Target,
  Globe
} from 'lucide-react';
import { EXCELLENCE_TAGLINES, CORPORATE_VISION, CORPORATE_MISSION, BUSINESS_DIVISIONS, FLAGSHIP_PROGRAMS } from '../data';

interface HeroProps {
  onNavigate: (tabId: string) => void;
  setSelectedDivisionId: (id: string | null) => void;
  setSelectedProgramId: (id: string | null) => void;
  brandName?: string;
  brandSuffix?: string;
  customTagline?: string;
}

export default function Hero({ 
  onNavigate, 
  setSelectedDivisionId, 
  setSelectedProgramId,
  brandName = 'ACME',
  brandSuffix = 'EduWorld SERVICES',
  customTagline = "Cultivating Intellectual & Technical Competence for Africa's Global Success"
}: HeroProps) {
  const [taglineIndex, setTaglineIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<{ type: 'division' | 'program'; name: string; targetId: string; highlight: string }[]>([]);

  // Parallax scroll hooks
  const { scrollY } = useScroll();
  const bgY1 = useTransform(scrollY, [0, 500], [0, 150]);
  const bgY2 = useTransform(scrollY, [0, 500], [0, -150]);

  // Rotate taglines automatically
  useEffect(() => {
    const timer = setInterval(() => {
      setTaglineIndex((prev) => (prev + 1) % EXCELLENCE_TAGLINES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Handle real-time indexed search
  useEffect(() => {
    if (!searchQuery.trim()) {
      setSearchResults([]);
      return;
    }

    const query = searchQuery.toLowerCase();
    const matches: { type: 'division' | 'program'; name: string; targetId: string; highlight: string }[] = [];

    // Search inside divisions (services and text)
    BUSINESS_DIVISIONS.forEach(div => {
      const matchService = div.services.find(s => s.toLowerCase().includes(query));
      if (div.name.toLowerCase().includes(query) || div.tagline.toLowerCase().includes(query) || div.description.toLowerCase().includes(query) || matchService) {
        matches.push({
          type: 'division',
          name: div.name,
          targetId: div.id,
          highlight: matchService || div.tagline
        });
      }
    });

    // Search inside flagship programs
    FLAGSHIP_PROGRAMS.forEach(prog => {
      const matchPillar = prog.curriculumMajorPillars.find(p => p.toLowerCase().includes(query));
      if (prog.name.toLowerCase().includes(query) || prog.tagline.toLowerCase().includes(query) || prog.description.toLowerCase().includes(query) || matchPillar) {
        matches.push({
          type: 'program',
          name: prog.name,
          targetId: prog.id,
          highlight: matchPillar || prog.tagline
        });
      }
    });

    setSearchResults(matches.slice(0, 5)); // Limit to top 5 results
  }, [searchQuery]);

  const handleSearchResultClick = (result: typeof searchResults[0]) => {
    setSearchQuery('');
    if (result.type === 'division') {
      setSelectedDivisionId(result.targetId);
      onNavigate('divisions');
    } else {
      setSelectedProgramId(result.targetId);
      onNavigate('programs');
    }
  };

  return (
    <div className="relative bg-slate-900 overflow-hidden text-white bg-grid-pattern pt-20 pb-20 md:pt-28 md:pb-28">
      {/* Dynamic Cosmic Glow Backdrops */}
      <motion.div 
        style={{ y: bgY1 }}
        className="absolute -top-32 -left-32 w-[600px] h-[600px] bg-emerald-600/20 rounded-full blur-[120px] pointer-events-none" 
      />
      <motion.div 
        style={{ y: bgY2 }}
        className="absolute -bottom-32 -right-32 w-[600px] h-[600px] bg-teal-600/20 rounded-full blur-[120px] pointer-events-none" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center text-center">
        
        {/* Beautiful Welcome Label */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="inline-flex items-center gap-2 mb-6 bg-slate-950/60 border border-slate-800 rounded-full px-4 py-1.5 text-[10px] font-mono tracking-widest text-emerald-400 uppercase shadow-md"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Pan-African Learning Ecosystem</span>
        </motion.div>

        {/* Majestic Centered Welcome Headline */}
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
           className="space-y-4 mb-8"
        >
          <h1 className="font-display font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight text-white mb-2">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400">
              Welcome to 
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-500 to-emerald-350 drop-shadow-sm font-extrabold">
              {brandName || 'ACME'} {brandSuffix || 'EduWorld'}
            </span>
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed">
            {customTagline || "Cultivating Intellectual & Technical Competence for Africa's Global Success"}
          </p>
        </motion.div>

        {/* Search Bar - Centered */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          className="relative w-full max-w-2xl mx-auto mb-20 z-30"
        >
          <div className="relative group">
            <div className="absolute inset-0 bg-emerald-500/20 blur-xl rounded-full opacity-50 group-hover:opacity-100 transition-opacity duration-500"></div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search programs, coaching, vocational training..."
              className="relative w-full bg-slate-900/80 border border-slate-700 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/50 rounded-full py-4 sm:py-5 pl-6 pr-14 text-sm sm:text-base text-white placeholder-slate-400 focus:outline-none transition-all shadow-2xl backdrop-blur-md"
            />
            <div className="absolute right-4 top-1/2 -translate-y-1/2 bg-emerald-600 p-2.5 rounded-full text-white shadow-lg pointer-events-none">
              <Search className="w-5 h-5" />
            </div>
          </div>

          {/* Dynamic matching search options dropdown */}
          {searchResults.length > 0 && (
            <div className="absolute left-0 right-0 mt-3 bg-white text-slate-900 border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-40 text-left">
              <div className="bg-slate-50 px-4 py-2.5 text-xs font-mono tracking-wider text-slate-500 uppercase border-b border-slate-100 flex justify-between items-center">
                <span>Directory Match</span>
                <span className="text-emerald-700 font-bold">{searchResults.length} Match(es)</span>
              </div>
              <div className="divide-y divide-slate-100 max-h-60 overflow-y-auto">
                {searchResults.map((result, index) => (
                  <button
                    key={index}
                    onClick={() => handleSearchResultClick(result)}
                    className="w-full text-left p-4 hover:bg-emerald-50/80 transition-all flex justify-between items-center gap-4 cursor-pointer group"
                  >
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-slate-900 truncate group-hover:text-emerald-800 transition-colors">
                        {result.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate mt-1">
                        {result.highlight}
                      </p>
                    </div>
                    <span className="shrink-0 text-[10px] font-bold tracking-widest uppercase bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full border border-emerald-200">
                      {result.type}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </motion.div>

        {/* 3 Col Highlights Row */}
        <motion.div 
           initial={{ opacity: 0, y: 40 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut", delay: 0.5 }}
           className="w-full grid grid-cols-1 md:grid-cols-3 gap-6 text-left"
        >
           {/* Interactive Taglines */}
           <div className="bg-slate-800/60 border border-slate-700/50 backdrop-blur-xl rounded-3xl p-8 shadow-xl flex flex-col justify-between group hover:border-emerald-500/30 transition-all">
              <div>
                <div className="flex items-center gap-3 mb-4">
                   <div className="p-2.5 rounded-xl bg-emerald-950 text-emerald-400">
                      <Target className="w-6 h-6" />
                   </div>
                   <h3 className="font-display font-bold text-lg text-white">Our Method</h3>
                </div>
                <div className="min-h-[90px]">
                  <h4 className="font-display font-bold text-lg text-emerald-300 leading-snug">
                    "{EXCELLENCE_TAGLINES[taglineIndex].text}"
                  </h4>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    {EXCELLENCE_TAGLINES[taglineIndex].subtext}
                  </p>
                </div>
              </div>
              <div className="flex gap-2.5 mt-6 border-t border-slate-700/50 pt-5">
                {EXCELLENCE_TAGLINES.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setTaglineIndex(idx)}
                    className={`h-1.5 rounded-full cursor-pointer transition-all duration-300 ${taglineIndex === idx ? 'w-8 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]' : 'w-2.5 bg-slate-600 hover:bg-slate-500'}`}
                    aria-label={`Switch to tagline slide ${idx + 1}`}
                  />
                ))}
              </div>
           </div>

           {/* Vision Panel */}
           <div className="bg-slate-800/60 border border-slate-700/50 backdrop-blur-xl rounded-3xl p-8 shadow-xl group hover:border-emerald-500/30 transition-all relative overflow-hidden">
             <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
               <Globe className="w-24 h-24 text-emerald-400" />
             </div>
             <div className="flex items-center gap-3 mb-4 relative z-10">
                <div className="p-2.5 rounded-xl bg-slate-900 text-teal-400 border border-slate-700">
                   <Award className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">The Vision</h3>
             </div>
             <p className="text-sm text-slate-300 font-medium leading-relaxed italic relative z-10">
               "{CORPORATE_VISION}"
             </p>
           </div>

           {/* Mission Panel */}
           <div className="bg-gradient-to-br from-emerald-950/80 to-slate-900/90 border border-emerald-900/40 backdrop-blur-xl rounded-3xl p-8 shadow-xl group hover:border-emerald-500/40 transition-all text-white">
             <div className="flex items-center gap-3 mb-4">
                <div className="p-2.5 rounded-xl bg-emerald-800 text-white shadow-inner">
                   <Target className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-white">Our Mission</h3>
             </div>
             <p className="text-sm text-emerald-50/90 leading-relaxed font-light">
               {CORPORATE_MISSION}
             </p>
             <div className="mt-8 pt-5 border-t border-emerald-800/40 flex justify-between text-[11px] font-mono tracking-widest uppercase text-emerald-400/80 font-bold">
                <span>Rigor</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50"></span>
                <span>Innovation</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50"></span>
                <span>Integrity</span>
             </div>
           </div>

        </motion.div>
      </div>
    </div>
  );
}
