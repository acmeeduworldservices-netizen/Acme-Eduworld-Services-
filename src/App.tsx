/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Award, 
  MapPin, 
  GraduationCap, 
  Sparkles, 
  ArrowRight, 
  Briefcase, 
  LineChart, 
  Globe, 
  ChevronRight,
  ShieldCheck,
  CheckCircle,
  HelpCircle,
  Building,
  Target,
  Mail,
  Phone,
  Share2,
  Check,
  Info,
  FileDown,
  WifiOff,
  Wifi
} from 'lucide-react';
import * as AllLucideIcons_Custom from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { generateACMEExecutiveReport } from './utils/pdfGenerator';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Divisions from './components/Divisions';
import Programs from './components/Programs';
import OrgChart from './components/OrgChart';
import Roadmap from './components/Roadmap';
import InquiryPortal from './components/InquiryPortal';
import Testimonials from './components/Testimonials';
import LeadershipSpotlight from './components/LeadershipSpotlight';
import Newsletter from './components/Newsletter';
import FAQ from './components/FAQ';
import ClientPortal from './components/ClientPortal';
import SearchServices from './components/SearchServices';
import CbtTest from './components/CbtTest';
import CurriculumVault from './components/CurriculumVault';
import AccreditationReadinessTool from './components/AccreditationReadinessTool';
import MediaHub from './components/MediaHub';
import AlumniGallery from './components/AlumniGallery';
import LiaisonBookingDesk from './components/LiaisonBookingDesk';
import MentorshipMatcher from './components/MentorshipMatcher';
import LocationsMap from './components/LocationsMap';
import PrintableBrochure from './components/PrintableBrochure';
import ProgramDetailsPopover from './components/ProgramDetailsPopover';
import ReactHelmet from './components/ReactHelmet';
import Breadcrumb from './components/Breadcrumb';
import FloatingContact from './components/FloatingContact';
import AIChatWidget from './components/AIChatWidget';
import { DivisionCard } from './components/DivisionCard';
import FooterSubscriptionForm from './components/FooterSubscriptionForm';
import ScrollToTop from './components/ScrollToTop';
import LearningPersonaSurvey from './components/LearningPersonaSurvey';
import WorkspaceDashboard from './components/WorkspaceDashboard';
import AdaptiveTutoringDiagnostics from './components/AdaptiveTutoringDiagnostics';
import ExamNewsFeed from './components/ExamNewsFeed';
import AppLauncherDashboard from './components/AppLauncherDashboard';
import SmartAcademicCockpit from './components/SmartAcademicCockpit';
import CertificateValidator from './components/CertificateValidator';
import AppCustomizer from './components/AppCustomizer';
import { BUSINESS_DIVISIONS, FLAGSHIP_PROGRAMS, CORPORATE_VISION, CORPORATE_MISSION } from './data';

const METRIC_EXPLANATIONS: Record<string, string> = {
  'future-leaders': "Total unique secondary and tertiary students who completed our structured leadership tracks and went on to fill active civic or head-prefect positions within 12 months.",
  'teachers-excellence': "Educators successfully finishing the continuous development TEP curriculum and validated by participating public/private district administrators.",
  'graduate-employability': "Verified percentage of GEP cohort participants securing formal employment, startup employment, or accredited internships within 6 months post-graduation.",
  'stem-innovation': "Individual robot/code, science fabrication, and sustainable technology projects engineered, compiled, and presented by our student cohorts during the annual STEM Exhibition.",
  'online-exam-tutoring': "Average success rate of candidates passing their specified board examinations (GRE, GMAT, ACCA, CITN, Cambridge, WAEC) on their primary post-coaching sitting."
};

const getProgramSticker = (id: string) => {
  switch (id) {
    case 'future-leaders':
      return {
        text: '⚡ Trending Choice',
        borderClass: 'border-emerald-500/25 text-emerald-400 bg-emerald-500/10',
        dotClass: 'bg-emerald-400',
        pingClass: 'bg-emerald-400'
      };
    case 'teachers-excellence':
      return {
        text: '🔥 Limited Spots Left',
        borderClass: 'border-amber-500/25 text-amber-400 bg-amber-500/10',
        dotClass: 'bg-amber-400',
        pingClass: 'bg-amber-400'
      };
    case 'graduate-employability':
      return {
        text: '🎯 Trending Option',
        borderClass: 'border-rose-500/25 text-rose-400 bg-rose-500/10',
        dotClass: 'bg-rose-400',
        pingClass: 'bg-rose-400'
      };
    case 'stem-innovation':
      return {
        text: '⏳ Limited Spots Left',
        borderClass: 'border-teal-500/25 text-teal-400 bg-teal-500/10',
        dotClass: 'bg-teal-400',
        pingClass: 'bg-teal-400'
      };
    default:
      return null;
  }
};

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');

  // Track online status for service worker and cached offline viewing
  const [isOnline, setIsOnline] = useState<boolean>(() => typeof navigator !== 'undefined' ? navigator.onLine : true);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Structural theme controller (Deep Midnight vs Classic Corporate Light)
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    try {
      const stored = localStorage.getItem('acme-corporate-theme');
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
      // Automatically detect system theme preference on initial load
      if (typeof window !== 'undefined' && window.matchMedia) {
        const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        return systemPrefersDark ? 'dark' : 'light';
      }
      return 'dark';
    } catch {
      return 'dark';
    }
  });

  // Strict high-contrast state manager for corporate accessibility
  const [isHighContrast, setIsHighContrast] = useState<boolean>(() => {
    try {
      const stored = localStorage.getItem('acme-corporate-contrast');
      return stored === 'true';
    } catch {
      return false;
    }
  });

  // Branding personalization states
  const [brandName, setBrandName] = useState<string>(() => {
    try {
      return localStorage.getItem('ae-personalize-brand-name') || 'ACME';
    } catch {
      return 'ACME';
    }
  });

  const [brandSuffix, setBrandSuffix] = useState<string>(() => {
    try {
      return localStorage.getItem('ae-personalize-brand-suffix') || 'EduWorld';
    } catch {
      return 'EduWorld';
    }
  });

  const [customTagline, setCustomTagline] = useState<string>(() => {
    try {
      return localStorage.getItem('ae-personalize-tagline') || "Cultivating Intellectual & Technical Competence for Africa's Global Success";
    } catch {
      return "Cultivating Intellectual & Technical Competence for Africa's Global Success";
    }
  });

  const [accentColor, setAccentColor] = useState<string>(() => {
    try {
      return localStorage.getItem('ae-personalize-accent-color') || 'emerald';
    } catch {
      return 'emerald';
    }
  });

  const [customEmail, setCustomEmail] = useState<string>(() => {
    try {
      return localStorage.getItem('ae-personalize-email') || 'acmeeduworldservices@gmail.com';
    } catch {
      return 'acmeeduworldservices@gmail.com';
    }
  });

  const [customPhone, setCustomPhone] = useState<string>(() => {
    try {
      return localStorage.getItem('ae-personalize-phone') || '+2348022358009 / +2348134686081';
    } catch {
      return '+2348022358009 / +2348134686081';
    }
  });

  const [customHours, setCustomHours] = useState<string>(() => {
    try {
      return localStorage.getItem('ae-personalize-hours') || 'WAT 08:00 - 17:00';
    } catch {
      return 'WAT 08:00 - 17:00';
    }
  });

  const [bgPattern, setBgPattern] = useState<string>(() => {
    try {
      return localStorage.getItem('ae-personalize-bg-pattern') || 'grid';
    } catch {
      return 'grid';
    }
  });

  // Feature switches personalization states
  const [showPromoBanner, setShowPromoBanner] = useState<boolean>(() => {
    try {
      return (localStorage.getItem('ae-personalize-show-promo') ?? 'true') === 'true';
    } catch {
      return true;
    }
  });

  const [showTestimonialsDetails, setShowTestimonialsDetails] = useState<boolean>(() => {
    try {
      return (localStorage.getItem('ae-personalize-show-testimonials') ?? 'true') === 'true';
    } catch {
      return true;
    }
  });

  const [showFaqSegment, setShowFaqSegment] = useState<boolean>(() => {
    try {
      return (localStorage.getItem('ae-personalize-show-faq') ?? 'true') === 'true';
    } catch {
      return true;
    }
  });

  const [showRoadmapSnippet, setShowRoadmapSnippet] = useState<boolean>(() => {
    try {
      return (localStorage.getItem('ae-personalize-show-roadmap') ?? 'true') === 'true';
    } catch {
      return true;
    }
  });

  // Save dynamic personalization configurations
  useEffect(() => {
    try {
      localStorage.setItem('ae-personalize-brand-name', brandName);
      localStorage.setItem('ae-personalize-brand-suffix', brandSuffix);
      localStorage.setItem('ae-personalize-tagline', customTagline);
      localStorage.setItem('ae-personalize-accent-color', accentColor);
      localStorage.setItem('ae-personalize-email', customEmail);
      localStorage.setItem('ae-personalize-phone', customPhone);
      localStorage.setItem('ae-personalize-hours', customHours);
      localStorage.setItem('ae-personalize-bg-pattern', bgPattern);
      localStorage.setItem('ae-personalize-show-promo', String(showPromoBanner));
      localStorage.setItem('ae-personalize-show-testimonials', String(showTestimonialsDetails));
      localStorage.setItem('ae-personalize-show-faq', String(showFaqSegment));
      localStorage.setItem('ae-personalize-show-roadmap', String(showRoadmapSnippet));
    } catch (e) {
      console.error("Personalization storage save error:", e);
    }
  }, [
    brandName, brandSuffix, customTagline, accentColor, 
    customEmail, customPhone, customHours, bgPattern,
    showPromoBanner, showTestimonialsDetails, showFaqSegment, showRoadmapSnippet
  ]);

  // Inject real-time CSS overrides based on selected Accent Color Theme
  useEffect(() => {
    try {
      const root = document.documentElement;
      
      const colorMappings: Record<string, { p400: string; p500: string; p600: string; p605: string; glow: string }> = {
        emerald: { p400: '#2dd4bf', p500: '#0d9488', p600: '#0f766e', p605: '#0d9488', glow: 'rgba(13, 148, 136, 0.2)' },
        sapphire: { p400: '#60a5fa', p500: '#2563eb', p600: '#1d4ed8', p605: '#2563eb', glow: 'rgba(37, 99, 235, 0.2)' },
        amethyst: { p400: '#c084fc', p500: '#9333ea', p600: '#7e22ce', p605: '#9333ea', glow: 'rgba(147, 51, 234, 0.2)' },
        amber: { p400: '#fbbf24', p500: '#d97706', p600: '#b45309', p605: '#d97706', glow: 'rgba(217, 119, 6, 0.2)' },
        crimson: { p400: '#f87171', p500: '#dc2626', p600: '#b91c1c', p605: '#dc2626', glow: 'rgba(220, 38, 38, 0.2)' },
        sunset: { p400: '#f472b6', p500: '#db2777', p600: '#9d174d', p605: '#db2777', glow: 'rgba(219, 39, 119, 0.25)' },
        aurora: { p400: '#38bdf8', p500: '#6366f1', p600: '#4338ca', p605: '#6366f1', glow: 'rgba(99, 102, 241, 0.25)' }
      };

      const spec = colorMappings[accentColor] || colorMappings.emerald;
      
      root.style.setProperty('--emerald-400', spec.p400);
      root.style.setProperty('--emerald-500', spec.p500);
      root.style.setProperty('--emerald-600', spec.p600);
      root.style.setProperty('--emerald-605', spec.p605);
      root.style.setProperty('--emerald-glow', spec.glow);
    } catch (e) {
      console.error("Dynamic accent variable application error:", e);
    }
  }, [accentColor]);

  // Keep HTML root node attributes synchronized with chosen theme selection
  useEffect(() => {
    try {
      const root = document.documentElement;
      
      // Apply transition helper class for cross-fading
      root.classList.add('theme-in-transition');
      
      if (theme === 'light') {
        root.setAttribute('data-theme', 'light');
        root.classList.add('light');
        root.classList.remove('dark');
      } else {
        root.setAttribute('data-theme', 'dark');
        root.classList.add('dark');
        root.classList.remove('light');
      }
      localStorage.setItem('acme-corporate-theme', theme);
      
      // Remove transition helper after the transition finishes smoothly
      const timer = setTimeout(() => {
        root.classList.remove('theme-in-transition');
      }, 600);
      
      return () => clearTimeout(timer);
    } catch (e) {
      console.error("Theme state persistence error:", e);
    }
  }, [theme]);

  // Keep HTML root node attributes synchronized with chosen contrast selection
  useEffect(() => {
    try {
      const root = document.documentElement;
      if (isHighContrast) {
        root.setAttribute('data-contrast', 'high');
        root.classList.add('high-contrast');
      } else {
        root.removeAttribute('data-contrast');
        root.classList.remove('high-contrast');
      }
      localStorage.setItem('acme-corporate-contrast', String(isHighContrast));
    } catch (e) {
      console.error("Contrast state persistence error:", e);
    }
  }, [isHighContrast]);
  
  // Cross-component states to synchronize searches and estimators
  const [selectedDivisionId, setSelectedDivisionId] = useState<string | null>(null);
  const [selectedProgramId, setSelectedProgramId] = useState<string | null>(null);
  const [compiledQueryData, setCompiledQueryData] = useState<any>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  
  // Digital brochure print states
  const [vBrochureId, setVBrochureId] = useState<string | null>(null);
  const [isBrochureOpen, setIsBrochureOpen] = useState<boolean>(false);

  // Copy to clipboard notification toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Dynamic Program Details Popover state
  const [detailedProgramId, setDetailedProgramId] = useState<string | null>(null);

  // Compare methodologies toggle
  const [isComparingMethodologies, setIsComparingMethodologies] = useState<boolean>(false);

  // Learning Persona Survey State
  const [persona, setPersona] = useState<{ goal: string; stage: string; format: string } | null>(() => {
    try {
      const stored = localStorage.getItem('acme-learning-persona-result');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [isSurveyOpen, setIsSurveyOpen] = useState<boolean>(() => {
    try {
      return localStorage.getItem('acme-learning-persona-completed') !== 'true';
    } catch {
      return true;
    }
  });

  // Parse dynamic URL parameters on page mount to support deep-linking
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab');
      const divisionParam = params.get('division');
      const programParam = params.get('program');

      if (tabParam) {
        const validTabs = ['home', 'divisions', 'programs', 'vault', 'alumni', 'liaison', 'mentorship', 'cbt', 'tutoring', 'news', 'orgchart', 'roadmap', 'search', 'portal', 'inquiries', 'workspace', 'launcher'];
        if (validTabs.includes(tabParam)) {
          setActiveTab(tabParam);
          
          if (tabParam === 'divisions' && divisionParam) {
            const hasDiv = BUSINESS_DIVISIONS.some(d => d.id === divisionParam);
            if (hasDiv) {
              setSelectedDivisionId(divisionParam);
            }
          }
          
          if (tabParam === 'programs' && programParam) {
            const hasProg = FLAGSHIP_PROGRAMS.some(p => p.id === programParam);
            if (hasProg) {
              setSelectedProgramId(programParam);
            }
          }
        }
      }
    } catch (e) {
      console.error("Error parsing initial deep link parameters:", e);
    }
  }, []);

  // Update browser search parameters gracefully on user interaction to align address with canonical targets
  useEffect(() => {
    try {
      const params = new URLSearchParams();
      if (activeTab !== 'home') {
        params.set('tab', activeTab);
        if (activeTab === 'divisions' && selectedDivisionId) {
          params.set('division', selectedDivisionId);
        } else if (activeTab === 'programs' && selectedProgramId) {
          params.set('program', selectedProgramId);
        }
      }
      
      const paramString = params.toString();
      const relativePath = paramString ? `?${paramString}` : '/';
      
      // Persist the clean state in history without physical browser reload
      window.history.replaceState(
        { tab: activeTab, division: selectedDivisionId, program: selectedProgramId }, 
        '', 
        relativePath
      );
    } catch (e) {
      console.error("Error updating location parameters dynamically:", e);
    }
  }, [activeTab, selectedDivisionId, selectedProgramId]);

  const handleCopyLink = (event: React.MouseEvent, progId: string, progName: string) => {
    event.stopPropagation(); // Avoid triggering card navigation onClick!
    const shareUrl = `${window.location.origin}?tab=programs&program=${progId}`;
    
    try {
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(shareUrl)
          .then(() => {
            showToast(progName);
          })
          .catch(() => {
            fallbackCopyText(shareUrl, progName);
          });
      } else {
        fallbackCopyText(shareUrl, progName);
      }
    } catch (err) {
      fallbackCopyText(shareUrl, progName);
    }
  };

  const fallbackCopyText = (text: string, progName: string) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    // Minimize visual flicker
    textArea.style.position = "fixed";
    textArea.style.top = "0";
    textArea.style.left = "0";
    textArea.style.width = "2em";
    textArea.style.height = "2em";
    textArea.style.padding = "0";
    textArea.style.border = "none";
    textArea.style.outline = "none";
    textArea.style.boxShadow = "none";
    textArea.style.background = "transparent";
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
      showToast(progName);
    } catch (err) {
      console.error('Fallback: Unable to copy', err);
    }
    document.body.removeChild(textArea);
  };

  const showToast = (progName: string) => {
    setToastMessage(progName);
    const id = setTimeout(() => {
      setToastMessage(null);
    }, 2800);
    return () => clearTimeout(id);
  };

  const handleNavigateToTab = (tabId: string) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePreRegister = (progId: string, progName: string) => {
    // 1. Set compiledQueryData for InquiryPortal to consume
    setCompiledQueryData({
      programId: progId,
      message: `Pre-Registration: I am interested in pre-registering for the upcoming cohort of "${progName}". Please provide starting schedules, syllabus documents, and intake options.`
    });
    
    // 2. Switch tab to inquiries
    setActiveTab('inquiries');

    // 3. Smooth scroll down to the InquiryPortal section once it renders
    setTimeout(() => {
      const element = document.getElementById('inquiry-portal-section');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 150);
  };

  return (
    <div className={`min-h-screen bg-slate-900 font-sans text-slate-100 flex flex-col justify-between transition-colors duration-500 relative overflow-x-hidden ${bgPattern ? `pattern-${bgPattern}` : 'pattern-dots'}`}>
      
      {/* Dynamic SEO Meta & Schema Head Manager */}
      <ReactHelmet 
        activeTab={activeTab} 
        selectedDivisionId={selectedDivisionId} 
        selectedProgramId={selectedProgramId} 
      />

      {/* Dynamic Header Component */}
      <Navigation 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        theme={theme} 
        setTheme={setTheme} 
        isHighContrast={isHighContrast}
        setIsHighContrast={setIsHighContrast}
        brandName={brandName}
        brandSuffix={brandSuffix}
        customEmail={customEmail}
        customPhone={customPhone}
        customHours={customHours}
      />

      {/* Modern Offline State Indicator Banner */}
      <AnimatePresence>
        {!isOnline && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="bg-amber-500 text-slate-950 font-sans border-b border-amber-600/35 relative z-40 overflow-hidden shadow-md"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center justify-between flex-wrap gap-2 text-xs font-semibold">
              <div className="flex items-center gap-2">
                <WifiOff className="w-4 h-4 text-slate-950 shrink-0 animate-bounce" />
                <span>
                  Browsing in Offline Mode. The <strong>Program Catalog</strong> and all <strong>Curriculums</strong> are fully cached and available for viewing.
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="bg-slate-950 text-emerald-400 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded font-mono font-black animate-pulse">
                  Offline Enabled
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Dynamic Breadcrumbs Navigation Component */}
      <Breadcrumb 
        activeTab={activeTab} 
        setActiveTab={setActiveTab}
        selectedDivisionId={selectedDivisionId}
        setSelectedDivisionId={setSelectedDivisionId}
        selectedProgramId={selectedProgramId}
        setSelectedProgramId={setSelectedProgramId}
      />

      {/* Main Corporate Workspace */}
      <main className="flex-grow">
        {activeTab === 'home' && (
          <div className="space-y-16 animate-fade-in pb-16">
               {/* Elegant Hero and Tagline Selector Grid */}
            <Hero 
              onNavigate={handleNavigateToTab} 
              setSelectedDivisionId={setSelectedDivisionId}
              setSelectedProgramId={setSelectedProgramId}
              brandName={brandName}
              brandSuffix={brandSuffix}
              customTagline={customTagline}
            />

            {/* Core Position Realignment Card - Centerpiece addressing prompt */}
            {showPromoBanner && (
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
                <div className="bg-gradient-to-br from-white to-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-80 h-85 bg-emerald-50 rounded-full blur-3xl -z-10" />
                  
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    
                    {/* Copy rationale */}
                    <div className="lg:col-span-7 space-y-6">
                      <span className="text-[10px] font-mono tracking-widest text-emerald-800 uppercase font-black">
                        PRESIDENTIAL STRATEGIC MEMORANDUM
                      </span>
                      <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight leading-tight">
                        Repositioning ACME: Bridging Core Tutoring with Strategic Human Capital Excellence
                      </h2>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        While ACME started with focused tutorial support classes, our 10-year master plan establishes a integrated, high-fidelity corporate matrix. We have restructured our services beyond a primary study school into a specialized multi-unit agency driving <span className="font-semibold text-slate-900">Education, certified Professional Training, academic Empirical Research, and technical Human Capital Development</span>.
                      </p>
                      <p className="text-slate-600 text-sm leading-relaxed">
                        This corporate blueprint allows private academies, state ministries, postgraduate candidates, school founders, and industrial conglomerates to tap into tailored pedagogical toolkits from a single West African knowledge source.
                      </p>

                      {/* Check items */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                        {[
                          'Accredited professional certifications',
                          'Strict pedagogical quality audits',
                          'Comprehensive post-graduate research support',
                          'Practical 21st-century tech labs'
                        ].map((item, key) => (
                          <div key={key} className="flex items-center gap-2 text-xs text-slate-700">
                            <CheckCircle className="w-4 h-4 text-emerald-650 shrink-0" />
                            <span className="font-semibold">{item}</span>
                          </div>
                        ))}
                      </div>

                      {/* Download Blueprint PDF Corporate consultation */}
                      <div className="pt-4 border-t border-slate-100/50 flex flex-wrap gap-3">
                        <button
                          id="download-blueprint-custom-btn"
                          onClick={generateACMEExecutiveReport}
                          className="group flex items-center gap-2.5 px-5 py-3 rounded-xl bg-slate-950 border border-slate-900 text-white text-[11px] font-bold uppercase tracking-wider transition-all duration-300 hover:bg-emerald-700 hover:border-emerald-600 hover:shadow-xl hover:shadow-emerald-950/10 cursor-pointer active:scale-95"
                        >
                          <FileDown className="w-4 h-4 text-emerald-400 group-hover:text-white transition-colors" />
                          <span>Download Corporate Report (PDF)</span>
                        </button>
                      </div>
                    </div>

                    {/* Operational Capabilities Grid Display */}
                    <div className="lg:col-span-5">
                      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-xl border border-slate-800 space-y-5">
                        
                        {/* Premium Strategic Front Design Banner */}
                        <div className="w-full h-32 rounded-xl overflow-hidden border border-slate-800 relative shadow-inner">
                          <img 
                            src="/src/assets/images/strategic_operations_front_1781563219203.jpg" 
                            alt="Strategic Operations Matrix" 
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-40" />
                        </div>

                        <h3 className="font-display font-bold text-slate-100 text-sm border-b border-slate-800 pb-2 uppercase tracking-wider flex justify-between items-center gap-2">
                          <div className="flex items-center gap-2">
                            <Target className="w-5 h-5 text-emerald-400 shrink-0" />
                            <span className="truncate">Corporate Mandate Spheres</span>
                          </div>
                          <button
                            onClick={() => setIsComparingMethodologies(!isComparingMethodologies)}
                            className={`text-[10px] font-mono font-bold tracking-tighter px-2.5 py-1 rounded-sm transition-colors whitespace-nowrap shrink-0 border ${
                              isComparingMethodologies 
                                ? 'bg-emerald-950/40 text-emerald-400 border-emerald-900/50 hover:bg-emerald-900/40' 
                                : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border-slate-700'
                            }`}
                          >
                            {isComparingMethodologies ? 'List View' : 'Compare Methodologies'}
                          </button>
                        </h3>
                        
                        <div className={isComparingMethodologies ? "grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3" : "space-y-2 mt-2"}>
                          {[
                            { 
                              title: 'Academic Excellence', 
                              desc: 'Preparing candidates for WAEC, JAMB, university transitions, and special needs coaching.', 
                              icon: GraduationCap,
                              methodology: 'Iterative mock exams, personalized learning paths, and continuous performance tracking.'
                            },
                            { 
                              title: 'Vocational Training', 
                              desc: 'Continuous professional capacity programs (HR, accounting, project management).', 
                              icon: Briefcase,
                              methodology: 'Hands-on workshops, certified instructors, and industry-standard scenario simulations.'
                            },
                            { 
                              title: 'Empirical Research', 
                              desc: 'Advanced monitoring, study-surveys, thesis advising, and institutional review planning.', 
                              icon: LineChart,
                              methodology: 'Data-driven analytics, standardized compliance frameworks, and peer-reviewed protocols.'
                            },
                            { 
                              title: 'Administrative Audits', 
                              desc: 'Assisting private founders in school licensing, custom curriculums, and staff recruitment.', 
                              icon: ShieldCheck,
                              methodology: 'Rigorous systemic evaluations, policy alignment checks, and strict leadership vetting.'
                            }
                          ].map((mnd, key) => (
                            <div key={key} className={
                              isComparingMethodologies 
                                ? "flex flex-col gap-2 p-3 bg-slate-900/30 border border-slate-800 rounded-xl"
                                : "group relative flex flex-col gap-1 p-2.5 -mx-2.5 rounded-xl transition-all duration-300 hover:bg-slate-800/80 hover:shadow-lg hover:shadow-slate-900/20 cursor-default border border-transparent hover:border-slate-700/50"
                            }>
                              <div className="flex gap-3 text-xs leading-relaxed z-10 items-start">
                                <mnd.icon className={`w-5 h-5 text-emerald-400 shrink-0 mt-0.5 ${!isComparingMethodologies && 'transition-transform duration-300 group-hover:scale-110'}`} />
                                <div>
                                  <h4 className={`font-bold text-slate-200 ${!isComparingMethodologies && 'transition-colors duration-300 group-hover:text-white'}`}>{mnd.title}</h4>
                                  {!isComparingMethodologies && (
                                    <p className="text-slate-400 text-[11px] font-medium leading-normal mt-0.5 transition-colors duration-300 group-hover:text-slate-300">{mnd.desc}</p>
                                  )}
                                </div>
                              </div>
                              
                              {isComparingMethodologies ? (
                                <div className="mt-1">
                                  <div className="py-2 px-3 bg-emerald-950/20 border border-emerald-900/30 rounded text-[10.5px] text-emerald-100/90 leading-relaxed font-medium">
                                    <span className="text-emerald-500 font-bold block mb-1 tracking-wider uppercase text-[9px]">Methodology</span>
                                    {mnd.methodology}
                                  </div>
                                </div>
                              ) : (
                                <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-300 ease-out">
                                  <div className="overflow-hidden">
                                    <div className="mt-2.5 ml-8 pl-3 py-1 border-l-2 border-emerald-500/30 text-[10.5px] text-emerald-100/90 leading-relaxed font-medium transition-all delay-75 duration-300 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0">
                                      <span className="text-emerald-400 font-bold block mb-1 tracking-wider uppercase text-[9px]">Methodology</span>
                                      {mnd.methodology}
                                    </div>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                  </div>

                </div>
              </section>
            )}

            {/* Quick Interactive Selector Grid - 8 Divisions overview */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center max-w-xl mx-auto mb-6">
                <span className="text-[10px] font-mono tracking-widest text-[#5e6677] uppercase font-bold">Comprehensive Services Map</span>
                <h2 className="font-display font-extrabold text-2xl text-slate-950 mt-1">Our 8 Business Pillars</h2>
                <div className="w-12 h-1 bg-emerald-650 mx-auto mt-2 rounded-full" />
              </div>

              {/* Category Filter Bar */}
              <div className="flex justify-center mb-10 overflow-x-auto no-scrollbar py-2">
                <div className="flex bg-slate-100 dark:bg-slate-900/60 p-1.5 rounded-full border border-slate-200/60 dark:border-slate-800/80 gap-1.5 md:gap-2 select-none">
                  {['All', 'Educational', 'Professional', 'Research', 'Consultancy'].map((cat) => {
                    const isActive = selectedCategory === cat;
                    const count = cat === 'All' 
                      ? BUSINESS_DIVISIONS.length 
                      : BUSINESS_DIVISIONS.filter(div => div.category === cat).length;
                    return (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`relative px-4 py-2 text-xs font-bold tracking-wider uppercase rounded-full transition-all duration-300 cursor-pointer whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 z-10 flex items-center gap-1.5 ${
                          isActive
                            ? 'text-slate-900 dark:text-white font-extrabold'
                            : 'text-slate-500 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200'
                        }`}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="active-division-category"
                            className="absolute inset-0 bg-white dark:bg-slate-800 rounded-full shadow-sm border border-slate-200/50 dark:border-slate-700/50 z-[-1]"
                            transition={{ type: "spring", stiffness: 380, damping: 25 }}
                          />
                        )}
                        <span>{cat}</span>
                        <span className={`text-[9px] font-mono font-bold px-1.5 py-0.5 rounded-full transition-colors ${
                          isActive 
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400' 
                            : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                        }`}>
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <motion.div 
                layout
                variants={{
                  hidden: { opacity: 0 },
                  show: {
                    opacity: 1,
                    transition: { staggerChildren: 0.04 }
                  }
                }}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 min-h-[380px]"
              >
                <AnimatePresence mode="popLayout">
                  {BUSINESS_DIVISIONS.filter(
                    (div) => selectedCategory === 'All' || div.category === selectedCategory
                  ).map((div) => (
                    <motion.div
                      key={div.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.15 } }}
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    >
                      <DivisionCard
                        div={div}
                        setSelectedDivisionId={setSelectedDivisionId}
                        handleNavigateToTab={handleNavigateToTab}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            </section>

            {/* Flagship Initiatives section on Home */}
            <section className="bg-slate-900 text-white bg-grid-pattern py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 border-b border-slate-800 pb-6 mb-10">
                  <div>
                    <span className="text-[10px] font-mono tracking-widest text-emerald-400 uppercase font-black block">HIGH-IMPACT COHORTS</span>
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white mt-1">Flagship Regional Initiatives</h2>
                  </div>
                  <button 
                    onClick={() => handleNavigateToTab('programs')}
                    className="text-xs font-bold tracking-wider uppercase text-emerald-400 hover:text-white flex items-center gap-1 bg-emerald-950/40 hover:bg-emerald-950/80 border border-emerald-500/20 px-4 py-2 rounded-lg transition-all cursor-pointer"
                  >
                    <span>View all Curriculums</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* 4 Flagships Preview Cards Grid */}
                <motion.div 
                  variants={{
                    hidden: { opacity: 0 },
                    show: {
                      opacity: 1,
                      transition: { staggerChildren: 0.08 }
                    }
                  }}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true, margin: "-100px" }}
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
                >
                  {FLAGSHIP_PROGRAMS.map((prog) => (
                    <motion.div 
                      key={prog.id}
                      variants={{
                        hidden: { opacity: 0, y: 35 },
                        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100, damping: 15 } }
                      }}
                      whileHover={{ 
                        y: -8, 
                        scale: 1.03,
                        boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(16, 185, 129, 0.1)",
                        borderColor: "rgba(16, 185, 129, 0.4)",
                        transition: { type: "spring", stiffness: 300, damping: 20 }
                      }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setSelectedProgramId(prog.id);
                        handleNavigateToTab('programs');
                      }}
                      className="bg-slate-850 border border-slate-800 rounded-xl p-4 sm:p-5 cursor-pointer flex flex-col justify-between transition-colors duration-300 group"
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[11px] font-mono text-emerald-450 uppercase tracking-widest font-bold block transition-colors group-hover:text-emerald-300">
                            {prog.id === 'teachers-excellence' ? 'PD PROGRAM' : prog.id === 'graduate-employability' ? 'EMPLOYABILITY' : 'MENTORSHIP'}
                          </span>
                          <button
                            onClick={(e) => handleCopyLink(e, prog.id, prog.name)}
                            title="Share program link"
                            className="text-slate-500 hover:text-amber-400 bg-slate-900/40 hover:bg-slate-950 p-1.5 rounded-lg transition-all border border-slate-800 hover:border-amber-500/20 cursor-pointer flex items-center justify-center shrink-0 shadow-sm"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        {/* Animated Subtle Status Sticker */}
                        {(() => {
                          const sticker = getProgramSticker(prog.id);
                          if (!sticker) return null;
                          return (
                            <motion.div 
                              initial={{ opacity: 0, scale: 0.95 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className={`inline-flex items-center gap-2 self-start py-1 px-2.5 rounded-full border ${sticker.borderClass} text-[9.5px] font-mono font-extrabold uppercase tracking-wider shadow-sm select-none`}
                            >
                              <span className="relative flex h-1.5 w-1.5 shrink-0">
                                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${sticker.pingClass}`} />
                                <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${sticker.dotClass}`} />
                              </span>
                              <span>{sticker.text}</span>
                            </motion.div>
                          );
                        })()}
                        
                        <h3 className="font-display font-black text-sm text-slate-100 leading-snug group-hover:text-white transition-colors">
                          {prog.name}
                        </h3>
                        
                        <p className="text-[11.5px] leading-relaxed text-slate-400 line-clamp-3 group-hover:text-slate-300 transition-colors">
                          {prog.description}
                        </p>
                      </div>

                      <div className="border-t border-slate-800 mt-6 pt-4 space-y-3.5 transition-colors group-hover:border-slate-700/80">
                        <div className="flex justify-between items-center text-slate-400 relative group/tooltip cursor-help border-b border-dashed border-slate-800/40 pb-1 hover:border-slate-700 transition-colors">
                          <span className="text-[9.5px] font-mono flex items-center gap-1 select-none">
                            Metric output
                            <Info className="w-3 h-3 text-slate-500 group-hover/tooltip:text-amber-400 transition-colors" />
                          </span>
                          <span className="font-display font-bold text-amber-400 text-xs transition-transform group-hover/tooltip:scale-105 duration-300">
                            {prog.impactMetric.value} {prog.impactMetric.label.split(' ')[0]}
                          </span>

                          {/* Tooltip content */}
                          <div className="absolute bottom-full right-0 mb-2.5 bg-slate-950 border border-slate-800 text-slate-200 text-[10.5px] font-normal leading-relaxed p-3 rounded-lg shadow-2xl w-64 opacity-0 pointer-events-none group-hover/tooltip:opacity-100 group-hover/tooltip:pointer-events-auto transition-opacity duration-200 z-50">
                            <p className="font-bold text-amber-400 text-[11px] mb-1 flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                              ACME Metric Standard
                            </p>
                            <p className="text-slate-350 text-left leading-normal font-sans">
                              {METRIC_EXPLANATIONS[prog.id] || "Monitored and validated under our standard educational program metrics."}
                            </p>
                          </div>
                        </div>
                        <div className="flex flex-col gap-2">
                          <div className="grid grid-cols-2 gap-2">
                            <button
                              onClick={(e) => {
                                e.stopPropagation(); // Avoid navigating to the tab
                                setDetailedProgramId(prog.id);
                              }}
                              className="w-full py-2 px-2.5 bg-slate-800/80 hover:bg-emerald-600 hover:text-white text-emerald-400 text-[10px] font-mono font-black tracking-widest uppercase rounded-lg border border-slate-755 hover:border-emerald-500 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm relative overflow-hidden group/btn-details"
                            >
                              <Info className="w-3.5 h-3.5 transition-transform group-hover/btn-details:scale-110" />
                              <span>Details</span>
                            </button>
                            
                            <button
                              onClick={(e) => {
                                e.stopPropagation(); // Avoid navigating to the tab
                                setVBrochureId(prog.id);
                                setIsBrochureOpen(true);
                              }}
                              className="w-full py-2 px-2.5 bg-slate-800/80 hover:bg-amber-500 hover:text-slate-950 text-slate-300 text-[10px] font-mono font-black tracking-widest uppercase rounded-lg border border-slate-700/60 hover:border-amber-450 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm relative overflow-hidden group/btn"
                            >
                              <svg className="w-3.5 h-3.5 text-amber-450 group-hover/btn:text-slate-950 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v12m0 0l-3-3m3 3l3-3m-6 3H8a2 2 0 00-2 2v2a2 2 0 002 2h8a2 2 0 002-2v-2a2 2 0 00-2-2h-1" />
                              </svg>
                              <span>Brochure</span>
                            </button>
                          </div>

                          <button
                            onClick={(e) => {
                              e.stopPropagation(); // Avoid card click navigation
                              handlePreRegister(prog.id, prog.name);
                            }}
                            className="w-full py-2 px-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white text-[10px] font-mono font-black tracking-widest uppercase rounded-lg border border-emerald-450/20 hover:border-emerald-350/40 transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md hover:shadow-emerald-900/40 duration-200 group/btn-prereg font-bold"
                          >
                            <Sparkles className="w-3.5 h-3.5 text-emerald-100 animate-pulse duration-700" />
                            <span>Pre-register Now</span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>

              </div>
            </section>

            {/* Premium Testimonials Segment */}
            {showTestimonialsDetails && <Testimonials />}

            {/* Leadership Spotlight Section */}
            <LeadershipSpotlight />

            {/* Interactive Frequently Asked Questions */}
            {showFaqSegment && <FAQ />}

            {/* Strategic growth targets timeline block on Home */}
            {showRoadmapSnippet && (
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="bg-emerald-950 text-white rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
                  <div className="absolute right-4 bottom-4 text-emerald-400 w-32 h-32 opacity-5 pointer-events-none">
                    <Globe className="w-full h-full" />
                  </div>
                  
                  <div className="max-w-2xl space-y-5">
                    <span className="text-[9.5px] font-mono tracking-widest text-emerald-400 uppercase font-black block">
                      THE PAN-AFRICAN VISION MAPPING
                    </span>
                    <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                      Scaling West Africa's Potential Across a 10-Year Horizon
                    </h2>
                    <p className="text-emerald-100 text-sm leading-relaxed">
                      By coordinating high-fidelity educational licensing with modern digital capability modules, ACME plans to scale programs sustainably. Click to discover how we transition from primary tutorials to independent corporate schools boards.
                    </p>
                    
                    <div className="pt-2">
                      <button
                        onClick={() => handleNavigateToTab('roadmap')}
                        className="bg-emerald-605 hover:bg-emerald-800 text-white font-extrabold text-xs tracking-wider uppercase px-6 py-3 rounded-lg shadow-sm transition-all cursor-pointer flex items-center gap-2"
                      >
                        <span>Explore 10-Year Goals Timeline</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            )}

          </div>
        )}

        {/* Dynamic active sub-views */}
        {activeTab === 'divisions' && (
          <Divisions 
            selectedDivisionId={selectedDivisionId}
            setSelectedDivisionId={setSelectedDivisionId}
            onNavigate={handleNavigateToTab}
            setCompiledQueryData={setCompiledQueryData}
          />
        )}

        {activeTab === 'programs' && (
          <Programs 
            selectedProgramId={selectedProgramId}
            setSelectedProgramId={setSelectedProgramId}
            onNavigate={handleNavigateToTab}
            setCompiledQueryData={setCompiledQueryData}
            persona={persona}
            setPersona={setPersona}
            onOpenSurvey={() => setIsSurveyOpen(true)}
          />
        )}

        {activeTab === 'vault' && (
          <CurriculumVault />
        )}

        {activeTab === 'alumni' && (
          <AlumniGallery />
        )}

        {activeTab === 'liaison' && (
          <LiaisonBookingDesk />
        )}

        {activeTab === 'mentorship' && (
          <MentorshipMatcher 
            persona={persona}
            setPersona={setPersona}
            onOpenSurvey={() => setIsSurveyOpen(true)}
          />
        )}

        {activeTab === 'orgchart' && (
          <OrgChart 
            onNavigate={handleNavigateToTab}
            setCompiledQueryData={setCompiledQueryData}
          />
        )}

        {activeTab === 'roadmap' && (
          <Roadmap />
        )}

        {activeTab === 'cbt' && (
          <CbtTest />
        )}

        {activeTab === 'accreditation' && (
          <AccreditationReadinessTool />
        )}

        {activeTab === 'news' && (
          <ExamNewsFeed />
        )}

        {activeTab === 'media' && (
          <MediaHub />
        )}

        {activeTab === 'search' && (
          <SearchServices />
        )}

        {activeTab === 'launcher' && (
          <AppLauncherDashboard onNavigate={handleNavigateToTab} />
        )}

        {activeTab === 'cockpit' && (
          <SmartAcademicCockpit onNavigate={handleNavigateToTab} />
        )}

        {activeTab === 'inquiries' && (
          <InquiryPortal 
            compiledQueryData={compiledQueryData}
            setCompiledQueryData={setCompiledQueryData}
          />
        )}

        {activeTab === 'workspace' && (
          <WorkspaceDashboard />
        )}

        {activeTab === 'tutoring' && (
          <AdaptiveTutoringDiagnostics onNavigate={handleNavigateToTab} />
        )}

        {activeTab === 'portal' && (
          <ClientPortal />
        )}

        {activeTab === 'verification' && (
          <CertificateValidator onNavigate={handleNavigateToTab} />
        )}

        {activeTab === 'customizer' && (
          <AppCustomizer
            brandName={brandName}
            setBrandName={setBrandName}
            brandSuffix={brandSuffix}
            setBrandSuffix={setBrandSuffix}
            customTagline={customTagline}
            setCustomTagline={setCustomTagline}
            accentColor={accentColor}
            setAccentColor={setAccentColor}
            customEmail={customEmail}
            setCustomEmail={setCustomEmail}
            customPhone={customPhone}
            setCustomPhone={setCustomPhone}
            customHours={customHours}
            setCustomHours={setCustomHours}
            bgPattern={bgPattern}
            setBgPattern={setBgPattern}
            showPromoBanner={showPromoBanner}
            setShowPromoBanner={setShowPromoBanner}
            showTestimonialsDetails={showTestimonialsDetails}
            setShowTestimonialsDetails={setShowTestimonialsDetails}
            showFaqSegment={showFaqSegment}
            setShowFaqSegment={setShowFaqSegment}
            showRoadmapSnippet={showRoadmapSnippet}
            setShowRoadmapSnippet={setShowRoadmapSnippet}
            onNavigateToTab={handleNavigateToTab}
            triggerToast={showToast}
          />
        )}
      </main>

      {/* Newsletter Subscription Hub */}
      <Newsletter />

      {/* Corporate Solid Footer */}
      <footer className="w-full bg-slate-900 text-slate-400 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8 mt-16 font-sans">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          {/* Logo and Tagline panel */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2.5">
              <img 
                src="/src/assets/images/corporate_logo_1781217592456.jpg" 
                alt="ACME Logo" 
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-full object-cover shadow-sm border border-slate-800"
              />
              <span className="font-display font-extrabold text-lg text-slate-100 tracking-tight">ACME EduWorld Services</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              We stand as an integrated Educational, Professional Training, Academic Empirical Research, and Human Capital development corporation, building operational competence across the sub-continent.
            </p>
            <p className="text-[11px] text-emerald-400/90 font-medium leading-relaxed max-w-sm border-l-2 border-emerald-500/40 pl-3">
              Join over 5,000 learners, educators, and professionals receiving valuable educational insights from ACME EduWorld Services every month. Subscribe today and never miss an opportunity to learn and grow.
            </p>
            <div className="text-[10px] font-mono tracking-wider space-y-1 block">
              <span className="text-emerald-400 font-bold block">REGISTRATION NO: RC 1948293</span>
              <span className="text-slate-500 block">Copyright &copy; 2026 ACME EduWorld. All rights reserved.</span>
            </div>

            {/* Social Media Channels Section */}
            <div className="pt-3 border-t border-slate-800/80 space-y-2 max-w-sm">
              <span className="block text-[10px] font-mono text-slate-500 uppercase tracking-widest font-bold">Follow Our Channels</span>
              <div className="grid grid-cols-4 gap-2">
                <a 
                  href="https://x.com/acmeeduworldltd" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-center gap-2 px-2 py-2 bg-slate-950/40 hover:bg-slate-950/90 text-slate-300 hover:text-white border border-slate-800/80 hover:border-slate-700/80 transition-all rounded-lg text-xs leading-none group"
                >
                  <svg className="w-3.5 h-3.5 fill-current shrink-0 text-slate-400 group-hover:text-amber-400 transition-colors" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                  <span className="font-mono text-[10.5px] truncate">X</span>
                </a>
                <a 
                  href="https://www.tiktok.com/@acmeeduworldltd" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-center gap-2 px-2 py-2 bg-slate-950/40 hover:bg-slate-950/90 text-slate-300 hover:text-white border border-slate-800/80 hover:border-slate-700/80 transition-all rounded-lg text-xs leading-none group"
                >
                  <svg className="w-3.5 h-3.5 fill-current shrink-0 text-slate-400 group-hover:text-amber-400 transition-colors" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.02 1.7 4.05 1.13 1.09 2.69 1.62 4.24 1.76v3.91c-1.58-.04-3.15-.55-4.46-1.46-.7-.5-1.28-1.15-1.72-1.9-.03 2.1-.01 4.19-.02 6.29-.08 2.05-.62 4.1-1.85 5.75-1.37 1.83-3.6 2.92-5.88 2.96-2.52-.02-4.99-1.21-6.42-3.26-1.55-2.22-1.95-5.18-1.07-7.73.74-2.15 2.51-3.9 4.67-4.57.94-.3 1.94-.41 2.92-.35V7.4c-.95-.08-1.92.1-2.76.58-1.26.7-2.18 1.98-2.42 3.41-.34 2.04.85 4.19 2.8 4.77.9.27 1.87.21 2.73-.18 1.15-.52 1.99-1.63 2.19-2.88.16-1.02.13-2.06.14-3.09 0-3.36-.01-6.72-.01-10.08v.02z" />
                  </svg>
                  <span className="font-mono text-[10.5px] truncate">TikTok</span>
                </a>
                <a 
                  href="https://wa.me/2348022358009" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-center gap-2 px-2 py-2 bg-slate-950/40 hover:bg-slate-950/90 text-slate-300 hover:text-white border border-slate-800/80 hover:border-slate-700/80 transition-all rounded-lg text-xs leading-none group"
                >
                  <svg className="w-3.5 h-3.5 fill-current shrink-0 text-slate-400 group-hover:text-emerald-400 transition-colors" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.717-1.458L0 24zm6.59-4.846c1.6.95 3.16 1.448 4.717 1.449 5.483 0 9.944-4.461 9.947-9.948.002-2.657-1.03-5.155-2.909-7.036-1.88-1.882-4.383-2.919-7.042-2.921-6.262 0-11.358 5.1-11.36 11.364-.001 2.046.533 4.015 1.547 5.73l-.97 3.541 3.633-.953zm11.341-6.117c-.312-.156-1.848-.91-2.137-1.015-.29-.106-.5-.156-.712.156-.21.312-.818 1.015-1.002 1.226-.185.21-.369.234-.681.078-2.029-1.019-3.32-1.921-4.498-3.938-.31-.532-.132-.82.021-1.085.138-.239.312-.364.469-.546.156-.182.208-.312.312-.52.104-.208.052-.39-.026-.546-.078-.156-.712-1.715-.976-2.352-.257-.618-.519-.533-.711-.543-.183-.008-.394-.01-.605-.01-.212 0-.555.08-.846.39-.29.312-1.11 1.085-1.11 2.647 0 1.56 1.135 3.07 1.293 3.28.158.21 2.233 3.42 5.41 4.79.756.325 1.346.52 1.804.664.76.24 1.451.206 1.998.125.61-.09 1.848-.754 2.11-1.443.264-.689.264-1.278.185-1.402-.079-.125-.291-.203-.603-.359z" />
                  </svg>
                  <span className="font-mono text-[10.5px] truncate">WhatsApp</span>
                </a>
                <a 
                  href="https://www.linkedin.com/in/acme-eduworld-services-16669580?utm_source=share_via&utm_content=profile&utm_medium=member_android" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center justify-center gap-2 px-2 py-2 bg-slate-950/40 hover:bg-slate-950/90 text-slate-300 hover:text-white border border-slate-800/80 hover:border-slate-700/80 transition-all duration-200 hover:scale-[1.05] hover:-translate-y-0.5 rounded-lg text-xs leading-none group"
                >
                  <svg className="w-3.5 h-3.5 fill-current shrink-0 text-slate-400 group-hover:text-blue-400 transition-transform duration-200 group-hover:scale-110" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                  <span className="font-mono text-[10.5px] truncate">LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick links block */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="text-[10.5px] font-mono tracking-wider uppercase font-bold text-slate-350">Operational Portals</h4>
            <ul className="space-y-2 text-xs">
              <li><button onClick={() => handleNavigateToTab('divisions')} className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:translate-x-1 hover:text-white cursor-pointer">8 Business Units</button></li>
              <li><button onClick={() => handleNavigateToTab('programs')} className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:translate-x-1 hover:text-white cursor-pointer">Flagship Mentoring Cohorts</button></li>
              <li><button onClick={() => handleNavigateToTab('mentorship')} className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:translate-x-1 hover:text-amber-350 text-amber-400 font-bold cursor-pointer">★ Mentorship Matcher</button></li>
              <li><button onClick={() => handleNavigateToTab('cbt')} className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:translate-x-1 hover:text-emerald-350 text-emerald-300 font-bold cursor-pointer">★ Online CBT Exam Prep</button></li>
              <li><button onClick={() => handleNavigateToTab('news')} className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:translate-x-1 hover:text-blue-350 text-blue-300 font-bold cursor-pointer">★ Examination News</button></li>
              <li><button onClick={() => handleNavigateToTab('orgchart')} className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:translate-x-1 hover:text-white cursor-pointer">Executive Board structure</button></li>
              <li><button onClick={() => handleNavigateToTab('roadmap')} className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:translate-x-1 hover:text-white cursor-pointer">10-Year Growth Milestones</button></li>
            </ul>
          </div>

          {/* Strategic liaison contacts */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[10.5px] font-mono tracking-wider uppercase font-bold text-slate-355">Corporate Liaison Office</h4>
            <div className="space-y-2 text-xs">
              <div className="flex items-start gap-2 text-slate-400">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <span className="block">195, Borno Way, Ebute Metta, Lagos Mainland, Lagos State, Nigeria.</span>
                  <div className="pl-3 mt-1.5 border-l border-slate-700/50 pt-0.5">
                    <span className="block text-[10px] font-mono text-emerald-400/90 uppercase tracking-widest font-bold mb-1">Branches at:</span>
                    <ul className="space-y-1 text-slate-400 leading-tight">
                      <li className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-emerald-500/50"></div>Ikorodu (Oke Eletu)</li>
                      <li className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-emerald-500/50"></div>Ikorodu (Idafa Maya)</li>
                      <li className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-emerald-500/50"></div>Ikotun</li>
                      <li className="flex items-center gap-1.5"><div className="w-1 h-1 rounded-full bg-emerald-500/50"></div>Lagos Island</li>
                    </ul>
                  </div>
                </div>
              </div>
              <p className="flex items-center gap-2 text-slate-400">
                <Mail className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>acmeeduworldservices@gmail.com</span>
              </p>
              <p className="flex items-center gap-2 text-slate-400">
                <Globe className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a href="https://www.acmeeduworld.com.ng" target="_blank" rel="noopener noreferrer" className="inline-block origin-left transition-all duration-200 hover:scale-105 hover:translate-x-1 hover:text-emerald-400">www.acmeeduworld.com.ng</a>
              </p>
              <p className="flex items-start gap-2 text-slate-400">
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span className="flex flex-col">
                  <span>+234 802 235 8009</span>
                  <span>+234 813 468 6081</span>
                </span>
              </p>
            </div>
          </div>

          {/* Connect & Subscription Form */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[10.5px] font-mono tracking-wider uppercase font-bold text-slate-350">Connect</h4>
            <FooterSubscriptionForm />
          </div>

        </div>
        
        {/* Geographic Map Section */}
        <div className="max-w-7xl mx-auto mt-12 pt-10 border-t border-slate-800">
          <div className="space-y-4">
            <h4 className="text-xs font-mono tracking-wider uppercase font-bold text-slate-355">Corporate Infrastructure & Branch Network</h4>
            <LocationsMap />
          </div>
        </div>
      </footer>

      {/* Global Printable PDF Brochure Modal */}
      <PrintableBrochure 
        programId={vBrochureId} 
        isOpen={isBrochureOpen} 
        onClose={() => {
          setIsBrochureOpen(false);
          setVBrochureId(null);
        }}
      />

      {/* Global Specialized Initiative Dynamic Popover */}
      <ProgramDetailsPopover
        programId={detailedProgramId}
        isOpen={detailedProgramId !== null}
        onClose={() => setDetailedProgramId(null)}
        onNavigate={handleNavigateToTab}
        setCompiledQueryData={setCompiledQueryData}
        onDownloadBrochure={(progId) => {
          setVBrochureId(progId);
          setIsBrochureOpen(true);
        }}
      />

      {/* Scroll to Top Navigation Utility */}
      <ScrollToTop activeTab={activeTab} />

      {/* Floating Quick Contact Desk Widget */}
      <FloatingContact />

      {/* Real-time Assistant Widget */}
      <AIChatWidget 
        selectedProgramId={selectedProgramId} 
        selectedDivisionId={selectedDivisionId}
        accentColor={accentColor}
        onApplyFormAutofill={(data) => {
          setCompiledQueryData(data);
          setActiveTab('inquiries');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Dynamic Copied Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className="fixed top-24 right-6 z-50 bg-slate-900 border border-emerald-500/35 text-white py-3 px-4.5 rounded-xl shadow-2xl flex items-center gap-3 backdrop-blur-md"
          >
            <div className="w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Check className="w-3.5 h-3.5" />
            </div>
            <div className="text-xs">
              <span className="font-mono text-[9px] text-amber-400 uppercase font-black tracking-widest block">LINK COPIED!</span>
              <p className="text-slate-100 font-bold mt-0.5">Copied share link for {toastMessage}!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <LearningPersonaSurvey 
        isOpen={isSurveyOpen} 
        onClose={() => setIsSurveyOpen(false)} 
        onComplete={(result) => {
          setPersona(result);
          setIsSurveyOpen(false);
          // Auto switch tab to let them see tailored results
          if (result.goal === 'exams') {
            handleNavigateToTab('programs');
          } else {
            handleNavigateToTab('mentorship');
          }
        }} 
      />

    </div>
  );
}
