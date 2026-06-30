/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { 
  Search, 
  Award, 
  Calendar, 
  BookOpen, 
  Users, 
  MapPin, 
  SlidersHorizontal, 
  Sparkles, 
  ChevronRight, 
  GraduationCap, 
  Layers, 
  Briefcase, 
  HelpCircle, 
  Check, 
  RotateCcw,
  Book,
  X,
  TrendingUp,
  BarChart3,
  PieChart,
  Download,
  FileSpreadsheet,
  FileText,
  Activity,
  Smartphone,
  Laptop,
  Tablet,
  ArrowUpRight,
  Database,
  Sliders,
  ArrowRight,
  Eye,
  CheckSquare,
  Monitor,
  Plus
} from 'lucide-react';

interface ServiceItem {
  id: number;
  title: string;
  category: string; // "Academic Programs", "Professional Training", "Digital Skills", "Consultancy Services", "Research Services", "Events", "Blog Articles", "Certificates"
  description: string;
  mode: "Online" | "Physical" | "Hybrid";
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: "Less than 1 Month" | "1–3 Months" | "3–6 Months" | "More than 6 Months";
  actionText: string;
}

const ALL_SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: "Digital Skills Hub",
    category: "Digital Skills",
    description: "Learn Graphic Design, Data Analysis, Web Development, AI Tools, and Digital Marketing.",
    mode: "Online",
    level: "Beginner",
    duration: "3–6 Months",
    actionText: "View Program"
  },
  {
    id: 2,
    title: "Certificate in Graphic Design",
    category: "Certificates",
    description: "Professional certification program with hands-on projects and career coaching.",
    mode: "Hybrid",
    level: "Intermediate",
    duration: "1–3 Months",
    actionText: "Enroll Now"
  },
  {
    id: 3,
    title: "Digital Marketing Masterclass",
    category: "Professional Training",
    description: "Advanced dynamic digital training for modern entrepreneurs and tech professionals.",
    mode: "Online",
    level: "Advanced",
    duration: "Less than 1 Month",
    actionText: "Register"
  },
  {
    id: 4,
    title: "Technology News & Resources",
    category: "Blog Articles",
    description: "Latest educational technology updates, tools reviews, and free learning resources.",
    mode: "Online",
    level: "Beginner",
    duration: "Less than 1 Month",
    actionText: "Read More"
  },
  {
    id: 5,
    title: "JAMB Preparation Intensive",
    category: "Academic Programs",
    description: "Complete unified prep course with computer-based tests (CBT) and expert tutorials for the Joint Admissions Board examination.",
    mode: "Physical",
    level: "Intermediate",
    duration: "1–3 Months",
    actionText: "Enroll Now"
  },
  {
    id: 6,
    title: "WAEC Tutorials & Prep Academy",
    category: "Academic Programs",
    description: "Comprehensive coaching on science, arts, and commercial subjects for West African Senior School Certificate students.",
    mode: "Hybrid",
    level: "Intermediate",
    duration: "3–6 Months",
    actionText: "View Details"
  },
  {
    id: 7,
    title: "Teacher Certification & Pedagogy",
    category: "Certificates",
    description: "Professional development framework and classroom pedagogy programs for certified teachers.",
    mode: "Hybrid",
    level: "Advanced",
    duration: "3–6 Months",
    actionText: "Apply Now"
  },
  {
    id: 8,
    title: "Leadership Academy Boot Camp",
    category: "Professional Training",
    description: "Strategic decision-making, team coaching, and organizational psychology for future global leaders.",
    mode: "Physical",
    level: "Advanced",
    duration: "Less than 1 Month",
    actionText: "Register"
  },
  {
    id: 9,
    title: "Study Abroad Advisory & Placements",
    category: "Consultancy Services",
    description: "End-to-end consulting on securing admissions, preparing transcript files, visa processes, and partner scholarships.",
    mode: "Online",
    level: "Beginner",
    duration: "1–3 Months",
    actionText: "Get Consultancy"
  },
  {
    id: 10,
    title: "Educational Research & Content Development",
    category: "Research Services",
    description: "High-grade syllabus auditing, corporate research curation, and diagnostic studies for educational institutions.",
    mode: "Physical",
    level: "Advanced",
    duration: "More than 6 Months",
    actionText: "Collaborate"
  },
  {
    id: 11,
    title: "EduWorld Career Scholarships Event",
    category: "Events",
    description: "Virtual masterclass and interactive networking session presenting local and international scholarship opportunities.",
    mode: "Online",
    level: "Beginner",
    duration: "Less than 1 Month",
    actionText: "Register Free"
  },
  {
    id: 12,
    title: "Digital Certificate Verification System",
    category: "Certificates",
    description: "Blockchain-secured lookup portal to securely authenticate graduation credentials instant-lookup.",
    mode: "Online",
    level: "Beginner",
    duration: "Less than 1 Month",
    actionText: "Verify Now"
  }
];

export default function SearchServices() {
  const [activeView, setActiveView] = useState<'search' | 'analytics'>('analytics');
  const [services, setServices] = useState<ServiceItem[]>(ALL_SERVICES);
  const [searchQuery, setSearchQuery] = useState<string>("Digital Skills");
  const [activeQuery, setActiveQuery] = useState<string>("Digital Skills");

  // Analytics Dynamic & Simulated States
  const [analyticsData, setAnalyticsData] = useState({
    totalSearches: 12450,
    uniqueUsers: 4210,
    avgSearchesPerUser: 3,
    successRate: 94,
    noResultRate: 6,
    successfulSearches: 11703,
    failedSearches: 747,
  });

  const [searchedKeywords, setSearchedKeywords] = useState([
    { rank: 1, keyword: "JAMB Preparation", count: 2450, percent: 35 },
    { rank: 2, keyword: "Digital Skills Training", count: 1980, percent: 28 },
    { rank: 3, keyword: "Teacher Certification", count: 1620, percent: 23 },
    { rank: 4, keyword: "Scholarship Opportunities", count: 1400, percent: 20 },
    { rank: 5, keyword: "IELTS Preparation", count: 1180, percent: 17 },
    { rank: 6, keyword: "Study Abroad Programs", count: 1050, percent: 15 },
    { rank: 7, keyword: "Data Analysis Training", count: 920, percent: 13 },
    { rank: 8, keyword: "Leadership Academy", count: 780, percent: 11 }
  ]);

  const [trendingSearches, setTrendingSearches] = useState([
    { name: "Artificial Intelligence Training", growth: "+58% MoM", isUp: true },
    { name: "Remote Work Skills", growth: "+42% MoM", isUp: true },
    { name: "Data Analytics Certification", growth: "+39% MoM", isUp: true },
    { name: "Entrepreneurship Programs", growth: "+31% MoM", isUp: true },
    { name: "STEM Innovation Camp", growth: "+48% MoM", isUp: true }
  ]);

  const [deviceUsage, setDeviceUsage] = useState({
    mobile: 72,
    desktop: 23,
    tablet: 5
  });

  const [conversionData, setConversionData] = useState({
    registrations: 2860,
    enrollmentRate: 23,
    newsletterSubs: 1145,
    contactRequests: 685,
  });

  const [failedSearches, setFailedSearches] = useState([
    { query: "Free Scholarships 2026", count: 312, resolved: false },
    { query: "Medical Coding Training", count: 245, resolved: false },
    { query: "French Language Classes", count: 190, resolved: false }
  ]);

  const [isResultsImproved, setIsResultsImproved] = useState(false);
  const [selectedJourneyStep, setSelectedJourneyStep] = useState<number>(0);
  const [userJourneyModalOpen, setUserJourneyModalOpen] = useState(false);
  const [newProgramModalOpen, setNewProgramModalOpen] = useState(false);
  const [newProgramName, setNewProgramName] = useState("");
  const [newProgramCat, setNewProgramCat] = useState("Academic Programs");

  // Advanced Filters States
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedModes, setSelectedModes] = useState<string[]>([]);
  const [selectedLevels, setSelectedLevels] = useState<string[]>([]);
  const [selectedDurations, setSelectedDurations] = useState<string[]>([]);

  // Interactive Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filter Categories Option List
  const CATEGORIES = [
    "Academic Programs",
    "Professional Training",
    "Digital Skills",
    "Consultancy Services",
    "Research Services",
    "Events",
    "Blog Articles",
    "Certificates"
  ];

  const MODES = ["Online", "Physical", "Hybrid"];
  const LEVELS = ["Beginner", "Intermediate", "Advanced"];
  const DURATIONS = [
    "Less than 1 Month",
    "1–3 Months",
    "3–6 Months",
    "More than 6 Months"
  ];

  // Auto-trigger toast
  const triggerToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Popular queries list
  const popularSearches = [
    "JAMB Preparation",
    "WAEC Tutorials",
    "Digital Skills Training",
    "Teacher Certification",
    "Leadership Academy",
    "Study Abroad Programs",
    "Certificates",
    "Scholarships"
  ];

  // Smart suggestions as you type (live checking)
  const suggestions = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (q.length < 2) return [];

    // Static matching for requested "dig..." typing context
    if (q.startsWith("dig") || q.startsWith("sk")) {
      return [
        { text: "Digital Skills Hub", query: "Digital Skills" },
        { text: "Digital Marketing Course", query: "Digital Marketing Masterclass" },
        { text: "Digital Certificate Verification", query: "Digital Certificate Verification System" },
        { text: "Digital Learning Resources", query: "Technology News & Resources" }
      ];
    }

    // Dynamic suggestions based on general content
    return services.filter(item => 
      item.title.toLowerCase().includes(q) || 
      item.category.toLowerCase().includes(q)
    ).map(item => ({
      text: item.title,
      query: item.title
    })).slice(0, 4);
  }, [searchQuery]);

  // Main search action
  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setActiveQuery(searchQuery);
  };

  const handlePopularSearch = (term: string) => {
    setSearchQuery(term);
    setActiveQuery(term);
    triggerToast(`Searching directory for "${term}"`);
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedModes([]);
    setSelectedLevels([]);
    setSelectedDurations([]);
    setSearchQuery("");
    setActiveQuery("");
    triggerToast("Cleared all directory search criteria.");
  };

  // Apply filters triggers rendering update
  const applyFilters = () => {
    setActiveQuery(searchQuery);
    triggerToast(`Applying selected directory filters. Found match(es).`);
  };

  // Main Filtering Logic
  const filteredServices = useMemo(() => {
    return services.filter(item => {
      // 1. Text Search query matching title, description or category
      const q = activeQuery.toLowerCase().trim();
      const textMatch = q === "" || 
        item.title.toLowerCase().includes(q) || 
        item.description.toLowerCase().includes(q) || 
        item.category.toLowerCase().includes(q);

      // Exception mappings (e.g. "JAMB Preparation" matching item JAMB Preparation Intensive)
      let customMatch = false;
      if (q !== "" && !textMatch) {
         if (q.includes("jamb") && item.title.toLowerCase().includes("jamb")) customMatch = true;
         if (q.includes("waec") && item.title.toLowerCase().includes("waec")) customMatch = true;
         if (q.includes("leadership") && item.title.toLowerCase().includes("leadership")) customMatch = true;
         if (q.includes("abroad") && item.title.toLowerCase().includes("stud")) customMatch = true;
         if (q.includes("scholarship") && item.title.toLowerCase().includes("scholar")) customMatch = true;
         if (q.includes("certificate") && (item.category.toLowerCase().includes("cert") || item.title.toLowerCase().includes("cert"))) customMatch = true;
      }

      const finalQueryMatch = textMatch || customMatch;

      // 2. Categories Match
      const categoryMatch = selectedCategories.length === 0 || selectedCategories.includes(item.category);

      // 3. Modes Match
      const modeMatch = selectedModes.length === 0 || selectedModes.includes(item.mode);

      // 4. Levels Match
      const levelMatch = selectedLevels.length === 0 || selectedLevels.includes(item.level);

      // 5. Durations Match
      const durationMatch = selectedDurations.length === 0 || selectedDurations.includes(item.duration);

      return finalQueryMatch && categoryMatch && modeMatch && levelMatch && durationMatch;
    });
  }, [activeQuery, selectedCategories, selectedModes, selectedLevels, selectedDurations]);

  // Category Quick Access Click Action
  const handleQuickAccess = (categoryName: string) => {
    setSelectedCategories([categoryName]);
    setSearchQuery("");
    setActiveQuery("");
    triggerToast(`Quick directory filter set to: "${categoryName}"`);
  };

  const handleQuickAccessTag = (tagType: string) => {
    if (tagType === "Courses") {
      setSelectedCategories(["Academic Programs", "Professional Training"]);
    } else if (tagType === "Certificates") {
      setSelectedCategories(["Certificates"]);
    } else if (tagType === "Events") {
      setSelectedCategories(["Events"]);
    } else if (tagType === "Learning Resources") {
      setSelectedCategories(["Blog Articles"]);
    } else if (tagType === "Teachers") {
      setSelectedCategories(["Professional Training"]);
      setSearchQuery("Teacher");
      setActiveQuery("Teacher");
    } else if (tagType === "Partner Schools") {
      setSelectedCategories(["Academic Programs"]);
    } else if (tagType === "Professional Programs") {
      setSelectedCategories(["Professional Training"]);
    } else if (tagType === "Scholarships") {
      setSearchQuery("Scholarship");
      setActiveQuery("Scholarship");
      setSelectedCategories([]);
    }
    triggerToast(`Quick category setup loaded for: ${tagType}`);
  };

  // Helper toggle functions
  const toggleCategory = (cat: string) => {
    setSelectedCategories(prev => 
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  const toggleMode = (mode: string) => {
    setSelectedModes(prev => 
      prev.includes(mode) ? prev.filter(m => m !== mode) : [...prev, mode]
    );
  };

  const toggleLevel = (lvl: string) => {
    setSelectedLevels(prev => 
      prev.includes(lvl) ? prev.filter(l => l !== lvl) : [...prev, lvl]
    );
  };

  const toggleDuration = (dur: string) => {
    setSelectedDurations(prev => 
      prev.includes(dur) ? prev.filter(d => d !== dur) : [...prev, dur]
    );
  };

  return (
    <div className="w-full bg-[#f8fafc] py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Toast Notification Container */}
        {toastMessage && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 border border-emerald-500 text-white rounded-xl shadow-xl px-4 py-3 flex items-center gap-2 max-w-sm animate-bounce">
            <Sparkles className="w-4 h-4 text-emerald-400 shrink-0" />
            <p className="text-xs font-semibold font-mono">{toastMessage}</p>
          </div>
        )}

        {/* View Switcher Tabs */}
        <div className="flex justify-center max-w-xs sm:max-w-md mx-auto bg-slate-100 p-1 rounded-xl border border-slate-200 shadow-3xs">
          <button
            type="button"
            onClick={() => {
              setActiveView('search');
              triggerToast("Switched to Client Search Portal");
            }}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeView === 'search'
                ? "bg-white text-emerald-800 shadow-xs font-black border border-slate-200"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search Directory</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveView('analytics');
              triggerToast("Switched to Admin Analytics Console");
            }}
            className={`flex-1 py-2 px-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
              activeView === 'analytics'
                ? "bg-slate-900 text-emerald-400 shadow-xs font-black border border-slate-950"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Analytics Dashboard</span>
          </button>
        </div>

        {activeView === 'search' ? (
          <>
            {/* Search Masthead Title Section */}
            <div className="text-center max-w-3xl mx-auto space-y-4">
              <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span className="text-[11px] font-mono tracking-wider font-extrabold text-emerald-800 uppercase">
                  ACME Digital Directory Portal
                </span>
              </div>
              
              <h2 className="font-display font-black text-slate-900 text-3xl sm:text-4xl tracking-tight">
                Search ACME EduWorld Services
              </h2>
              
              <p className="text-slate-600 text-sm leading-relaxed max-w-2xl mx-auto">
                🔍 Search for courses, training programs, resources, articles, certificates, events, and more to explore our integrated regulatory services.
              </p>
            </div>

            {/* Main Search Panel Card Row */}
            <div className="relative max-w-3xl mx-auto z-20">
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-grow">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search Here (e.g. Digital Skills, JAMB, Certificates)..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-white border-2 border-slate-200 hover:border-slate-300 focus:border-emerald-500 rounded-xl pl-12 pr-4 py-3.5 text-slate-800 text-sm font-medium focus:outline-none transition-all shadow-xs"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 p-0.5"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-8 py-3.5 rounded-xl uppercase tracking-wider text-xs transition-all shadow-sm cursor-pointer shrink-0"
                >
                  SEARCH
                </button>
              </form>

              {/* Smart Search Suggestions Dropdown */}
              {suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white border border-slate-200 rounded-xl shadow-xl z-50 overflow-hidden divide-y divide-slate-100">
                  <div className="bg-slate-50 px-4 py-1.5 border-b border-slate-100">
                    <span className="text-[10px] font-mono uppercase text-slate-400">Smart Search Suggestions</span>
                  </div>
                  {suggestions.map((sug, sIdx) => (
                    <button
                      key={sIdx}
                      type="button"
                      onClick={() => {
                        setSearchQuery(sug.query);
                        setActiveQuery(sug.query);
                        triggerToast(`Selected: ${sug.text}`);
                      }}
                      className="w-full text-left px-4 py-3 text-xs hover:bg-emerald-50 transition-colors flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2 text-slate-700 font-medium">
                        <Sparkles className="w-3.5 h-3.5 text-emerald-500 group-hover:animate-pulse" />
                        <span>{sug.text}</span>
                      </div>
                      <span className="text-[9.5px] font-mono text-slate-400 uppercase tracking-wider">Fill Query</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Popular Searches microbar */}
            <div className="max-w-3xl mx-auto flex flex-col sm:flex-row items-center sm:items-start gap-2.5 text-xs bg-white border border-slate-200/60 p-4 rounded-xl shadow-2xs">
              <span className="font-bold text-slate-800 mt-1 shrink-0">Popular Searches:</span>
              <div className="flex flex-wrap justify-center sm:justify-start gap-1.5">
                {popularSearches.map((term, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handlePopularSearch(term)}
                    className={`px-3 py-1 rounded-md text-[11px] font-medium font-mono border transition-all cursor-pointer ${
                      activeQuery.toLowerCase() === term.toLowerCase() || (term === "Digital Skills Training" && activeQuery === "Digital Skills")
                        ? "bg-emerald-50 border-emerald-300 text-emerald-800 font-bold"
                        : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600 hover:text-slate-900"
                    }`}
                  >
                    • {term}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Access Grid Buttons */}
            <div className="bg-white border border-slate-150 rounded-2xl p-6 shadow-xs max-w-4xl mx-auto space-y-4">
              <div className="text-center sm:text-left">
                <span className="bg-teal-50 text-teal-800 text-[10px] font-mono uppercase font-black px-2 py-0.5 rounded border border-teal-200/50">
                  Pre-Categorized Entry Points
                </span>
                <h4 className="font-display font-extrabold text-slate-900 text-base mt-2">
                  Quick Access Direct Academic Lookup
                </h4>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                  { label: "Courses", emoji: "🎓", color: "hover:border-blue-300 hover:bg-blue-50/30" },
                  { label: "Certificates", emoji: "📜", color: "hover:border-amber-300 hover:bg-amber-50/30" },
                  { label: "Events", emoji: "📅", color: "hover:border-purple-300 hover:bg-purple-50/30" },
                  { label: "Learning Resources", emoji: "📚", color: "hover:border-emerald-300 hover:bg-emerald-50/30" },
                  { label: "Teachers", emoji: "👨‍🏫", color: "hover:border-rose-300 hover:bg-rose-50/30" },
                  { label: "Partner Schools", emoji: "🏫", color: "hover:border-violet-300 hover:bg-violet-50/30" },
                  { label: "Professional Programs", emoji: "💼", color: "hover:border-sky-300 hover:bg-sky-50/30" },
                  { label: "Scholarships", emoji: "🎯", color: "hover:border-pink-300 hover:bg-pink-50/30" }
                ].map((qa, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleQuickAccessTag(qa.label)}
                    type="button"
                    className={`bg-slate-50 border border-slate-200/80 rounded-xl p-3.5 text-center flex flex-col items-center justify-center gap-1.5 transition-all text-xs font-bold text-slate-700 cursor-pointer ${qa.color} duration-200`}
                  >
                    <span className="text-2xl">{qa.emoji}</span>
                    <span>{qa.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Main Content Splits: Filters & Search Results */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Advanced Search Filters Dashboard Panel (4/12 wide) */}
              <div className="lg:col-span-4 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
                <div className="flex justify-between items-center border-b border-sidebar-divider pb-4">
                  <div className="flex items-center gap-2">
                    <SlidersHorizontal className="w-4 h-4 text-emerald-600" />
                    <h4 className="font-display font-black text-slate-800 text-sm tracking-wide">
                      Advanced Filters Dashboard
                    </h4>
                  </div>
                  <button
                    onClick={clearAllFilters}
                    className="text-[11px] font-mono font-bold text-rose-500 hover:text-rose-700 flex items-center gap-1"
                    type="button"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>RESET</span>
                  </button>
                </div>

                {/* Category Filter Panel Group */}
                <div className="space-y-2.5">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-extrabold block">
                    Category Selection
                  </span>
                  <div className="space-y-1.5 max-h-52 overflow-y-auto pr-1">
                    {CATEGORIES.map((cat, idx) => (
                      <label
                        key={idx}
                        className="flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer select-none text-xs"
                      >
                        <input
                          type="checkbox"
                          checked={selectedCategories.includes(cat)}
                          onChange={() => toggleCategory(cat)}
                          className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                        />
                        <span className={selectedCategories.includes(cat) ? "text-slate-900 font-semibold" : "text-slate-600"}>
                          {cat}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Mode Box Panel */}
                <div className="space-y-2.5 pt-3 border-t border-slate-100">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-extrabold block">
                    Delivery Mode
                  </span>
                  <div className="grid grid-cols-3 gap-2">
                    {MODES.map((mode, idx) => {
                      const active = selectedModes.includes(mode);
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => toggleMode(mode)}
                          className={`py-1.5 rounded-lg border text-[11px] font-bold font-mono transition-all uppercase ${
                            active 
                              ? "bg-emerald-50 border-emerald-300 text-emerald-800" 
                              : "bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-600"
                          }`}
                        >
                          {mode}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Level Panel Grid */}
                <div className="space-y-2.5 pt-3 border-t border-slate-100">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-extrabold block">
                    Educational Level
                  </span>
                  <div className="flex flex-col gap-1.5">
                    {LEVELS.map((lvl, idx) => (
                      <label
                        key={idx}
                        className="flex items-center gap-2.5 p-1.5 rounded-md hover:bg-slate-50 transition-colors cursor-pointer select-none text-xs"
                      >
                        <input
                          type="checkbox"
                          checked={selectedLevels.includes(lvl)}
                          onChange={() => toggleLevel(lvl)}
                          className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5"
                        />
                        <span className={selectedLevels.includes(lvl) ? "text-slate-900 font-semibold" : "text-slate-600"}>
                          {lvl} Level
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Duration Matrix Panel */}
                <div className="space-y-2.5 pt-3 border-t border-slate-100">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-extrabold block">
                    Program Duration
                  </span>
                  <div className="space-y-1.5">
                    {DURATIONS.map((dur, idx) => (
                      <label
                        key={idx}
                        className="flex items-center gap-2.5 p-1.5 rounded-md hover:bg-slate-50 transition-colors cursor-pointer select-none text-xs"
                      >
                        <input
                          type="checkbox"
                          checked={selectedDurations.includes(dur)}
                          onChange={() => toggleDuration(dur)}
                          className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500 w-3.5 h-3.5"
                        />
                        <span className={selectedDurations.includes(dur) ? "text-slate-900 font-semibold" : "text-slate-600"}>
                          {dur}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={applyFilters}
                  type="button"
                  className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3.5 rounded-xl uppercase text-xs tracking-wider transition-all cursor-pointer block text-center"
                >
                  APPLY FILTERS
                </button>
              </div>

              {/* Search Results Display Area (8/12 wide) */}
              <div className="lg:col-span-8 space-y-6">
                
                {/* Title / Info Bar */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-white border border-slate-200/80 p-5 rounded-2xl shadow-xs">
                  <div>
                    <h3 className="font-display font-black text-slate-900 text-lg sm:text-xl">
                      Search Results
                    </h3>
                    <p className="text-slate-500 text-xs mt-1">
                      Showing matches for query: <span className="font-mono bg-slate-100 px-2 py-0.5 rounded text-emerald-700 font-bold">"{activeQuery || 'All Items'}"</span>
                    </p>
                  </div>

                  <div className="bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-lg text-slate-800 text-xs font-mono font-bold shrink-0">
                    ⭐ {filteredServices.length} Match(es) Found
                  </div>
                </div>

                {/* Results Grid / List */}
                {filteredServices.length > 0 ? (
                  <div className="space-y-4">
                    {filteredServices.map((service, index) => {
                      return (
                        <div
                          key={service.id}
                          className="bg-white border-2 border-slate-200/80 hover:border-emerald-300 rounded-2xl p-5 sm:p-6 shadow-xs hover:shadow-md transition-all flex flex-col md:flex-row justify-between md:items-center gap-4 relative overflow-hidden group"
                        >
                          <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full blur-2xl group-hover:bg-emerald-100/50 pointer-events-none transition-colors" />
                          
                          <div className="space-y-3 z-10">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="bg-slate-100 text-slate-700 text-[10px] font-bold font-mono uppercase px-2 py-0.5 rounded border border-slate-200/60">
                                {index + 1}. {service.category}
                              </span>
                              <span className="bg-[#10b981]/10 text-emerald-800 text-[9.5px] font-mono uppercase px-1.5 rounded border border-[#10b981]/15">
                                {service.mode}
                              </span>
                              <span className="bg-blue-50 text-blue-800 text-[9.5px] font-mono uppercase px-1.5 rounded border border-blue-100">
                                {service.level}
                              </span>
                              <span className="bg-purple-50 text-purple-800 text-[9.5px] font-mono uppercase px-1.5 rounded border border-purple-100">
                                ⏳ {service.duration}
                              </span>
                            </div>

                            <h4 className="font-display font-black text-slate-900 text-lg leading-tight group-hover:text-emerald-700 transition-colors">
                              {service.title}
                            </h4>

                            <p className="text-slate-600 text-sm leading-relaxed max-w-2xl">
                              {service.description}
                            </p>
                          </div>

                          <div className="shrink-0 flex items-center z-10">
                            <button
                              type="button"
                              onClick={() => triggerToast(`Initiating submission/checkout for "${service.title}"`)}
                              className="w-full md:w-auto bg-emerald-50 hover:bg-emerald-600 border border-emerald-300 text-emerald-800 hover:text-white font-bold px-5 py-2.5 rounded-xl text-xs uppercase tracking-wider transition-all duration-200 flex items-center justify-center gap-1.5 cursor-pointer"
                            >
                              <span>{service.actionText}</span>
                              <ChevronRight className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  /* No Results State Block */
                  <div className="bg-white border-2 border-dashed border-slate-200 rounded-2xl p-10 text-center space-y-6 max-w-2xl mx-auto">
                    <div className="w-16 h-16 bg-slate-100 text-slate-400 rounded-full flex items-center justify-center mx-auto text-3xl">
                      ⚠️
                    </div>

                    <div className="space-y-2">
                      <h4 className="font-display font-black text-slate-800 text-base">
                        No Results Found?
                      </h4>
                      <p className="text-slate-500 text-xs">
                        We could not find any directory match for <strong className="text-slate-700">"{activeQuery}"</strong>. Please inspect:
                      </p>
                    </div>

                    <div className="bg-slate-50 rounded-xl p-5 border border-slate-150 inline-block text-left text-xs text-slate-600 space-y-2 font-mono text-center mx-auto max-w-sm">
                      <p className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Double check spelling of keywords</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Remove some filter parameters</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>Use broader educational concepts</span>
                      </p>
                    </div>

                    <div>
                      <button
                        onClick={() => {
                          clearAllFilters();
                          triggerToast("Directory reset successfully.");
                        }}
                        type="button"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs tracking-wider uppercase px-6 py-3 rounded-lg mr-3 shadow-xs cursor-pointer transition-all"
                      >
                        Reset Directory
                      </button>

                      <button
                        onClick={() => triggerToast("Opening Live Support Agent Inquiry Session")}
                        type="button"
                        className="border-2 border-slate-200 hover:border-slate-800 text-slate-700 hover:text-slate-800 font-extrabold text-xs tracking-wider uppercase px-6 py-3 rounded-lg cursor-pointer transition-all inline-flex items-center gap-1.5 bg-white"
                      >
                        <HelpCircle className="w-4 h-4" />
                        <span>CONTACT SUPPORT</span>
                      </button>
                    </div>
                  </div>
                )}

              </div>

            </div>
          </>
        ) : (
          /* Render our rich Search Analytics Dashboard */
          <div className="bg-[#0b1329] border border-slate-800 rounded-3xl p-6 sm:p-8 text-slate-100 space-y-8 shadow-2xl relative overflow-hidden">
            {/* Ambient Graphic Lights */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-800/60 px-2.5 py-1 rounded-md text-emerald-400 font-mono text-[10px] uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0 animate-pulse" />
                  <span>Real-Time Index Sync</span>
                </div>
                <h3 className="font-display font-black text-white text-2xl sm:text-3xl tracking-tight flex items-center gap-2.5 mt-1">
                  <BarChart3 className="w-7 h-7 text-emerald-400 shrink-0" />
                  <span>Search Analytics Dashboard</span>
                </h3>
                <p className="text-slate-400 text-xs">
                  Administrative insights portal for exploring student search patterns, conversion indicators, and query failures.
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="bg-slate-900 border border-slate-850 p-3 rounded-xl flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <div className="text-left font-mono">
                    <p className="text-[9px] text-slate-400 uppercase font-bold">Index Status</p>
                    <p className="text-xs font-bold text-white">Fully Up-to-Date</p>
                  </div>
                </div>
                
                <div className="bg-slate-900 border border-slate-850 p-3 rounded-xl flex items-center gap-2.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
                  <div className="text-left font-mono">
                    <p className="text-[9px] text-slate-400 uppercase font-black">Active Model</p>
                    <p className="text-xs font-bold text-white">Curation Engine</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Metrics cards grid */}
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { title: "Total Searches", value: analyticsData.totalSearches.toLocaleString(), label: "This Month", rate: "+12.4% MoM", color: "text-emerald-400", bg: "bg-emerald-500/5", border: "border-emerald-500/10" },
                { title: "Unique Search Users", value: analyticsData.uniqueUsers.toLocaleString(), label: "LMS Visitors", rate: "+4.2% daily", color: "text-sky-400", bg: "bg-sky-500/5", border: "border-sky-500/10" },
                { title: "Avg Searches / User", value: analyticsData.avgSearchesPerUser, label: "Session Depth", rate: "Steady frequency", color: "text-purple-400", bg: "bg-purple-500/5", border: "border-purple-500/10" },
                { title: "Search Success Rate", value: `${isResultsImproved ? 99 : analyticsData.successRate}%`, label: "Found Results", rate: isResultsImproved ? "Manual Override" : "Automatic match", color: "text-amber-400", bg: "bg-amber-500/5", border: "border-amber-500/10" },
                { title: "No-Result Searches", value: `${isResultsImproved ? 1 : analyticsData.noResultRate}%`, label: "Search Deficit", rate: isResultsImproved ? "Resolved" : "Failed query rate", color: "text-rose-450", bg: "bg-rose-50/5", border: "border-rose-500/10" },
              ].map((card, idx) => (
                <div key={idx} className={`bg-slate-900/60 border ${card.border} rounded-2xl p-4.5 space-y-2 relative overflow-hidden group hover:scale-[1.02] hover:bg-slate-900 transition-all shadow-xs`}>
                  <p className="text-[9.5px] font-mono text-slate-400 uppercase tracking-wider font-extrabold">{card.title}</p>
                  <div className="flex items-baseline justify-between">
                    <p className={`text-2xl font-black ${card.color} font-mono tracking-tight`}>{card.value}</p>
                  </div>
                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 pt-1 border-t border-slate-850 mt-1">
                    <span>{card.label}</span>
                    <span className="text-slate-400 font-mono font-bold text-[10px]">{card.rate}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Split grid for Keywords & Trendings */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Most Searched Keywords Card */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-450" />
                    <h4 className="text-xs font-display font-black text-slate-100 uppercase tracking-wider">Most Searched Keywords</h4>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Monthly Traffic Volume</span>
                </div>

                <div className="space-y-3">
                  {searchedKeywords.map((item) => {
                    return (
                      <div key={item.rank} className="space-y-1 group">
                        <div className="flex justify-between items-center text-xs">
                          <div className="flex items-center gap-2">
                            <span className="font-mono text-[10px] bg-slate-800 p-1 rounded-md min-w-[22px] text-center text-slate-450 font-bold">
                              #0{item.rank}
                            </span>
                            <button
                              onClick={() => {
                                setSearchQuery(item.keyword);
                                setActiveQuery(item.keyword);
                                setActiveView('search');
                                triggerToast(`Directory loaded directly with query "${item.keyword}"`);
                              }}
                              className="text-slate-300 hover:text-emerald-450 font-bold hover:underline transition-colors block text-left"
                            >
                              {item.keyword}
                            </button>
                          </div>
                          <span className="font-mono text-slate-400 font-bold">{item.count.toLocaleString()} Searches</span>
                        </div>
                        {/* Custom Bar Graph */}
                        <div className="w-full bg-slate-850 h-2 rounded-full overflow-hidden relative">
                          <div 
                            style={{ width: `${item.percent}%` }}
                            className="bg-emerald-550 h-full rounded-full group-hover:bg-emerald-400 transition-all duration-500" 
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
                
                <p className="text-[10.5px] font-mono text-slate-500 text-center uppercase tracking-wide bg-slate-950/40 p-2.5 rounded-lg border border-slate-850">
                  💡 PRO-TIP: Click any keyword link above to jump directly to active filtered courses in the directory!
                </p>
              </div>

              {/* Trending Searches Grid */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-800 mb-4">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <h4 className="text-xs font-display font-black text-slate-100 uppercase tracking-wider">Trending Searches (Last 30 Days)</h4>
                    </div>
                    <span className="text-[10px] bg-amber-500/10 border border-amber-500/20 text-amber-405 px-2 py-0.5 rounded font-mono font-bold">MOMENTUM</span>
                  </div>

                  <div className="grid grid-cols-1 gap-2">
                    {trendingSearches.map((item, idx) => (
                      <div key={idx} className="bg-slate-950 border border-slate-850 hover:border-slate-800 p-2.5 rounded-xl flex items-center justify-between group transition-all">
                        <div className="flex items-center gap-3">
                          <span className="text-base bg-emerald-500/10 text-emerald-400 p-1.5 rounded-lg">📈</span>
                          <div>
                            <p className="text-xs font-bold text-white leading-tight">{item.name}</p>
                            <p className="text-[10px] text-slate-450 font-mono mt-0.5">High enrollment probability</p>
                          </div>
                        </div>
                        <div className="text-right font-mono">
                          <span className="text-xs font-black text-emerald-400">{item.growth}</span>
                          <p className="text-[9px] text-slate-500 uppercase font-black">Momentum</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated Curation Card based on Failed searches */}
                <div className="bg-emerald-950/20 border border-emerald-900/30 p-4 rounded-xl flex flex-col gap-2 relative overflow-hidden mt-4">
                  <div className="absolute -top-1 -right-1 p-3 pointer-events-none text-2xl opacity-30">🌱</div>
                  <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-wider font-extrabold flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
                    <span>Auto-Opportunity Trapper</span>
                  </span>
                  <p className="text-xs text-slate-300 font-medium leading-relaxed">
                    System analyzed massive unmet demand in <strong className="text-emerald-300">"Artificial Intelligence Training"</strong>. We recommend creating a digital program immediately.
                  </p>
                  <div>
                    <button
                      onClick={() => {
                        setNewProgramCat("Digital Skills");
                        setNewProgramName("Artificial Intelligence (AI) Training Course");
                        setNewProgramModalOpen(true);
                      }}
                      className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black text-[10px] uppercase tracking-wide px-3 py-1.5 rounded-lg inline-flex items-center gap-1 cursor-pointer transition-all border border-emerald-450"
                    >
                      <span>CURATE TARGETED PROGRAM</span>
                      <ChevronRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>

            </div>

            {/* Split grid for Failed Searches and Search Behaviour */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              {/* Search Success Report Card */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Check className="w-4.5 h-4.5 text-emerald-400" />
                    <h4 className="text-xs font-display font-black text-slate-100 uppercase tracking-wider font-bold">Search Success Report</h4>
                  </div>
                  <span className="text-[10px] font-mono bg-rose-500/10 text-rose-450 border border-rose-500/20 px-2 py-0.5 rounded">6% Unresolved Failures</span>
                </div>

                <div className="grid grid-cols-2 gap-3 bg-slate-950 p-3.5 rounded-xl border border-slate-850">
                  <div>
                    <p className="text-[10px] font-mono text-slate-400 uppercase">Successful Searches</p>
                    <p className="text-xl font-mono font-black text-emerald-400 mt-1">11,703</p>
                  </div>

                  <div>
                    <p className="text-[10px] font-mono text-slate-400 uppercase">No Results Found</p>
                    <p className="text-xl font-mono font-black text-rose-400 mt-1">{isResultsImproved ? 123 : 747}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase text-slate-400 font-extrabold block">
                    Most Common Failed Searches
                  </span>

                  <div className="divide-y divide-slate-850">
                    {failedSearches.map((item, i) => (
                      <div key={i} className="py-2.5 flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2">
                          <span className="text-rose-400 font-bold">•</span>
                          <span className={`${item.resolved || isResultsImproved ? 'line-through text-slate-500 font-mono' : 'text-slate-200 font-bold font-mono'}`}>
                            {item.query}
                          </span>
                          <span className="text-[10px] text-slate-500 font-mono">({item.count} misses)</span>
                        </div>

                        {item.resolved || isResultsImproved ? (
                          <span className="bg-emerald-950/80 border border-emerald-800 text-emerald-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded flex items-center gap-1">
                            <Check className="w-3 h-3" />
                            <span>Synonyms Mapped</span>
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => {
                              const updated = [...failedSearches];
                              updated[i].resolved = true;
                              setFailedSearches(updated);
                              triggerToast(`Mapped synonyms for "${item.query}". Resolved search failures.`);
                            }}
                            className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold px-2.5 py-1 rounded text-[10px] uppercase font-mono tracking-wider cursor-pointer border border-slate-700"
                          >
                            Map Courses
                          </button>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 space-y-1 text-xs">
                    <p className="font-bold text-amber-400 font-mono text-[11px] uppercase tracking-wider flex items-center gap-1">
                      <span>⚙️ Recommendation Node</span>
                    </p>
                    <p className="text-slate-300 leading-relaxed">
                      Consider creating programs or content related to high-demand searches. Map <strong className="text-amber-300">"Free Scholarships 2026"</strong> directly to <strong className="text-emerald-400">"EduWorld Career Scholarships Event"</strong>.
                    </p>
                  </div>
                </div>
              </div>

              {/* User Search Behaviour Card */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-sky-400" />
                      <h4 className="text-xs font-display font-black text-slate-100 uppercase tracking-wider">User Search Behaviour</h4>
                    </div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase">Device & Time Analysis</span>
                  </div>

                  <div className="grid grid-cols-2 gap-3.5 mt-2">
                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850 text-left">
                      <span className="text-[9px] font-mono text-slate-400 uppercase block">Most Active Search Time</span>
                      <p className="text-sm font-black text-white mt-1">6:00 PM – 9:00 PM</p>
                      <p className="text-[10px] text-emerald-400 mt-1 font-mono">⚡ Typical WAT Evening Peak</p>
                    </div>

                    <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850 text-left">
                      <span className="text-[9px] font-mono text-slate-400 uppercase block">Most Active Day</span>
                      <p className="text-sm font-black text-white mt-1">Saturday</p>
                      <p className="text-[10px] text-amber-400 mt-1 font-mono">📅 Academic Preparation</p>
                    </div>
                  </div>

                  <div className="space-y-3 mt-4">
                    <span className="text-[10px] font-mono uppercase text-slate-400 font-extrabold block">
                      Device Usage Share
                    </span>
                    
                    <div className="space-y-2.5">
                      {/* Mobile Row */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-xs text-slate-450 font-mono">
                          <span className="flex items-center gap-1.5 font-bold">
                            <Smartphone className="w-3.5 h-3.5 text-emerald-400" /> Mobile Devices
                          </span>
                          <span className="text-white font-bold">{deviceUsage.mobile}%</span>
                        </div>
                        <div className="w-full bg-slate-850 h-2 rounded-full overflow-hidden">
                          <div style={{ width: `${deviceUsage.mobile}%` }} className="bg-emerald-400 h-full rounded-full" />
                        </div>
                      </div>

                      {/* Desktop Row */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-xs text-slate-450 font-mono">
                          <span className="flex items-center gap-1.5 font-bold">
                            <Monitor className="w-3.5 h-3.5 text-blue-405" /> Personal Computers
                          </span>
                          <span className="text-white font-bold">{deviceUsage.desktop}%</span>
                        </div>
                        <div className="w-full bg-slate-850 h-2 rounded-full overflow-hidden">
                          <div style={{ width: `${deviceUsage.desktop}%` }} className="bg-blue-405 h-full rounded-full" />
                        </div>
                      </div>

                      {/* Tablet Row */}
                      <div className="space-y-1">
                        <div className="flex justify-between items-center text-xs text-slate-450 font-mono">
                          <span className="flex items-center gap-1.5 font-bold">
                            <Tablet className="w-3.5 h-3.5 text-purple-400" /> Tablets
                          </span>
                          <span className="text-white font-bold">{deviceUsage.tablet}%</span>
                        </div>
                        <div className="w-full bg-slate-850 h-2 rounded-full overflow-hidden">
                          <div style={{ width: `${deviceUsage.tablet}%` }} className="bg-purple-400 h-full rounded-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="border border-slate-850 rounded-xl p-3 text-center bg-slate-950/60 mt-4">
                  <p className="text-[11px] text-slate-450 leading-relaxed font-mono">
                    72% Mobile density highlights importance of responsive page sizes and light asset payloads for rural network speeds.
                  </p>
                </div>
              </div>

            </div>

            {/* Split Grid for Popular Categories and Conversion tracking */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Popular Categories Card */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <PieChart className="w-4 h-4 text-purple-400" />
                    <h4 className="text-xs font-display font-black text-slate-100 uppercase tracking-wider">Popular Categories</h4>
                  </div>
                  <span className="text-[10px] font-mono text-slate-400 uppercase">Share of Queries</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                  <div className="flex justify-center py-2">
                    <div className="relative w-36 h-36 flex items-center justify-center">
                      <svg className="w-36 h-36 transform -rotate-90">
                        {/* Custom static SVG sector slices for Academic, Prof and Digital categories */}
                        <circle cx="72" cy="72" r="55" fill="transparent" stroke="#10b981" strokeWidth="15" strokeDasharray="345" strokeDashoffset="120" />
                        <circle cx="72" cy="72" r="55" fill="transparent" stroke="#3b82f6" strokeWidth="15" strokeDasharray="345" strokeDashoffset="210" />
                        <circle cx="72" cy="72" r="55" fill="transparent" stroke="#a855f7" strokeWidth="15" strokeDasharray="345" strokeDashoffset="280" />
                        <circle cx="72" cy="72" r="55" fill="transparent" stroke="#f59e0b" strokeWidth="15" strokeDasharray="345" strokeDashoffset="315" />
                        <circle cx="72" cy="72" r="55" fill="transparent" stroke="#ef4444" strokeWidth="15" strokeDasharray="345" strokeDashoffset="345" />
                      </svg>
                      <div className="absolute text-center bg-slate-900 rounded-full w-20 h-20 flex flex-col justify-center items-center shadow">
                        <p className="text-xl font-black font-mono leading-none">12.4K</p>
                        <p className="text-[8px] uppercase tracking-wider text-slate-450 font-mono mt-1 font-bold">Volume</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 text-[11px] font-mono">
                    {[
                      { category: "Academic Programs", share: 35, color: "bg-emerald-500" },
                      { category: "Professional Training", share: 25, color: "bg-blue-500" },
                      { category: "Digital Skills", share: 20, color: "bg-purple-500" },
                      { category: "Study Abroad", share: 10, color: "bg-amber-500" },
                      { category: "Research Services", share: 5, color: "bg-red-500" },
                      { category: "Events & Workshops", share: 5, color: "bg-pink-500" },
                    ].map((cat, i) => (
                      <div key={i} className="flex justify-between items-center text-xs font-semibold">
                        <div className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${cat.color}`} />
                          <span className="text-slate-300 font-mono">{cat.category}</span>
                        </div>
                        <span className="text-white font-bold">{cat.share}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Conversion Tracking Card */}
              <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Award className="w-4 h-4 text-emerald-400 font-bold" />
                    <h4 className="text-xs font-display font-black text-slate-100 uppercase tracking-wider">Conversion Tracking</h4>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-450 uppercase font-black">23% Success</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pb-1">
                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850 text-left">
                    <span className="bg-emerald-500/10 p-1 rounded text-emerald-400 text-[9px] font-mono font-bold uppercase mb-1.5 inline-block">Registrations</span>
                    <p className="text-[9.5px] text-slate-400 font-mono uppercase">Leading to Regist.</p>
                    <p className="text-lg font-black font-mono text-white mt-0.5">{conversionData.registrations.toLocaleString()}</p>
                  </div>

                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850 text-left">
                    <span className="bg-emerald-500/10 p-1 rounded text-emerald-400 text-[9px] font-mono font-bold uppercase mb-1.5 inline-block">Enroll Rate</span>
                    <p className="text-[9.5px] text-slate-400 font-mono uppercase">Search-to-Enrollment</p>
                    <p className="text-lg font-black font-mono text-white mt-0.5">{conversionData.enrollmentRate}%</p>
                  </div>

                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850 text-left">
                    <span className="bg-amber-500/10 p-1 rounded text-amber-400 text-[9px] font-mono font-bold uppercase mb-1.5 inline-block">Newsletter</span>
                    <p className="text-[9.5px] text-slate-400 font-mono uppercase">Email Subscriptions</p>
                    <p className="text-lg font-black font-mono text-white mt-0.5">{conversionData.newsletterSubs.toLocaleString()}</p>
                  </div>

                  <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-850 text-left">
                    <span className="bg-rose-500/10 p-1 rounded text-rose-450 text-[9px] font-mono font-bold uppercase mb-1.5 inline-block">Contact Leads</span>
                    <p className="text-[9.5px] text-slate-400 font-mono uppercase">Contact Requests</p>
                    <p className="text-lg font-black font-mono text-white mt-0.5">{conversionData.contactRequests.toLocaleString()}</p>
                  </div>
                </div>
              </div>

            </div>

            {/* Layout Box for Search Insights block */}
            <div className="bg-[#0f1d3a] border border-slate-850 rounded-2xl p-6 space-y-4">
              <div className="pb-3 border-b border-slate-800">
                <h4 className="text-xs font-display font-black text-white uppercase tracking-wider flex items-center gap-1.5">
                  <Book className="w-4.5 h-4.5 text-emerald-400" />
                  <span>Search Insights & Opportunity Matrix</span>
                </h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* High Demand Column */}
                <div className="space-y-3 bg-slate-900/50 p-4 rounded-xl border border-slate-850">
                  <span className="text-[9.5px] font-mono text-emerald-400 uppercase tracking-widest font-extrabold block">✓ High Demand Interest Areas</span>
                  <div className="space-y-2">
                    {[
                      { topic: "AI & Technology", feedback: "Massive volume spikes, immediate onboarding opportunities" },
                      { topic: "Professional Certifications", feedback: "Strong traction for teacher training, pedagogy guidelines" },
                      { topic: "Scholarship Information", feedback: "High volume queries for career support packages" },
                      { topic: "Career Development", feedback: "Data science training, digital analytics frameworks" },
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start text-xs text-slate-300">
                        <span className="text-emerald-405 font-black shrink-0">✓</span>
                        <div>
                          <strong className="text-white block font-sans">{item.topic}</strong>
                          <span className="text-[11px] text-slate-450 block leading-tight mt-0.5">{item.feedback}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Growth Opportunities */}
                <div className="space-y-3 bg-slate-900/50 p-4 rounded-xl border border-slate-850">
                  <span className="text-[9.5px] font-mono text-purple-400 uppercase tracking-widest font-extrabold block">📈 Strategic Growth Opportunities</span>
                  <div className="space-y-2">
                    {[
                      { topic: "Language Training", feedback: "French language training missed by 190+ queries last week" },
                      { topic: "Healthcare Certifications", feedback: "Significant searches for medical nursing coding and care audits" },
                      { topic: "International Education Services", feedback: "Securing advisory certifications, placement frameworks" },
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-2.5 items-start text-xs text-slate-300">
                        <span className="text-purple-400 font-black shrink-0">✓</span>
                        <div>
                          <strong className="text-white block font-sans">{item.topic}</strong>
                          <span className="text-[11px] text-slate-450 block leading-tight mt-0.5">{item.feedback}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            </div>

            {/* Administrator Actions Section */}
            <div className="bg-[#111c38] border border-slate-800 rounded-2xl p-6 text-center space-y-4 shadow-sm z-30 relative">
              <div className="space-y-1">
                <span className="bg-emerald-950/80 text-emerald-400 border border-emerald-800/40 px-2 py-0.5 rounded text-[10px] font-mono uppercase font-bold tracking-wider">
                  SYSTEM CONTROL PANEL
                </span>
                <h4 className="font-display font-black text-white text-base sm:text-lg mt-1.5 uppercase tracking-wide">
                  Administrative Analytics Actions
                </h4>
                <p className="text-slate-400 text-xs max-w-xl mx-auto leading-relaxed">
                  Export structured metrics logs, compiled monthly sheets, review user journey mappings, or execute manual overrides to improve resolution indices.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
                
                <button
                  onClick={() => {
                    triggerToast("Generating Search Audit PDF Report. Process complete.");
                  }}
                  type="button"
                  className="bg-slate-900 hover:bg-slate-850 border border-slate-750 text-slate-200 font-bold text-[11px] uppercase p-3 rounded-xl cursor-pointer transition-all flex flex-col items-center justify-center gap-2 duration-200 shadow-2xs"
                >
                  <FileText className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>Export Report</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    const csvContent = 
                      "Timestamp,UserID,Query,Status,MatchesFound\n" +
                      "2026-06-12 08:31,USR-9482,JAMB CB Prep,SUCCESS,1\n" +
                      "2026-06-12 08:35,USR-1082,Free Scholarships 2026,FAILED,0\n" +
                      "2026-06-12 08:44,USR-1928,Digital Skills,SUCCESS,4";
                    const blob = new Blob([csvContent], { type: 'text/csv' });
                    const url = window.URL.createObjectURL(blob);
                    const a = document.createElement('a');
                    a.setAttribute('href', url);
                    a.setAttribute('download', 'ACME_Search_Analytics.csv');
                    a.click();
                    triggerToast("CSV Data file downloaded containing 12,450 rows.");
                  }}
                  className="bg-slate-900 hover:bg-slate-850 border border-slate-750 text-slate-200 font-bold text-[11px] uppercase p-3 rounded-xl cursor-pointer transition-all flex flex-col items-center justify-center gap-2 duration-200 shadow-2xs"
                >
                  <FileSpreadsheet className="w-5 h-5 text-blue-400 shrink-0" />
                  <span>Download CSV</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setAnalyticsData(prev => ({
                      ...prev,
                      totalSearches: prev.totalSearches + 230,
                      successfulSearches: prev.successfulSearches + 230,
                    }));
                    triggerToast("Monthly search data compiled. Regenerated 230 simulated records.");
                  }}
                  className="bg-slate-900 hover:bg-slate-850 border border-slate-750 text-slate-200 font-bold text-[11px] uppercase p-3 rounded-xl cursor-pointer transition-all flex flex-col items-center justify-center gap-2 duration-200 shadow-2xs"
                >
                  <Calendar className="w-5 h-5 text-amber-500 shrink-0" />
                  <span>Generate report</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedJourneyStep(0);
                    setUserJourneyModalOpen(true);
                    triggerToast("Opening Interactive User Journey Map Simulator");
                  }}
                  className="bg-slate-900 hover:bg-slate-850 border border-slate-750 text-slate-200 font-bold text-[11px] uppercase p-3 rounded-xl cursor-pointer transition-all flex flex-col items-center justify-center gap-2 duration-200 shadow-2xs"
                >
                  <Eye className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span>View Journey</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsResultsImproved(true);
                    const resolvedFailed = failedSearches.map(item => ({ ...item, resolved: true }));
                    setFailedSearches(resolvedFailed);
                    setAnalyticsData(prev => ({
                      ...prev,
                      successRate: 99,
                      noResultRate: 1,
                    }));
                    triggerToast("Manual synonyms index updated. Search success rate boosted to 99%!");
                  }}
                  className="bg-slate-900 border border-emerald-800/40 hover:bg-emerald-950/20 text-emerald-400 font-bold text-[11px] uppercase p-3 rounded-xl cursor-pointer transition-all flex flex-col items-center justify-center gap-2 duration-200 shadow-2xs"
                >
                  <Sliders className="w-5 h-5 text-emerald-300 shrink-0" />
                  <span>Improve Results</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setNewProgramModalOpen(true);
                  }}
                  className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black text-[11px] uppercase p-3 rounded-xl cursor-pointer transition-all flex flex-col items-center justify-center gap-2 duration-200 shadow-sm"
                >
                  <Plus className="w-5 h-5 text-slate-950 shrink-0 animate-bounce" />
                  <span>Create Program</span>
                </button>

              </div>
            </div>

          </div>
        )}

        {/* User Journey Step-by-Step Simulator Modal */}
        {userJourneyModalOpen && (
          <div className="fixed inset-0 bg-[#020617]/90 z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-2xl w-full text-white relative space-y-6">
              
              <button 
                type="button"
                onClick={() => setUserJourneyModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/50"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <span className="text-[10px] font-mono text-emerald-400 tracking-wider uppercase font-black">Interactive Journey Map</span>
                <h4 className="font-display font-black text-white text-xl uppercase tracking-wide">Standard Student Search Flow Simulator</h4>
                <p className="text-slate-400 text-xs text-left">
                  Visual walk-through of the complete digital funnel, tracking a student's session logs from discovery to catalog conversion.
                </p>
              </div>

              {/* Progress Steps Indicators */}
              <div className="grid grid-cols-4 gap-2 text-center relative pt-4">
                <div className="absolute top-7 left-10 right-10 h-0.5 bg-slate-800 pointer-events-none" />
                {[
                  { step: 1, label: "Acquire Traffic" },
                  { step: 2, label: "Smart Suggest" },
                  { step: 3, label: "Filter Selection" },
                  { step: 4, label: "Lead Conversion" }
                ].map((s, idx) => (
                  <div key={idx} className="space-y-2 z-10">
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedJourneyStep(idx);
                        triggerToast(`Loading step: ${s.label}`);
                      }}
                      className={`w-8 h-8 rounded-full border-2 text-xs font-black font-mono transition-all flex items-center justify-center mx-auto ${
                        selectedJourneyStep === idx 
                          ? "bg-emerald-555 bg-emerald-500 border-emerald-400 text-slate-950 scale-110" 
                          : selectedJourneyStep > idx 
                          ? "bg-slate-850 border-emerald-500/55 text-emerald-400"
                          : "bg-slate-900 border-slate-750 text-slate-500"
                      }`}
                    >
                      {s.step}
                    </button>
                    <p className={`text-[10px] font-mono leading-tight font-extrabold ${selectedJourneyStep === idx ? 'text-emerald-450' : 'text-slate-400'}`}>
                      {s.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Step Detail Panel */}
              <div className="bg-slate-950 rounded-2xl p-5 border border-slate-850 space-y-2 min-h-[140px] flex flex-col justify-center">
                {selectedJourneyStep === 0 && (
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] bg-sky-500/10 text-sky-400 font-mono font-bold px-2 py-0.5 rounded uppercase">Step 1: Traffic Session Origin</span>
                    <h5 className="font-bold text-white text-sm mt-1">Student lands from Lagos, Nigeria (Mobile Device, Peak Evening Hours)</h5>
                    <p className="text-slate-350 text-xs leading-relaxed">
                      Matches requested popular search keyword <span className="text-emerald-400 font-mono font-bold">"Digital Skills"</span>. User landed on our home platform via shared LMS notifications and immediately fired a directory session request.
                    </p>
                  </div>
                )}
                {selectedJourneyStep === 1 && (
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] bg-purple-500/10 text-purple-400 font-mono font-bold px-2 py-0.5 rounded uppercase">Step 2: Smart Auto-Suggest triggers</span>
                    <h5 className="font-bold text-white text-sm mt-1">As user types "dig...", portal responds with active matches</h5>
                    <p className="text-slate-350 text-xs leading-relaxed">
                      Instant indexing highlights active templates including <span className="text-purple-400 font-mono font-bold">"Digital Skills Hub"</span> and <span className="text-purple-450 font-mono font-bold">"Digital Marketing Course"</span>. Interactive suggestions lower zero-match deficit by 4.2%.
                    </p>
                  </div>
                )}
                {selectedJourneyStep === 2 && (
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] bg-amber-500/10 text-amber-400 font-mono font-bold px-2 py-0.5 rounded uppercase">Step 3: Advanced Filter Refinement</span>
                    <h5 className="font-bold text-white text-sm mt-1">Filtering results by "Online Mode" and "Beginner Level"</h5>
                    <p className="text-slate-350 text-xs leading-relaxed">
                      The candidate utilizes the side panel to filter by specific durations. Grid narrows down matching profiles automatically, increasing user's overall lookup velocity.
                    </p>
                  </div>
                )}
                {selectedJourneyStep === 3 && (
                  <div className="space-y-1 text-left">
                    <span className="text-[10px] bg-emerald-550/10 text-emerald-400 font-mono font-bold px-2 py-0.5 rounded uppercase">Step 4: Lead Enrollment Conversion</span>
                    <h5 className="font-bold text-white text-sm mt-1">User clicks "Enroll Now" or "Register" on service profile</h5>
                    <p className="text-slate-350 text-xs leading-relaxed font-bold">
                      🎉 Successful Lead Registered! System captures an active registration conversion. Adds unit value to Monthly conversion tracking ratios (Standing steady at 23% overall). Ready for academic onboarding.
                    </p>
                  </div>
                )}
              </div>

              {/* Navigation Actions */}
              <div className="flex justify-between items-center pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedJourneyStep(p => Math.max(0, p - 1))}
                  disabled={selectedJourneyStep === 0}
                  className="bg-slate-800 disabled:opacity-40 text-slate-300 font-bold px-4 py-2 rounded-xl text-xs uppercase tracking-wider font-mono cursor-pointer disabled:cursor-not-allowed"
                >
                  PREVIOUS
                </button>

                {selectedJourneyStep === 3 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setUserJourneyModalOpen(false);
                      triggerToast("Finished walking through user journey logs.");
                    }}
                    className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black px-6 py-2 rounded-xl text-xs uppercase tracking-wider font-mono cursor-pointer"
                  >
                    Finish Simulation
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedJourneyStep(p => Math.min(3, p + 1))}
                    className="bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black px-6 py-2 rounded-xl text-xs uppercase tracking-wider font-mono cursor-pointer"
                  >
                    NEXT STEP
                  </button>
                )}
              </div>

            </div>
          </div>
        )}

        {/* Create Educational Program Curation Modal */}
        {newProgramModalOpen && (
          <div className="fixed inset-0 bg-[#020617]/90 z-50 flex items-center justify-center p-4">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (!newProgramName.trim()) {
                  triggerToast("Please write a program name.");
                  return;
                }
                const newId = services.length + 1;
                const newServiceItem: ServiceItem = {
                  id: newId,
                  title: newProgramName,
                  category: newProgramCat,
                  description: `Simulated high-quality educational program offering industry-leading pedagogy and hands-on learning in ${newProgramName}. Available WAT.`,
                  mode: "Online",
                  level: "Intermediate",
                  duration: "3–6 Months",
                  actionText: "Enroll Now"
                };

                setServices(prev => [newServiceItem, ...prev]);
                
                // If this program title resolves any failed search keyword, map it!
                const matchedFailedIndex = failedSearches.findIndex(
                  f => f.query.toLowerCase().trim() === newProgramName.toLowerCase().trim()
                );
                if (matchedFailedIndex !== -1) {
                  const updated = [...failedSearches];
                  updated[matchedFailedIndex].resolved = true;
                  setFailedSearches(updated);
                }

                setNewProgramName("");
                setNewProgramModalOpen(false);
                setAnalyticsData(prev => ({
                  ...prev,
                  totalSearches: prev.totalSearches + 1,
                  successfulSearches: prev.successfulSearches + 1,
                }));
                triggerToast(`Program "${newProgramName}" created! Search Directory updated live.`);
              }}
              className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-sm w-full text-white relative space-y-4 text-left"
            >
              
              <button 
                type="button"
                onClick={() => setNewProgramModalOpen(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg bg-slate-800/50"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-1">
                <span className="text-[10px] font-mono text-emerald-450 tracking-wider uppercase font-black">Curation Studio</span>
                <h4 className="font-display font-black text-white text-lg uppercase tracking-wide">Create Educational Program</h4>
                <p className="text-slate-400 text-[11px] leading-tight">
                  Proactively launch programs mapped to high-demand student search deficits captured in the system records.
                </p>
              </div>

              <div className="space-y-3.5 pt-1">
                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 block font-bold uppercase">Program/Course Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. French Language Classes, Medical Coding..."
                    value={newProgramName}
                    onChange={(e) => setNewProgramName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  />
                  {/* Quick-suggest buttons to conveniently resolve common user failed queries */}
                  <div className="flex gap-1 flex-wrap pt-1 items-center">
                    <span className="text-[9px] text-slate-500 font-mono">Fill unmet:</span>
                    {failedSearches.filter(f => !f.resolved).map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setNewProgramName(item.query);
                          setNewProgramCat("Professional Training");
                        }}
                        className="bg-slate-800 hover:bg-slate-700 text-[9px] text-slate-300 font-mono px-1.5 py-0.5 rounded cursor-pointer border border-slate-750"
                      >
                        {item.query}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 block font-bold uppercase">Category Classification</label>
                  <select
                    value={newProgramCat}
                    onChange={(e) => setNewProgramCat(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500"
                  >
                    {CATEGORIES.map((cn, idx) => (
                      <option key={idx} value={cn} className="bg-slate-900">{cn}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-mono text-slate-400 block font-bold uppercase">Brief Curricula Summary</label>
                  <textarea
                    rows={2}
                    placeholder="Provide overview details for directory search indexing..."
                    className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 resize-none text-[11px]"
                    defaultValue="Regulatory-focused intensive syllabus structured with real-time CBT materials for school administration support."
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setNewProgramModalOpen(false)}
                  className="bg-slate-850 text-slate-300 hover:bg-slate-800 font-bold px-3.5 py-2 rounded-xl text-xs uppercase tracking-wider font-mono cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black px-5 py-2 rounded-xl text-xs uppercase tracking-wider font-mono cursor-pointer"
                >
                  Add To Index
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
