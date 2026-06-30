import React, { useState, useEffect } from 'react';
import { 
  Sparkles, 
  Palette, 
  Layout, 
  Eye, 
  EyeOff, 
  RotateCcw, 
  Check, 
  Heading, 
  Info, 
  Sliders, 
  Mail, 
  Phone, 
  Clock, 
  Save 
} from 'lucide-react';
import { motion } from 'motion/react';

interface AppCustomizerProps {
  // Brand name customization
  brandName: string;
  setBrandName: (val: string) => void;
  brandSuffix: string;
  setBrandSuffix: (val: string) => void;
  
  // Tagline / Headline customization
  customTagline: string;
  setCustomTagline: (val: string) => void;
  
  // Accent Color Theme
  accentColor: string;
  setAccentColor: (val: string) => void;
  
  // Custom contacts
  customEmail: string;
  setCustomEmail: (val: string) => void;
  customPhone: string;
  setCustomPhone: (val: string) => void;
  customHours: string;
  setCustomHours: (val: string) => void;

  // Pattern preset
  bgPattern: string;
  setBgPattern: (val: string) => void;

  // Feature Switches
  showPromoBanner: boolean;
  setShowPromoBanner: (val: boolean) => void;
  showTestimonialsDetails: boolean;
  setShowTestimonialsDetails: (val: boolean) => void;
  showFaqSegment: boolean;
  setShowFaqSegment: (val: boolean) => void;
  showRoadmapSnippet: boolean;
  setShowRoadmapSnippet: (val: boolean) => void;

  onNavigateToTab: (tabId: string) => void;
  triggerToast: (msg: string) => void;
}

export default function AppCustomizer({
  brandName, setBrandName,
  brandSuffix, setBrandSuffix,
  customTagline, setCustomTagline,
  accentColor, setAccentColor,
  customEmail, setCustomEmail,
  customPhone, setCustomPhone,
  customHours, setCustomHours,
  bgPattern, setBgPattern,
  showPromoBanner, setShowPromoBanner,
  showTestimonialsDetails, setShowTestimonialsDetails,
  showFaqSegment, setShowFaqSegment,
  showRoadmapSnippet, setShowRoadmapSnippet,
  onNavigateToTab,
  triggerToast
}: AppCustomizerProps) {

  // Local state for smooth edits, committing on request or dynamically
  const [localBrandName, setLocalBrandName] = useState(brandName);
  const [localBrandSuffix, setLocalBrandSuffix] = useState(brandSuffix);
  const [localTagline, setLocalTagline] = useState(customTagline);
  const [localEmail, setLocalEmail] = useState(customEmail);
  const [localPhone, setLocalPhone] = useState(customPhone);
  const [localHours, setLocalHours] = useState(customHours);

  // Synchronize local state with main props in case of outer updates
  useEffect(() => {
    setLocalBrandName(brandName);
    setLocalBrandSuffix(brandSuffix);
    setLocalTagline(customTagline);
    setLocalEmail(customEmail);
    setLocalPhone(customPhone);
    setLocalHours(customHours);
  }, [brandName, brandSuffix, customTagline, customEmail, customPhone, customHours]);

  const colorPalettes = [
    { id: 'emerald', label: 'Vibrant Emerald', theme: 'Mint Green', primary: '#0d9488', bgClass: 'bg-emerald-500' },
    { id: 'sapphire', label: 'Ocean Sapphire', theme: 'Indigo Blue', primary: '#2563eb', bgClass: 'bg-blue-600' },
    { id: 'amethyst', label: 'Amethyst Violet', theme: 'Royal Purple', primary: '#9333ea', bgClass: 'bg-purple-600' },
    { id: 'amber', label: 'Imperial Amber', theme: 'Warm Ochre Gold', primary: '#d97706', bgClass: 'bg-amber-600' },
    { id: 'crimson', label: 'Crimson Scarlet', theme: 'Bold Deep Red', primary: '#dc2626', bgClass: 'bg-red-650' },
    { id: 'sunset', label: 'Sunset Horizon', theme: 'Coral & Pink Glow', primary: '#db2777', bgClass: 'bg-gradient-to-r from-pink-500 via-rose-500 to-amber-500' },
    { id: 'aurora', label: 'Aurora Borealis', theme: 'Indigo & Teal Neon', primary: '#6366f1', bgClass: 'bg-gradient-to-r from-teal-400 via-indigo-500 to-purple-600' }
  ];

  const backgroundPatterns = [
    { id: 'grid', label: 'Technical Chess Grid', desc: 'Symmetrical blueprints pattern suitable for technical diagrams' },
    { id: 'dots', label: 'Ambient Dotted Matrix', desc: 'Minimal matrix pattern for high-fidelity interactive hubs' },
    { id: 'mesh', label: 'Deep Corporate Mesh', desc: 'Abstract corporate contour pattern with subtle gradients' },
    { id: 'clean', label: 'Classic Premium Solid', desc: 'No background patterns, prioritizing deep obsidian slate space' }
  ];

  const handleApplyChanges = () => {
    setBrandName(localBrandName);
    setBrandSuffix(localBrandSuffix);
    setCustomTagline(localTagline);
    setCustomEmail(localEmail);
    setCustomPhone(localPhone);
    setCustomHours(localHours);
    
    // Trigger success notification
    triggerToast('🎨 Portal Identity & Branding Settings updated successfully!');
  };

  const handleResetToDefaults = () => {
    if (confirm('Are you sure you want to revert all custom branding and design profiles to standard ACME EduWorld factory defaults?')) {
      // Set to defaults
      setLocalBrandName('ACME');
      setLocalBrandSuffix('EduWorld');
      setLocalTagline("Cultivating Intellectual & Technical Competence for Africa's Global Success");
      setLocalEmail('acmeeduworldservices@gmail.com');
      setLocalPhone('+2348022358009 / +2348134686081');
      setLocalHours('WAT 08:00 - 17:00');
      
      setBrandName('ACME');
      setBrandSuffix('EduWorld');
      setCustomTagline("Cultivating Intellectual & Technical Competence for Africa's Global Success");
      setCustomEmail('acmeeduworldservices@gmail.com');
      setCustomPhone('+2348022358009 / +2348134686081');
      setCustomHours('WAT 08:00 - 17:00');
      setAccentColor('emerald');
      setBgPattern('grid');
      
      setShowPromoBanner(true);
      setShowTestimonialsDetails(true);
      setShowFaqSegment(true);
      setShowRoadmapSnippet(true);

      triggerToast('🔄 Reverted all theme settings and portal branding parameters!');
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16 font-sans space-y-12"
      id="portal-customizer-root"
    >
      {/* Dynamic Upper Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h2 className="font-display font-black text-3xl sm:text-4xl text-slate-950 dark:text-white tracking-tight flex items-center justify-center gap-3">
          <Palette className="w-8 h-8 text-emerald-500 animate-pulse" />
          <span>Interactive Portal Customization Suite</span>
        </h2>
        <div className="w-24 h-1.5 bg-emerald-600 mx-auto mt-4 rounded-full" />
        <p className="text-slate-600 dark:text-slate-300 mt-4 leading-relaxed text-sm">
          Welcome to the administrator design cockpit. Use this control station to personalize company names, change base color palettes, customize contact channels, and control homepage layout structures dynamically in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Interactive Controls (Span 8) */}
        <div className="col-span-1 lg:col-span-8 space-y-8">
          
          {/* Section 1: Enterprise Brand Identity */}
          <div className="bg-white dark:bg-slate-800 border border-slate-205 dark:border-slate-705 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-700/50 pb-4">
              <Heading className="w-5 h-5 text-emerald-500" />
              <h3 className="text-md font-bold text-slate-900 dark:text-white uppercase tracking-wider">Enterprise Brand Identity</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Brand Primary Prefix</label>
                <input 
                  type="text"
                  value={localBrandName}
                  onChange={(e) => setLocalBrandName(e.target.value)}
                  placeholder="e.g., ACME, Apogee, Alpha"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-mono"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Brand Suffix Module</label>
                <input 
                  type="text"
                  value={localBrandSuffix}
                  onChange={(e) => setLocalBrandSuffix(e.target.value)}
                  placeholder="e.g., EduWorld, Academy, Labs"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all font-mono"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Homepage Headline Tagline</label>
              <textarea 
                rows={2}
                value={localTagline}
                onChange={(e) => setLocalTagline(e.target.value)}
                placeholder="Cultivating high-fidelity academic readiness..."
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all leading-relaxed"
              />
            </div>
          </div>

          {/* Section 2: Accent Highlight Theme (Dynamic Color Changer) */}
          <div className="bg-white dark:bg-slate-800 border border-slate-205 dark:border-slate-705 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-700/50 pb-4">
              <Palette className="w-5 h-5 text-emerald-500" />
              <div>
                <h3 className="text-md font-bold text-slate-900 dark:text-white uppercase tracking-wider">Dynamic Accent Palette</h3>
                <p className="text-[10px] text-slate-400 font-mono mt-0.5">Modifies primary highlights and buttons across all pages dynamically</p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3.5">
              {colorPalettes.map((pal) => {
                const isSelected = accentColor === pal.id;
                return (
                  <button
                    key={pal.id}
                    onClick={() => {
                      setAccentColor(pal.id);
                      triggerToast(`🎨 Highlight Theme transitioned to ${pal.label}!`);
                    }}
                    className={`flex flex-col items-center justify-between p-4 rounded-xl border transition-all duration-200 text-center gap-3 cursor-pointer ${
                      isSelected 
                        ? 'border-emerald-500 dark:border-emerald-400 bg-emerald-500/5 dark:bg-emerald-500/10 shadow-md scale-102 font-bold' 
                        : 'border-slate-100 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-slate-50/50 dark:bg-slate-950/20'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full ${pal.bgClass} flex items-center justify-center text-white font-black shadow-lg shadow-black/20`}>
                      {isSelected && <Check className="w-4 h-4" />}
                    </div>
                    <div>
                      <p className="text-slate-900 dark:text-white font-mono text-[11px] leading-tight">{pal.label}</p>
                      <p className="text-slate-400 text-[9px] mt-0.5">{pal.theme}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Section 3: Contact Channels & Micro-Bar Matrix */}
          <div className="bg-white dark:bg-slate-800 border border-slate-205 dark:border-slate-705 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-700/50 pb-4">
              <Sliders className="w-5 h-5 text-emerald-500" />
              <h3 className="text-md font-bold text-slate-900 dark:text-white uppercase tracking-wider">Contact Channels Matrix</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Mail className="w-3 h-3 text-emerald-500" />
                  <span>Corporate Email Address</span>
                </label>
                <input 
                  type="email"
                  value={localEmail}
                  onChange={(e) => setLocalEmail(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Phone className="w-3 h-3 text-emerald-500" />
                  <span>Support Telephone Lines</span>
                </label>
                <input 
                  type="text"
                  value={localPhone}
                  onChange={(e) => setLocalPhone(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
                  <Clock className="w-3 h-3 text-emerald-500" />
                  <span>Operating Office Hours</span>
                </label>
                <input 
                  type="text"
                  value={localHours}
                  onChange={(e) => setLocalHours(e.target.value)}
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl px-4 py-3 text-slate-900 dark:text-white text-xs font-mono font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Section 4: Homepage Layout Display Switches */}
          <div className="bg-white dark:bg-slate-800 border border-slate-205 dark:border-slate-705 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-700/50 pb-4">
              <Layout className="w-5 h-5 text-emerald-500" />
              <h3 className="text-md font-bold text-slate-900 dark:text-white uppercase tracking-wider">Modular Homepage Section Switches</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Promo Banner Switch */}
              <button
                onClick={() => {
                  setShowPromoBanner(!showPromoBanner);
                  triggerToast(`${showPromoBanner ? 'Removed' : 'Activated'} Promo Banner!`);
                }}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all text-left cursor-pointer ${
                  showPromoBanner 
                    ? 'border-emerald-500 dark:border-emerald-400 bg-emerald-500/5 dark:bg-emerald-500/10' 
                    : 'border-slate-100 dark:border-slate-800 bg-slate-50/50'
                }`}
              >
                <div className="space-y-0.5">
                  <p className="text-slate-900 dark:text-white text-xs font-bold font-sans">Strategic Pre-registration Grid</p>
                  <p className="text-[10px] text-slate-400">Toggles the course pre-registration blocks list</p>
                </div>
                <div>
                  {showPromoBanner ? (
                    <Eye className="w-4.5 h-4.5 text-emerald-500" />
                  ) : (
                    <EyeOff className="w-4.5 h-4.5 text-slate-400" />
                  )}
                </div>
              </button>

              {/* Testimonials Switch */}
              <button
                onClick={() => {
                  setShowTestimonialsDetails(!showTestimonialsDetails);
                  triggerToast(`${showTestimonialsDetails ? 'Removed' : 'Activated'} Testimonials!`);
                }}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all text-left cursor-pointer ${
                  showTestimonialsDetails 
                    ? 'border-emerald-500 dark:border-emerald-400 bg-emerald-500/5 dark:bg-emerald-500/10' 
                    : 'border-slate-100 dark:border-slate-800 bg-slate-50/50'
                }`}
              >
                <div className="space-y-0.5">
                  <p className="text-slate-900 dark:text-white text-xs font-bold font-sans">Graduate Testimonials Showcase</p>
                  <p className="text-[10px] text-slate-400">Toggles the Alumni and regulatory review cards</p>
                </div>
                <div>
                  {showTestimonialsDetails ? (
                    <Eye className="w-4.5 h-4.5 text-emerald-500" />
                  ) : (
                    <EyeOff className="w-4.5 h-4.5 text-slate-400" />
                  )}
                </div>
              </button>

              {/* FAQ Switch */}
              <button
                onClick={() => {
                  setShowFaqSegment(!showFaqSegment);
                  triggerToast(`${showFaqSegment ? 'Removed' : 'Activated'} Frequently Asked Questions!`);
                }}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all text-left cursor-pointer ${
                  showFaqSegment 
                    ? 'border-emerald-500 dark:border-emerald-400 bg-emerald-500/5 dark:bg-emerald-500/10' 
                    : 'border-slate-100 dark:border-slate-800 bg-slate-50/50'
                }`}
              >
                <div className="space-y-0.5">
                  <p className="text-slate-900 dark:text-white text-xs font-bold font-sans">Accordion FAQ Accordion</p>
                  <p className="text-[10px] text-slate-400">Toggles standard help & support queries list</p>
                </div>
                <div>
                  {showFaqSegment ? (
                    <Eye className="w-4.5 h-4.5 text-emerald-500" />
                  ) : (
                    <EyeOff className="w-4.5 h-4.5 text-slate-400" />
                  )}
                </div>
              </button>

              {/* Roadmap Block Switch */}
              <button
                onClick={() => {
                  setShowRoadmapSnippet(!showRoadmapSnippet);
                  triggerToast(`${showRoadmapSnippet ? 'Removed' : 'Activated'} Roadmap Banner!`);
                }}
                className={`flex items-center justify-between p-4 rounded-xl border transition-all text-left cursor-pointer ${
                  showRoadmapSnippet 
                    ? 'border-emerald-500 dark:border-emerald-400 bg-emerald-500/5 dark:bg-emerald-500/10' 
                    : 'border-slate-100 dark:border-slate-800 bg-slate-50/50'
                }`}
              >
                <div className="space-y-0.5">
                  <p className="text-slate-900 dark:text-white text-xs font-bold font-sans">Pan-African Future Goals Banner</p>
                  <p className="text-[10px] text-slate-400">Toggles the bold 10-Year growth roadmap section</p>
                </div>
                <div>
                  {showRoadmapSnippet ? (
                    <Eye className="w-4.5 h-4.5 text-emerald-500" />
                  ) : (
                    <EyeOff className="w-4.5 h-4.5 text-slate-400" />
                  )}
                </div>
              </button>
            </div>
          </div>

          {/* Section 5: Custom Background Patterns */}
          <div className="bg-white dark:bg-slate-800 border border-slate-205 dark:border-slate-705 rounded-3xl p-6 sm:p-8 shadow-md space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 dark:border-slate-700/50 pb-4">
              <Sparkles className="w-5 h-5 text-emerald-500" />
              <h3 className="text-md font-bold text-slate-900 dark:text-white uppercase tracking-wider">Dynamic Space Background</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {backgroundPatterns.map((pat) => {
                const isSelected = bgPattern === pat.id;
                return (
                  <button
                    key={pat.id}
                    onClick={() => {
                      setBgPattern(pat.id);
                      triggerToast(`🎨 App Canvas background updated to: ${pat.label}!`);
                    }}
                    className={`p-4 rounded-xl border text-left flex flex-col justify-between cursor-pointer transition-all duration-200 ${
                      isSelected 
                        ? 'border-emerald-500 dark:border-emerald-400 bg-emerald-500/5 dark:bg-emerald-500/10 font-bold scale-101' 
                        : 'border-slate-100 dark:border-slate-850 hover:border-slate-300 bg-slate-550/20'
                    }`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <span className="text-xs font-extrabold text-slate-950 dark:text-white uppercase tracking-wider">{pat.label}</span>
                      {isSelected && <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />}
                    </div>
                    <p className="text-[10.5px] text-slate-400 mt-1 leading-relaxed font-normal">{pat.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

        {/* Right Column: Mini Live Mockup (Span 4) */}
        <div className="col-span-1 lg:col-span-4 space-y-6 lg:sticky lg:top-28">
          
          {/* Action Box */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4 text-white">
            <h4 className="font-display font-bold text-md text-slate-100 flex items-center gap-2">
              <Sliders className="w-4.5 h-4.5 text-emerald-400" />
              <span>Apply Custom Config</span>
            </h4>
            <p className="text-[11.5px] text-slate-400 leading-relaxed">
              Verify your premium settings. Click "Apply Enterprise Customization" to persist configurations in your browser cache permanently.
            </p>

            <div className="flex flex-col gap-3.5 pt-2">
              <button
                onClick={handleApplyChanges}
                className="w-full py-3 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 rounded-xl text-slate-950 font-display font-extrabold text-xs tracking-widest uppercase shadow-lg shadow-emerald-950/40 cursor-pointer flex items-center justify-center gap-2 transition-all duration-200"
              >
                <Save className="w-4 h-4 text-slate-950" />
                <span>Apply Enterprise Customization</span>
              </button>

              <button
                onClick={handleResetToDefaults}
                className="w-full py-3 bg-slate-850 hover:bg-slate-800 text-slate-350 hover:text-white rounded-xl font-display font-medium text-xs tracking-widest uppercase cursor-pointer flex items-center justify-center gap-2 border border-slate-800 transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset to Factory Defaults</span>
              </button>
            </div>
          </div>

          {/* Mini Live Preview Container */}
          <div className="bg-slate-950 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl relative">
            <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-650" id="live-pattern-bar" />
            <div className="p-4 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              </div>
              <span className="text-[10px] font-mono text-slate-550 border border-slate-800 px-2.5 py-0.5 rounded bg-slate-950">LIVE PORTAL MOCKUP</span>
            </div>
            
            <div className="p-5 space-y-4">
              {/* Header simulator */}
              <div className="flex items-center justify-between border-b border-slate-800/60 pb-3">
                <div className="text-[11px] font-bold tracking-tight text-white flex items-center gap-1">
                  <span className="text-emerald-400">★</span>
                  <span>{localBrandName || 'ACME'}</span>
                  <span className="text-emerald-500 text-[9px] font-black uppercase font-mono">{localBrandSuffix || 'EduWorld'}</span>
                </div>
                <div className="text-[8px] font-mono bg-emerald-500/10 text-emerald-400 px-2 py-0.5 border border-emerald-500/20 rounded">
                  ONLINE
                </div>
              </div>

              {/* Hero simulator */}
              <div className="space-y-2 py-2 text-center bg-slate-900/40 rounded-xl p-3 border border-slate-900">
                <span className="text-[8px] tracking-widest text-emerald-400 font-mono font-black uppercase">PORTAL HERO HEADLINE</span>
                <p className="text-[10px] font-black text-slate-100 uppercase tracking-tight">{localBrandName || 'ACME'} {localBrandSuffix || 'EduWorld'}</p>
                <p className="text-[9px] text-slate-400 font-sans italic line-clamp-2 mt-1 leading-normal">
                  "{localTagline || "Cultivating Intellectual & Technical Competence for Africa's Global Success"}"
                </p>
              </div>

              {/* Contact simulator */}
              <div className="space-y-1.5 text-[9.5px] text-slate-400 bg-slate-950 p-3 rounded-xl border border-slate-850">
                <p className="flex items-center gap-1.5 font-mono">
                  <span className="text-emerald-400">✉</span>
                  <span className="truncate">{localEmail || 'acmeeduworldservices@gmail.com'}</span>
                </p>
                <p className="flex items-center gap-1.5 font-mono">
                  <span className="text-emerald-400">☎</span>
                  <span className="truncate">{localPhone || '+2348022358009 / +2348134686081'}</span>
                </p>
                <p className="flex items-center gap-1.5 font-mono">
                  <span className="text-emerald-400">◑</span>
                  <span className="truncate">{localHours || 'WAT 08:00 - 17:00'}</span>
                </p>
              </div>
            </div>
          </div>

          {/* Quick Nav Shortcut */}
          <button
            onClick={() => onNavigateToTab('home')}
            className="w-full py-2 px-3 text-[10.5px] font-bold tracking-widest uppercase text-slate-400 hover:text-white text-center rounded-xl bg-slate-900/40 hover:bg-slate-900/80 hover:border-slate-700 border border-slate-800 cursor-pointer transition-all duration-200"
          >
            ← Back to Homepage View
          </button>

        </div>

      </div>
    </motion.div>
  );
}
