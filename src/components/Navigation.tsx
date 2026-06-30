/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import * as Lucide from 'lucide-react';
import { 
  Building2, 
  Menu, 
  X, 
  Mail, 
  Phone, 
  Clock, 
  HelpCircle,
  GraduationCap,
  Globe,
  ChevronDown,
  Sun,
  Moon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  isHighContrast: boolean;
  setIsHighContrast: (isHighContrast: boolean) => void;
  brandName?: string;
  brandSuffix?: string;
  customEmail?: string;
  customPhone?: string;
  customHours?: string;
}

export default function Navigation({ 
  activeTab, 
  setActiveTab, 
  theme, 
  setTheme,
  isHighContrast,
  setIsHighContrast,
  brandName = 'ACME',
  brandSuffix = 'EduWorld',
  customEmail = 'acmeeduworldservices@gmail.com',
  customPhone = '+2348022358009 / +2348134686081',
  customHours = 'WAT 08:00 - 17:00'
}: NavigationProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState<'en' | 'fr' | 'ha'>('en');
  const [expandedMobileGroup, setExpandedMobileGroup] = useState<string | null>(null);

  const languages = [
    { code: 'en', label: 'English', short: 'EN' },
    { code: 'fr', label: 'Français', short: 'FR' },
    { code: 'ha', label: 'Hausa', short: 'HA' }
  ] as const;

  const currentLangObj = languages.find(l => l.code === currentLanguage) || languages[0];

  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const navGroups = [
    {
      label: "Corporate",
      items: [
        { id: 'home', label: 'Overview & Vision', desc: 'Our corporate blueprint and vision', iconName: 'Home' },
        { id: 'launcher', label: 'Brand Hub', desc: 'Identity & operational sub-brands', iconName: 'Briefcase' },
        { id: 'orgchart', label: 'Corporate Structure', desc: 'Accredited human resource map', iconName: 'Grid' },
        { id: 'roadmap', label: '10-Year Masterplan', desc: 'Long-term developmental milestones', iconName: 'TrendingUp' },
      ]
    },
    {
      label: "Education Pillars",
      items: [
        { id: 'divisions', label: '8 Business Divisions', desc: 'Our primary operational subsidiaries', iconName: 'Network' },
        { id: 'programs', label: 'Flagship Programs', desc: 'Specialized corporate learning models', iconName: 'GraduationCap' },
        { id: 'vault', label: 'Curriculum Vault', desc: 'Curated syllabi and teaching guides', iconName: 'Database' },
      ]
    },
    {
      label: "EdTech & AI Tools",
      items: [
        { id: 'cbt', label: 'Online CBT Prep', desc: 'Real-time mock exam engine', iconName: 'Cpu' },
        { id: 'tutoring', label: 'Adaptive AI Tutoring', desc: 'Continuous personalized diagnostic tutor', iconName: 'Zap' },
        { id: 'cockpit', label: 'Academic Cockpit', desc: 'Comprehensive student performance metrics', iconName: 'BarChart2' },
        { id: 'search', label: 'Universal Search', desc: 'Search publications, schools & services', iconName: 'Search' },
      ]
    },
    {
      label: "Services & Liaison",
      items: [
        { id: 'liaison', label: 'Liaison Booking Desk', desc: 'Reserve administrative consultation slots', iconName: 'Calendar' },
        { id: 'mentorship', label: 'Mentorship Matcher', desc: 'Academic mentor pairing algorithm', iconName: 'UserPlus' },
        { id: 'verification', label: 'Certificate Validator', desc: 'Audit educational certificate credentials', iconName: 'CheckSquare' },
        { id: 'portal', label: 'Client Portal', desc: 'Secure, dedicated services workspace', iconName: 'Users' },
        { id: 'workspace', label: 'Workspace Dashboard', desc: 'Task delegation and operations logs', iconName: 'Layout' },
        { id: 'inquiries', label: 'Inquiries & Proposals', desc: 'Request customized pricing options', iconName: 'FileText' },
      ]
    },
    {
      label: "Media & Success",
      items: [
        { id: 'alumni', label: 'Alumni Directory', desc: 'Trace our global academic achievements', iconName: 'Award' },
        { id: 'news', label: 'Exam News Feed', desc: 'Instant regional regulatory updates', iconName: 'Bell' },
        { id: 'media', label: 'Media Hub', desc: 'Published video series & journals', iconName: 'Tv' },
      ]
    },
    {
      label: "Design Suite",
      items: [
        { id: 'customizer', label: 'Brand Studio', desc: 'Configure brand custom settings', iconName: 'Palette' },
      ]
    }
  ];

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="w-full bg-slate-900/95 backdrop-blur-md border-b border-slate-705 sticky top-0 z-50 shadow-lg shadow-slate-950/15">
      {/* Top micro-bar for regulatory information and operations support */}
      <div className="bg-slate-950/85 text-slate-300 text-xs py-2.5 px-4 sm:px-6 lg:px-8 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center gap-4 text-[11px] sm:text-xs">
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Mail className="w-3.5 h-3.5 text-brand-500" />
              <span className="font-mono text-slate-300">{customEmail}</span>
            </span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Globe className="w-3.5 h-3.5 text-brand-500" />
              <a href="https://www.acmeeduworld.com.ng" target="_blank" rel="noopener noreferrer" className="font-mono text-slate-300 hover:text-brand-500 transition-colors">www.acmeeduworld.com.ng</a>
            </span>
            <span className="flex items-center gap-1.5 hover:text-white transition-colors">
              <Phone className="w-3.5 h-3.5 text-brand-500" />
              <span className="font-mono text-slate-300">{customPhone}</span>
            </span>
            <span className="hidden md:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-brand-500" />
              <span className="font-mono">{customHours}</span>
            </span>
          </div>
          <div className="flex items-center gap-3 text-[10px] sm:text-[11px] font-mono tracking-wider">
            <span className="bg-brand-500/10 text-brand-550 border border-brand-500/20 px-2 py-0.5 rounded font-extrabold shadow-sm text-brand-500">RC: 1948293</span>
            <span className="text-slate-400 font-extrabold tracking-widest uppercase">WEST AFRICA HIGH ED CORE</span>
          </div>
        </div>
      </div>

      {/* Main navigation controller */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-22">
          
          {/* Corporate Brand Identity Area */}
          <div 
            onClick={() => handleTabChange('home')}
            className="flex items-center gap-3.5 cursor-pointer group"
          >
            <div className="relative">
              <img 
                src="/src/assets/images/corporate_logo_1781217592456.jpg" 
                alt="ACME Logo" 
                referrerPolicy="no-referrer"
                className="w-12 h-12 rounded-full object-cover shadow-lg border border-emerald-500/30 group-hover:scale-105 group-hover:border-brand-500/50 transition-all duration-300"
              />
              <div className="absolute -inset-0.5 rounded-full bg-gradient-to-r from-emerald-500 to-brand-500 opacity-20 blur-sm pointer-events-none group-hover:opacity-60 transition-opacity duration-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-display font-black text-2xl tracking-tight text-slate-100 group-hover:text-emerald-300 transition-colors">{brandName}</span>
                <span className="px-2 py-0.5 text-[10px] font-black tracking-widest bg-brand-500/10 text-brand-500 rounded border border-brand-500/25 uppercase shadow-sm">{brandSuffix}</span>
              </div>
              <p className="text-[10px] text-slate-300 font-extrabold tracking-widest uppercase leading-tight mt-0.5">
                Educational, Training, Research & Human Capital Dev
              </p>
            </div>
          </div>

          {/* Large Screen Menu Links */}
          <nav 
            className="hidden lg:flex items-center space-x-1.5 bg-slate-950/40 p-1.5 rounded-xl border border-slate-800"
            aria-label="Primary Corporate Navigation Portal"
          >
            {navGroups.map((group) => {
              const hasActiveSubitem = group.items.some(item => item.id === activeTab);
              const isOpen = activeDropdown === group.label;

              return (
                <div
                  key={group.label}
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(group.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button
                    aria-expanded={isOpen}
                    className={`px-3 py-2 rounded-lg text-[11px] font-extrabold tracking-wider uppercase transition-all duration-200 cursor-pointer flex items-center gap-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                      hasActiveSubitem 
                        ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-md border border-emerald-500/20' 
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${isOpen ? 'rotate-180 text-emerald-350 dark:text-emerald-300' : 'text-slate-450 dark:text-slate-400'}`} />
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.15, ease: "easeOut" }}
                        className="absolute left-0 mt-2 w-80 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl shadow-slate-950/20 overflow-hidden z-50 p-2"
                      >
                        <div className="grid grid-cols-1 gap-1">
                          {group.items.map((subItem) => {
                            const isSubActive = activeTab === subItem.id;
                            const IconComponent = (Lucide as any)[subItem.iconName] || Lucide.HelpCircle;

                            return (
                              <button
                                key={subItem.id}
                                onClick={() => handleTabChange(subItem.id)}
                                className={`w-full text-left p-2.5 rounded-lg transition-all duration-200 cursor-pointer flex items-start gap-3 group/item ${
                                  isSubActive
                                    ? 'bg-emerald-50 dark:bg-emerald-950/40 text-slate-950 dark:text-white border border-emerald-100 dark:border-emerald-900/40'
                                    : 'hover:bg-slate-50 dark:hover:bg-slate-850 border border-transparent'
                                }`}
                              >
                                <div className={`p-1.5 rounded-lg shrink-0 transition-transform group-hover/item:scale-110 ${
                                  isSubActive 
                                    ? 'bg-emerald-500 text-white' 
                                    : 'bg-slate-100 dark:bg-slate-850 text-slate-500 dark:text-slate-400 group-hover/item:bg-emerald-50 dark:group-hover/item:bg-emerald-950/50 group-hover/item:text-emerald-500'
                                }`}>
                                  <IconComponent className="w-4 h-4" />
                                </div>
                                <div className="space-y-0.5">
                                  <div className={`text-xs font-bold leading-tight ${
                                    isSubActive 
                                      ? 'text-emerald-605 dark:text-emerald-400' 
                                      : 'text-slate-800 dark:text-slate-200 group-hover/item:text-emerald-600 dark:group-hover/item:text-emerald-400'
                                  }`}>
                                    {subItem.label}
                                  </div>
                                  <div className="text-[10px] leading-relaxed text-slate-400 dark:text-slate-500 line-clamp-1 font-medium">
                                    {subItem.desc}
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </nav>

          {/* Actions Container */}
          <div className="hidden lg:flex items-center gap-4">
            
            {/* Social Media Shortcuts */}
            <div className="flex items-center gap-1.5 bg-slate-950/40 p-1 rounded-xl border border-slate-800">
              <a 
                href="https://x.com/acmeeduworldltd" 
                target="_blank" 
                rel="noopener noreferrer" 
                title="@acmeeduworldltd on X/Twitter"
                aria-label="Visit ACME on X (formerly Twitter)"
                className="p-2 text-slate-350 hover:text-brand-500 hover:bg-slate-800/50 rounded-lg transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a 
                href="https://www.tiktok.com/@acmeeduworldltd" 
                target="_blank" 
                rel="noopener noreferrer" 
                title="@acmeeduworldltd on TikTok"
                aria-label="Visit ACME on TikTok"
                className="p-2 text-slate-400 hover:text-amber-400 hover:bg-slate-800/50 rounded-lg transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.7 4.05 1.13 1.09 2.69 1.62 4.24 1.76v3.91c-1.58-.04-3.15-.55-4.46-1.46-.7-.5-1.28-1.15-1.72-1.9-.03 2.1-.01 4.19-.02 6.29-.08 2.05-.62 4.1-1.85 5.75-1.37 1.83-3.6 2.92-5.88 2.96-2.52-.02-4.99-1.21-6.42-3.26-1.55-2.22-1.95-5.18-1.07-7.73.74-2.15 2.51-3.9 4.67-4.57.94-.3 1.94-.41 2.92-.35V7.4c-.95-.08-1.92.1-2.76.58-1.26.7-2.18 1.98-2.42 3.41-.34 2.04.85 4.19 2.8 4.77.9.27 1.87.21 2.73-.18 1.15-.52 1.99-1.63 2.19-2.88.16-1.02.13-2.06.14-3.09 0-3.36-.01-6.72-.01-10.08v.02z" />
                </svg>
              </a>
              <a 
                href="https://wa.me/2348022358009" 
                target="_blank" 
                rel="noopener noreferrer" 
                title="WhatsApp Support Line"
                aria-label="Contact ACME Support via WhatsApp"
                className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-slate-800/50 rounded-lg transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.16 1.448 4.717 1.449 5.483 0 9.944-4.461 9.947-9.948.002-2.657-1.03-5.155-2.909-7.036-1.88-1.882-4.383-2.919-7.042-2.921-6.262 0-11.358 5.1-11.36 11.364-.001 2.046.533 4.015 1.547 5.73l-.97 3.541 3.633-.953zm11.341-6.117c-.312-.156-1.848-.91-2.137-1.015-.29-.106-.5-.156-.712.156-.21.312-.818 1.015-1.002 1.226-.185.21-.369.234-.681.078-2.029-1.019-3.32-1.921-4.498-3.938-.31-.532-.132-.82.021-1.085.138-.239.312-.364.469-.546.156-.182.208-.312.312-.52.104-.208.052-.39-.026-.546-.078-.156-.712-1.715-.976-2.352-.257-.618-.519-.533-.711-.543-.183-.008-.394-.01-.605-.01-.212 0-.555.08-.846.39-.29.312-1.11 1.085-1.11 2.647 0 1.56 1.135 3.07 1.293 3.28.158.21 2.233 3.42 5.41 4.79.756.325 1.346.52 1.804.664.76.24 1.451.206 1.998.125.61-.09 1.848-.754 2.11-1.443.264-.689.264-1.278.185-1.402-.079-.125-.291-.203-.603-.359z" />
                </svg>
              </a>
              <a 
                href="https://www.linkedin.com/in/acme-eduworld-services-16669580?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
                target="_blank" 
                rel="noopener noreferrer" 
                title="ACME EduWorld on LinkedIn"
                aria-label="Visit ACME on LinkedIn"
                className="p-2 text-slate-400 hover:text-blue-400 hover:bg-slate-800/50 rounded-lg transition-all"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                </svg>
              </a>
            </div>
                         {/* Global Theme Toggle (Deep Midnight <-> Corporate Light) */}
             <button
               onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
               className="relative w-16 h-9.5 bg-slate-950 hover:bg-slate-900 text-slate-300 rounded-full border border-slate-800 shadow-inner transition-colors cursor-pointer flex items-center p-1 group overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 shrink-0"
               title={theme === 'dark' ? 'Switch to Classic Corporate Light' : 'Switch to Deep Midnight'}
               id="global-theme-toggle-desktop"
               aria-label="Toggle structural theme"
             >
               {/* Sun icon on left (visible/highlighted when light theme is active) */}
               <span className="absolute left-2 flex items-center justify-center pointer-events-none z-0">
                 <Sun className={`w-3.5 h-3.5 transition-all duration-300 ${theme === 'light' ? 'text-amber-500 scale-100 rotate-0 opacity-100' : 'text-slate-600 scale-90 rotate-45 opacity-30'}`} />
               </span>
               
               {/* Moon icon on right (visible/highlighted when dark theme is active) */}
               <span className="absolute right-2 flex items-center justify-center pointer-events-none z-0">
                 <Moon className={`w-3.5 h-3.5 transition-all duration-300 ${theme === 'dark' ? 'text-emerald-400 scale-100 rotate-0 opacity-100' : 'text-slate-600 scale-90 -rotate-45 opacity-30'}`} />
               </span>

               {/* Sliding Circular Knob */}
               <motion.div
                 className="w-7.5 h-7.5 rounded-full bg-slate-800 border border-slate-700/60 shadow-md flex items-center justify-center z-10"
                 animate={{
                   x: theme === 'dark' ? 26 : 0
                 }}
                 transition={{
                   type: "spring",
                   stiffness: 380,
                   damping: 24
                 }}
               >
                 {theme === 'dark' ? (
                   <Moon className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                 ) : (
                   <Sun className="w-3.5 h-3.5 text-amber-500" />
                 )}
               </motion.div>
             </button>

            {/* High Contrast Mode Access Toggle */}
            <button
              onClick={() => setIsHighContrast(!isHighContrast)}
              className={`p-2.5 rounded-lg border shadow-sm transition-all cursor-pointer flex items-center justify-center gap-1.5 group font-mono text-xs font-black leading-none ${
                isHighContrast 
                  ? 'bg-yellow-400 border-yellow-500 text-slate-950 hover:bg-yellow-300' 
                  : 'bg-slate-900 hover:bg-slate-850 text-slate-300 hover:text-white border-slate-800'
              }`}
              title={isHighContrast ? 'Switch to normal colors' : 'Switch to high-contrast colors'}
              id="high-contrast-toggle-desktop"
              aria-pressed={isHighContrast}
              aria-label="Toggle high contrast accessibility mode"
            >
              <span className={`w-3 h-3 rounded-full border ${isHighContrast ? 'bg-slate-950 border-slate-950' : 'bg-transparent border-slate-400'} flex items-center justify-center`} />
              <span>A+</span>
            </button>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className="flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white px-3 py-2.5 rounded-lg border border-slate-800 shadow-sm transition-all cursor-pointer"
              >
                <Globe className="w-4 h-4 text-brand-500" />
                <span className="font-mono text-xs font-bold tracking-wider">{currentLangObj.short}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${langDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {langDropdownOpen && (
                  <>
                    <div 
                      className="fixed inset-0 z-40 cursor-default" 
                      onClick={() => setLangDropdownOpen(false)} 
                    />
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-36 bg-slate-900 border border-slate-800 rounded-xl shadow-xl z-50 overflow-hidden"
                    >
                      <div className="py-1">
                        {languages.map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => {
                              setCurrentLanguage(lang.code);
                              setLangDropdownOpen(false);
                            }}
                            className={`w-full text-left px-4 py-2.5 text-xs font-mono tracking-wider transition-colors cursor-pointer flex items-center justify-between ${
                              currentLanguage === lang.code 
                                ? 'bg-emerald-950/40 text-amber-400 font-bold' 
                                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
                            }`}
                          >
                            {lang.label}
                            {currentLanguage === lang.code && (
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                            )}
                          </button>
                        ))}
                      </div>
                    </motion.div>
                  </>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Consultation Call To Action Button */}
            <button
              onClick={() => handleTabChange('inquiries')}
              className="bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs tracking-widest uppercase px-5 py-3 rounded-lg shadow-md shadow-amber-500/10 hover:shadow-amber-500/20 hover:-translate-y-0.5 transition-all cursor-pointer border border-amber-400/20"
            >
              Request Proposal
            </button>
          </div>

          {/* Mobile responsive toggle */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Navigation Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-900 shadow-2xl py-4 absolute w-full left-0 z-50 max-h-[85vh] overflow-y-auto">
          <div className="px-4 space-y-2">
            {navGroups.map((group) => {
              const isExpanded = expandedMobileGroup === group.label;
              const hasActiveSubitem = group.items.some(item => item.id === activeTab);

              return (
                <div key={group.label} className="border-b border-slate-850/60 pb-1">
                  <button
                    onClick={() => setExpandedMobileGroup(isExpanded ? null : group.label)}
                    className={`w-full flex items-center justify-between py-2.5 px-3 rounded-lg text-[11px] font-black tracking-widest uppercase transition-all ${
                      hasActiveSubitem
                        ? 'bg-emerald-950/30 text-emerald-400 border border-emerald-900/40'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <span>{group.label}</span>
                    <Lucide.ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-180 text-emerald-400' : 'text-slate-500'}`} />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pl-3 mt-1 space-y-1"
                      >
                        {group.items.map((subItem) => {
                          const isSubActive = activeTab === subItem.id;
                          const IconComponent = (Lucide as any)[subItem.iconName] || Lucide.HelpCircle;

                          return (
                            <button
                              key={subItem.id}
                              onClick={() => handleTabChange(subItem.id)}
                              className={`w-full text-left p-2 rounded-md text-xs font-semibold flex items-center gap-2.5 transition-all ${
                                isSubActive
                                  ? 'bg-emerald-900/20 text-emerald-400 border border-emerald-900/20 font-bold'
                                  : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                              }`}
                            >
                              <IconComponent className="w-4 h-4 shrink-0 text-emerald-500/80" />
                              <div className="flex-1 min-w-0">
                                <div className="truncate">{subItem.label}</div>
                                <div className="text-[9px] text-slate-500 font-normal truncate">{subItem.desc}</div>
                              </div>
                            </button>
                          );
                        })}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
            <div className="pt-4 border-t border-slate-800 mt-2 space-y-3">
              {/* Mobile Active Theme Changer Row */}
              <div className="flex items-center justify-between bg-slate-950 p-3 rounded-lg border border-slate-800/50">
                <div className="flex items-center gap-2 text-slate-400">
                  {theme === 'dark' ? (
                    <Moon className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Sun className="w-4 h-4 text-amber-400" />
                  )}
                  <span className="text-xs font-mono tracking-widest uppercase">Theme</span>
                </div>
                <div className="flex items-center gap-1 relative bg-slate-900 p-1 rounded-lg border border-slate-800/80">
                  <button
                    onClick={() => setTheme('dark')}
                    className={`relative text-[10px] font-mono font-bold tracking-widest px-3 py-1 rounded-md transition-all cursor-pointer z-10 ${
                      theme === 'dark'
                        ? 'text-slate-950 font-black'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {theme === 'dark' && (
                      <motion.div
                        layoutId="active-theme-mobile"
                        className="absolute inset-0 bg-amber-500 rounded-md z-[-1]"
                        transition={{ type: "spring", stiffness: 380, damping: 25 }}
                      />
                    )}
                    MIDNIGHT
                  </button>
                  <button
                    onClick={() => setTheme('light')}
                    className={`relative text-[10px] font-mono font-bold tracking-widest px-3 py-1 rounded-md transition-all cursor-pointer z-10 ${
                      theme === 'light'
                        ? 'text-slate-950 font-black'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {theme === 'light' && (
                      <motion.div
                        layoutId="active-theme-mobile"
                        className="absolute inset-0 bg-amber-500 rounded-md z-[-1]"
                        transition={{ type: "spring", stiffness: 380, damping: 25 }}
                      />
                    )}
                    LIGHT
                  </button>
                </div>
              </div>

              {/* Mobile Contrast Mode Accessibility Row */}
              <div className="flex items-center justify-between bg-slate-950 p-3 rounded-lg border border-slate-800/50">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="text-xs font-mono tracking-widest uppercase font-bold">Contrast</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setIsHighContrast(false)}
                    aria-pressed={!isHighContrast}
                    className={`text-[10px] font-mono font-black tracking-widest px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      !isHighContrast
                        ? 'bg-amber-500 text-slate-950'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                    }`}
                  >
                    REGULAR
                  </button>
                  <button
                    onClick={() => setIsHighContrast(true)}
                    aria-pressed={isHighContrast}
                    className={`text-[10px] font-mono font-black tracking-widest px-2.5 py-1 rounded transition-colors cursor-pointer ${
                      isHighContrast
                        ? 'bg-yellow-400 text-slate-950'
                        : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                    }`}
                  >
                    A+ HIGH
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between bg-slate-950 p-3 rounded-lg border border-slate-800/50">
                <div className="flex items-center gap-2 text-slate-400">
                  <Globe className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-mono tracking-widest uppercase">Language</span>
                </div>
                <div className="flex items-center gap-2">
                  {languages.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => setCurrentLanguage(lang.code)}
                      className={`text-[10px] font-mono font-bold tracking-widest px-2 py-1 rounded transition-colors ${
                        currentLanguage === lang.code
                          ? 'bg-amber-500 text-slate-950'
                          : 'bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-slate-200'
                      }`}
                    >
                      {lang.short}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Mobile Social Connections */}
              <div className="flex items-center justify-between bg-slate-950 p-3 rounded-lg border border-slate-800/50">
                <span className="text-xs font-mono tracking-widest text-slate-400 uppercase font-black">Social Channels</span>
                <div className="flex items-center gap-2">
                  <a 
                    href="https://x.com/acmeeduworldltd" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-amber-400 rounded-md border border-slate-800/80 text-[10px] font-mono tracking-widest uppercase font-extrabold"
                  >
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                    </svg>
                    <span>X</span>
                  </a>
                  <a 
                    href="https://www.tiktok.com/@acmeeduworldltd" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-amber-400 rounded-md border border-slate-800/80 text-[10px] font-mono tracking-widest uppercase font-extrabold"
                  >
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.7 4.05 1.13 1.09 2.69 1.62 4.24 1.76v3.91c-1.58-.04-3.15-.55-4.46-1.46-.7-.5-1.28-1.15-1.72-1.9-.03 2.1-.01 4.19-.02 6.29-.08 2.05-.62 4.1-1.85 5.75-1.37 1.83-3.6 2.92-5.88 2.96-2.52-.02-4.99-1.21-6.42-3.26-1.55-2.22-1.95-5.18-1.07-7.73.74-2.15 2.51-3.9 4.67-4.57.94-.3 1.94-.41 2.92-.35V7.4c-.95-.08-1.92.1-2.76.58-1.26.7-2.18 1.98-2.42 3.41-.34 2.04.85 4.19 2.8 4.77.9.27 1.87.21 2.73-.18 1.15-.52 1.99-1.63 2.19-2.88.16-1.02.13-2.06.14-3.09 0-3.36-.01-6.72-.01-10.08v.02z" />
                    </svg>
                    <span>TikTok</span>
                  </a>
                  <a 
                    href="https://wa.me/2348022358009" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-emerald-400 rounded-md border border-slate-800/80 text-[10px] font-mono tracking-widest uppercase font-extrabold"
                  >
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.16 1.448 4.717 1.449 5.483 0 9.944-4.461 9.947-9.948.002-2.657-1.03-5.155-2.909-7.036-1.88-1.882-4.383-2.919-7.042-2.921-6.262 0-11.358 5.1-11.36 11.364-.001 2.046.533 4.015 1.547 5.73l-.97 3.541 3.633-.953zm11.341-6.117c-.312-.156-1.848-.91-2.137-1.015-.29-.106-.5-.156-.712.156-.21.312-.818 1.015-1.002 1.226-.185.21-.369.234-.681.078-2.029-1.019-3.32-1.921-4.498-3.938-.31-.532-.132-.82.021-1.085.138-.239.312-.364.469-.546.156-.182.208-.312.312-.52.104-.208.052-.39-.026-.546-.078-.156-.712-1.715-.976-2.352-.257-.618-.519-.533-.711-.543-.183-.008-.394-.01-.605-.01-.212 0-.555.08-.846.39-.29.312-1.11 1.085-1.11 2.647 0 1.56 1.135 3.07 1.293 3.28.158.21 2.233 3.42 5.41 4.79.756.325 1.346.52 1.804.664.76.24 1.451.206 1.998.125.61-.09 1.848-.754 2.11-1.443.264-.689.264-1.278.185-1.402-.079-.125-.291-.203-.603-.359z" />
                    </svg>
                    <span>WA</span>
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/acme-eduworld-services-16669580?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-800 text-blue-400 rounded-md border border-slate-800/80 text-[10px] font-mono tracking-widest uppercase font-extrabold"
                  >
                    <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                      <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                    </svg>
                    <span>LI</span>
                  </a>
                </div>
              </div>

              <button
                onClick={() => handleTabChange('inquiries')}
                className="w-full bg-amber-500 hover:bg-amber-600 text-slate-950 font-black text-xs tracking-widest uppercase py-4 rounded-lg shadow-lg text-center block"
              >
                Launch Request Portal
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
