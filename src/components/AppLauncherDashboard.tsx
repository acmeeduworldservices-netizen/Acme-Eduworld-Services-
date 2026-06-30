import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, 
  Sparkles, 
  BookOpen, 
  Clock, 
  Target, 
  CalendarDays, 
  Rocket, 
  Shield, 
  Shapes, 
  LayoutGrid, 
  MonitorPlay,
  GripVertical,
  RotateCcw,
  ShieldCheck
} from 'lucide-react';

interface AppLauncherDashboardProps {
  onNavigate: (tab: string) => void;
}

const LOCAL_STORAGE_KEY = 'apogee_dashboard_order';

const DEFAULT_LAUNCH_ITEMS = [
  { id: 'cbt', title: 'Online CBT Prep', description: 'Take practice exams for WAEC, NECO, and JAMB.', icon: MonitorPlay, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
  { id: 'cockpit', title: 'Smart Academic Cockpit', description: 'Interactive AI tutoring, diagnostics, gamified leaderboards, and document verification desk.', icon: Sparkles, color: 'text-rose-500', bg: 'bg-rose-500/10' },
  { id: 'verification', title: 'Certificate Verifier', description: 'Authenticate student credentials and academic certificates with secure cryptographic seals.', icon: ShieldCheck, color: 'text-teal-650 text-teal-600', bg: 'bg-teal-500/10' },
  { id: 'news', title: 'Exam News Feed', description: 'Latest updates on registrations and results.', icon: CalendarDays, color: 'text-blue-500', bg: 'bg-blue-500/10' },
  { id: 'vault', title: 'Curriculum Vault', description: 'Access study materials and course syllabuses.', icon: BookOpen, color: 'text-brand-500', bg: 'bg-brand-500/10' },
  { id: 'mentorship', title: 'Mentorship Matcher', description: 'Find academic guidance and study abroad support.', icon: Target, color: 'text-amber-500', bg: 'bg-amber-500/10' },
  { id: 'liaison', title: 'Liaison Booking', description: 'Schedule physical tutorial sessions.', icon: Clock, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  { id: 'portal', title: 'Client Portal', description: 'Dashboard for progress, metrics, and payments.', icon: LayoutGrid, color: 'text-indigo-500', bg: 'bg-indigo-500/10' }
];

export default function AppLauncherDashboard({ onNavigate }: AppLauncherDashboardProps) {
  const [navigatingTo, setNavigatingTo] = useState<string | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (saved) {
      try {
        const parsedIds = JSON.parse(saved) as string[];
        const mapped = parsedIds
          .map(id => DEFAULT_LAUNCH_ITEMS.find(item => item.id === id))
          .filter((item): item is typeof DEFAULT_LAUNCH_ITEMS[0] => !!item);
        
        // Include any missing items in case metadata/assets changed
        const missing = DEFAULT_LAUNCH_ITEMS.filter(item => !parsedIds.includes(item.id));
        return [...mapped, ...missing];
      } catch (e) {
        return DEFAULT_LAUNCH_ITEMS;
      }
    }
    return DEFAULT_LAUNCH_ITEMS;
  });

  const handleLaunch = (id: string) => {
    setNavigatingTo(id);
    setTimeout(() => {
      onNavigate(id);
      setNavigatingTo(null); // Reset when navigating back
    }, 350);
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    if (dragOverIndex !== index) {
      setDragOverIndex(index);
    }
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e: React.DragEvent, targetIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === targetIndex) return;

    const updated = [...items];
    const [draggedItem] = updated.splice(draggedIndex, 1);
    updated.splice(targetIndex, 0, draggedItem);
    
    setItems(updated);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated.map(i => i.id)));
    
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const handleResetOrder = () => {
    setItems(DEFAULT_LAUNCH_ITEMS);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20 animate-fade-in">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-100 text-slate-800 text-sm font-bold tracking-wide border border-slate-200">
            <Sparkles className="w-4 h-4 text-brand-500" />
            Brand Identity
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 leading-tight tracking-tight">
            Apogee Edu-World <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-amber-500">
              App Launcher
            </span>
          </h1>
          
          <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
            This workspace acts as your digital gateway. The brand identity of the launcher was crafted specifically to match the ambitious <strong>Apogee Edu-World</strong> mission.
          </p>

          <div className="space-y-4 pt-4">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">Design Language Built:</h3>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-900 flex items-center justify-center shrink-0">
                  <Shield className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Academic Foundation</div>
                  <div className="text-sm text-slate-500">Solid deep navy background serving as the traditional, trustworthy canvas representing institutional pedigree.</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shrink-0">
                  <Shapes className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Vivid Accents & Geometry</div>
                  <div className="text-sm text-slate-500">Orange/Amber flat minimal geometric designs forming a graduation cap/book symbol perfectly centered over the composition.</div>
                </div>
              </div>
            </div>
          </div>
          
        </div>
        
        <div className="relative group perspective-1000">
          <div className="absolute inset-0 bg-gradient-to-tr from-brand-500/20 to-blue-500/20 rounded-3xl blur-3xl transform group-hover:scale-105 transition-all duration-700"></div>
          <div className="relative aspect-square w-full max-w-[400px] mx-auto rounded-3xl shadow-2xl overflow-hidden border-8 border-white bg-slate-900 transform transition-transform duration-500 hover:rotate-1 hover:scale-[1.02]">
            <img 
              src="/src/assets/images/app_launcher_icon_1781799126009.jpg" 
              alt="Apogee Edu-World Logo Launcher" 
              className="w-full h-full object-cover"
            />
            
            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/20 pointer-events-none mix-blend-overlay"></div>
          </div>
          <div className="text-center mt-6">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">Apogee Edu-World Launcher Icon</span>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 pt-16">
        <div className="mb-10 text-center space-y-3">
          <h2 className="text-2xl font-black text-slate-900 tracking-tight">Main Application Hub</h2>
          <p className="text-slate-500 text-sm">Quickly launch into your active learning modules.</p>
          
          <div className="inline-flex flex-wrap items-center justify-center gap-x-4 gap-y-2 px-4 py-2 bg-slate-50 border border-slate-200 rounded-2xl text-xs text-slate-600 font-semibold shadow-xs">
            <span className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              💡 <strong>Custom Layout:</strong> Grab and drag any card by its handle below to reorder.
            </span>
            <button
              onClick={handleResetOrder}
              className="px-2.5 py-1 text-[10px] font-mono font-black text-brand-600 hover:text-brand-800 bg-white border border-slate-200 rounded-lg shadow-xs hover:border-brand-300 transition-all cursor-pointer flex items-center gap-1 uppercase"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset Layout Order
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => {
            const isNavigating = navigatingTo === item.id;
            const isOtherNavigating = navigatingTo && navigatingTo !== item.id;
            const isBeingDragged = draggedIndex === idx;
            const isHoveredTarget = dragOverIndex === idx && draggedIndex !== idx;
            
            return (
              <motion.div
                layout
                transition={{ type: 'spring', stiffness: 350, damping: 32 }}
                key={item.id}
                draggable
                onDragStart={(e) => handleDragStart(e, idx)}
                onDragOver={(e) => handleDragOver(e, idx)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, idx)}
                onDragEnd={handleDragEnd}
                onClick={(e) => {
                  const target = e.target as HTMLElement;
                  if (target.closest('.drag-handle')) {
                    return;
                  }
                  if (!navigatingTo) {
                    handleLaunch(item.id);
                  }
                }}
                className={`group relative p-6 bg-white rounded-3xl border text-left flex flex-col h-full cursor-pointer select-none transition-[box-shadow,color,background-color,border-color] duration-300
                  ${isNavigating ? 'scale-95 opacity-0' : ''}
                  ${isOtherNavigating ? 'opacity-50 blur-sm duration-550' : ''}
                  ${isBeingDragged ? 'border-dashed border-brand-400 bg-slate-50/60 opacity-35 scale-95' : 'border-slate-200 shadow-sm hover:shadow-xl hover:border-brand-300'}
                  ${isHoveredTarget ? 'border-brand-500 ring-4 ring-brand-500/5 bg-brand-50/10 scale-[1.015]' : ''}
                `}
              >
                {/* Header Row: Icon + Drag Trigger Badge */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-12 h-12 rounded-2xl ${item.bg} ${item.color} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  
                  {/* Premium styled drag-handle grip */}
                  <div 
                    title="Drag to reposition widget"
                    className="drag-handle px-2.5 py-1.5 rounded-xl border border-slate-100 bg-slate-50 text-slate-400 hover:text-slate-800 hover:bg-slate-100 hover:border-slate-200 transition-all cursor-grab active:cursor-grabbing flex items-center gap-1.5 shadow-xs touch-none"
                  >
                    <GripVertical className="w-3.5 h-3.5" />
                    <span className="text-[9px] font-mono tracking-widest font-black uppercase">MOVE</span>
                  </div>
                </div>
 
                <h3 className="text-lg font-black text-slate-900 mb-2 group-hover:text-brand-605 transition-colors leading-snug">
                  {item.title}
                </h3>
                
                <p className="text-slate-500 text-xs leading-relaxed mb-6 flex-1 font-semibold">
                  {item.description}
                </p>
                
                <div className="flex items-center gap-2 text-xs font-black text-brand-600 uppercase tracking-widest pt-2 border-t border-slate-50">
                  Launch Module <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1.5 transition-transform duration-350" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
