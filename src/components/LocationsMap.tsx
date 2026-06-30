import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Info, Navigation, Building2, Phone, Compass } from 'lucide-react';

const locations = [
  { 
    id: 'hq', 
    name: 'Ebute Metta (Headquarters)', 
    addr: '195, Borno Way, Ebute Metta, Lagos Mainland', 
    lat: 6.4862, 
    lng: 3.3820, 
    isHQ: true,
    phone: '+234 803 123 4567',
    hours: 'Mon - Fri (8:00 AM - 5:00 PM)',
    details: 'Primary learning hub, admissions diagnostic testing, and global curriculum design center.'
  },
  { 
    id: 'vi', 
    name: 'Lagos Island Branch', 
    addr: 'Lagos Island, Lagos State', 
    lat: 6.4541, 
    lng: 3.4005, 
    isHQ: false,
    phone: '+234 803 123 4568',
    hours: 'Mon - Sat (9:00 AM - 4:00 PM)',
    details: 'Postgraduate scholarship mentoring, interview preparation desk, and corporate finance training wing.'
  },
  { 
    id: 'ikotun', 
    name: 'Ikotun Branch', 
    addr: 'Ikotun, Lagos State', 
    lat: 6.5511, 
    lng: 3.2693, 
    isHQ: false,
    phone: '+234 803 123 4569',
    hours: 'Mon - Fri (8:00 AM - 5:00 PM)',
    details: 'CBT examination center, adaptive STEM diagnostic terminals, and secondary school outreach desks.'
  },
  { 
    id: 'oke-eletu', 
    name: 'Ikorodu (Oke Eletu) Branch', 
    addr: 'Oke Eletu, Ikorodu, Lagos State', 
    lat: 6.5862, 
    lng: 3.5702, 
    isHQ: false,
    phone: '+234 803 123 4570',
    hours: 'Mon - Sat (9:00 AM - 4:00 PM)',
    details: 'Digital curriculum repository access, computer training lab, and cohort study lounges.'
  },
  { 
    id: 'idafa', 
    name: 'Ikorodu (Idafa Maya) Branch', 
    addr: 'Idafa Maya, Ikorodu, Lagos State', 
    lat: 6.6631, 
    lng: 3.5218, 
    isHQ: false,
    phone: '+234 803 123 4571',
    hours: 'Mon - Fri (8:30 AM - 4:30 PM)',
    details: 'STEM development laboratory, local academic counseling workspace, and tech hub.'
  },
];

export default function LocationsMap() {
  const [activeId, setActiveId] = useState<string>('hq');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  // Map coordinates from [lat, lng] to SVG percentages
  const getSvgCoords = (lat: number, lng: number) => {
    const minLng = 3.20;
    const maxLng = 3.65;
    const minLat = 6.40;
    const maxLat = 6.72;
    
    // Calculate percentage X (3.20 to 3.65)
    const x = ((lng - minLng) / (maxLng - minLng)) * 100;
    // Calculate percentage Y (6.40 to 6.72, invert since lat increases upward)
    const y = (1 - (lat - minLat) / (maxLat - minLat)) * 100;
    return { x, y };
  };

  const activeLoc = locations.find(loc => loc.id === activeId) || locations[0];

  return (
    <div className="w-full flex flex-col lg:flex-row gap-6 bg-slate-900/60 border border-slate-800/80 p-5 rounded-2xl">
      {/* Visual Vector Map Canvas */}
      <div className="flex-1 min-h-[340px] relative rounded-xl border border-slate-800/80 bg-slate-950 overflow-hidden group select-none">
        
        {/* Futuristic Grid & Lat/Lng Markers */}
        <div className="absolute inset-0 bg-grid-pattern opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80 pointer-events-none" />
        
        {/* Animated Radar / Sonar rings */}
        <div className="absolute bottom-8 left-8 w-44 h-44 rounded-full border border-emerald-500/10 animate-[ping_4s_linear_infinite] pointer-events-none" />
        <div className="absolute top-12 right-12 w-56 h-56 rounded-full border border-indigo-500/5 animate-[ping_6s_linear_infinite] pointer-events-none" />

        {/* Dynamic Stylized Water Bodies (Lagos Lagoon & Atlantic Shoreline) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30" preserveAspectRatio="none" viewBox="0 0 100 100">
          {/* Lagos Lagoon (Stylized fluid map shape) */}
          <path 
            d="M 45,75 Q 52,65 65,70 Q 75,73 85,68 Q 98,63 100,75 L 100,90 L 45,90 Z" 
            fill="rgba(16, 185, 129, 0.08)" 
            stroke="rgba(16, 185, 129, 0.2)" 
            strokeWidth="0.5" 
          />
          {/* Atlantic Shoreline */}
          <path 
            d="M 0,85 Q 25,83 45,84 Q 70,82 100,85 L 100,100 L 0,100 Z" 
            fill="rgba(59, 130, 246, 0.08)" 
            stroke="rgba(59, 130, 246, 0.2)" 
            strokeWidth="0.5" 
          />
        </svg>

        {/* Decorative Compass Rose */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 opacity-40 font-mono text-[9px] text-slate-500">
          <Compass className="w-4 h-4 text-emerald-500 animate-[spin_20s_linear_infinite]" />
          <span>LAGOS REGIONAL GRID</span>
        </div>

        {/* Location Pins mapping */}
        {locations.map((loc) => {
          const { x, y } = getSvgCoords(loc.lat, loc.lng);
          const isActive = loc.id === activeId;
          const isHovered = loc.id === hoveredId;

          return (
            <div
              key={loc.id}
              style={{ left: `${x}%`, top: `${y}%` }}
              className="absolute transform -translate-x-1/2 -translate-y-1/2 z-20 cursor-pointer"
              onClick={() => setActiveId(loc.id)}
              onMouseEnter={() => setHoveredId(loc.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Dynamic Ripple Background */}
              {isActive && (
                <span className="absolute -inset-4 rounded-full bg-emerald-500/20 animate-ping duration-1000 pointer-events-none" />
              )}
              
              {/* Stylized Glow Dot */}
              <motion.div
                animate={{
                  scale: isActive ? 1.25 : isHovered ? 1.15 : 1.0,
                }}
                className={`flex items-center justify-center p-1.5 rounded-full border transition-all shadow-xl ${
                  isActive 
                    ? 'bg-emerald-500 text-slate-950 border-emerald-400' 
                    : loc.isHQ 
                      ? 'bg-slate-900 text-emerald-400 border-emerald-500/50' 
                      : 'bg-slate-900 text-indigo-400 border-indigo-500/40'
                }`}
              >
                <MapPin className={`w-4 h-4 ${isActive ? 'fill-current' : ''}`} />
              </motion.div>

              {/* Hover Badge */}
              <AnimatePresence>
                {(isHovered || isActive) && (
                  <motion.div 
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 pointer-events-none z-30"
                  >
                    <div className="bg-slate-950/95 border border-slate-800 text-white px-3 py-1.5 rounded-lg shadow-2xl whitespace-nowrap text-left">
                      <div className="flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${loc.isHQ ? 'bg-emerald-400' : 'bg-indigo-400'}`} />
                        <span className="text-[11px] font-display font-black tracking-tight">{loc.name}</span>
                      </div>
                      <span className="text-[9px] font-mono text-slate-400 block mt-0.5">{loc.lat.toFixed(4)}°N, {loc.lng.toFixed(4)}°E</span>
                    </div>
                    {/* SVG arrow down pointing to dot */}
                    <div className="w-2 h-2 bg-slate-950 border-r border-b border-slate-800 rotate-45 mx-auto -mt-1" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}

        {/* Active branch prompt overlay */}
        <div className="absolute bottom-3 left-3 right-3 bg-slate-950/80 border border-slate-850 backdrop-blur-md p-3 rounded-lg flex items-center justify-between z-10">
          <div className="flex items-center gap-2">
            <Info className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-[10px] font-mono uppercase tracking-wider text-slate-300">
              Interactive Academic Grid
            </span>
          </div>
          <span className="text-[9px] font-mono text-slate-500">
            Click any node to focus branch details
          </span>
        </div>
      </div>

      {/* Selected Branch Detail Sidebar Panel */}
      <div className="w-full lg:w-[280px] bg-slate-950/50 border border-slate-800/80 rounded-xl p-5 flex flex-col justify-between">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-800/60">
            <div className="flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] font-mono font-bold tracking-widest text-slate-400 uppercase">
                {activeLoc.isHQ ? 'Corporate HQ' : 'Regional Hub'}
              </span>
            </div>
            {activeLoc.isHQ && (
              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 text-[8px] font-mono tracking-widest font-black uppercase px-2 py-0.5 rounded animate-pulse">
                Flagship
              </span>
            )}
          </div>

          <div className="space-y-1">
            <h4 className="font-display font-black text-slate-100 text-sm tracking-tight leading-snug">
              {activeLoc.name}
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
              {activeLoc.addr}
            </p>
          </div>

          <div className="p-3 bg-slate-900/60 border border-slate-800 rounded-lg text-[10.5px] leading-relaxed text-slate-300 italic">
            "{activeLoc.details}"
          </div>

          <div className="space-y-2 pt-2 text-[10px] font-mono">
            <div className="flex items-center gap-2 text-slate-400">
              <Phone className="w-3.5 h-3.5 text-slate-500" />
              <span>{activeLoc.phone}</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Navigation className="w-3.5 h-3.5 text-slate-500" />
              <span>{activeLoc.hours}</span>
            </div>
          </div>
        </div>

        {/* Preset selections for ease of navigation */}
        <div className="mt-5 pt-4 border-t border-slate-800/60 space-y-1.5">
          <span className="text-[9px] font-mono font-bold uppercase text-slate-500 block">Quick Navigation:</span>
          <div className="grid grid-cols-2 gap-1">
            {locations.map((loc) => (
              <button
                key={loc.id}
                onClick={() => setActiveId(loc.id)}
                className={`text-[9px] font-mono tracking-wider uppercase font-black py-1.5 px-2 rounded text-left truncate transition-colors cursor-pointer ${
                  loc.id === activeId 
                    ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' 
                    : 'bg-slate-900/40 text-slate-400 hover:text-white border border-transparent'
                }`}
              >
                {loc.id === 'hq' ? 'HQ Main' : loc.name.split(' ')[0]}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
