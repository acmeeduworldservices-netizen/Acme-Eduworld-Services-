/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import VideoPlayer from './VideoPlayer';
import { 
  Star, 
  Quote, 
  Award, 
  Globe, 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  X, 
  Tv, 
  Film, 
  Check, 
  Layers,
  Maximize,
  Minimize
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface TestimonialItem {
  id: number;
  name: string;
  location: string;
  flag: string;
  feedback: string;
  role: string;
  avatar?: string;
}

interface VideoTestimonial {
  id: number;
  name: string;
  role: string;
  location: string;
  flag: string;
  cohort: string;
  videoUrl: string;
  duration: string;
  summary: string;
  themeColor?: string;
  transcript: { time: number; text: string }[];
}

export default function Testimonials() {
  const [activeTab, setActiveTab] = useState<'text' | 'video'>('text');
  const [selectedVideo, setSelectedVideo] = useState<VideoTestimonial | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [customUrl, setCustomUrl] = useState('');
  const [isTheaterFocus, setIsTheaterFocus] = useState(false);
  const [autoplayEnabled, setAutoplayEnabled] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('acme-autoplay-testimonials');
      return saved !== null ? JSON.parse(saved) : true;
    }
    return true;
  });

  const toggleAutoplay = () => {
    const nextVal = !autoplayEnabled;
    setAutoplayEnabled(nextVal);
    if (typeof window !== 'undefined') {
      localStorage.setItem('acme-autoplay-testimonials', JSON.stringify(nextVal));
    }
  };

  const videoRef = useRef<HTMLVideoElement>(null);

  const testimonials: TestimonialItem[] = [
    {
      id: 1,
      name: "Adeola Akinyemi",
      location: "Lagos, Nigeria",
      flag: "🇳🇬",
      role: "Parent of Pre-University Candidate",
      avatar: "/src/assets/images/parent_testimonial_1781256013138.jpg",
      feedback: "ACME EduWorld Services played a significant role in my son's academic improvement. The tutors were knowledgeable, dedicated, and genuinely interested in his success. Within a few months, his confidence and performance in Mathematics and English improved remarkably."
    },
    {
      id: 2,
      name: "Chinedu Okafor",
      location: "Abuja, Nigeria",
      flag: "🇳🇬",
      role: "Senior Secondary Educator",
      avatar: "/src/assets/images/educator_testimonial_1781256027122.jpg",
      feedback: "The teacher training workshop organized by ACME EduWorld Services transformed the way I approach teaching. The practical strategies and modern educational techniques I learned have helped me become a more effective educator and improved student engagement in my classroom."
    },
    {
      id: 3,
      name: "Sarah Thompson",
      location: "Toronto, Canada",
      flag: "🇨🇦",
      role: "Educational Consultant",
      avatar: "/src/assets/images/consultant_testimonial_1781256039625.jpg",
      feedback: "I was impressed by the professionalism and quality of educational support provided by ACME EduWorld Services. Their academic coaching and career guidance programs helped students develop critical thinking, leadership skills, and a clearer vision for their future."
    },
    {
      id: 4,
      name: "Michael Anderson",
      location: "Houston, Texas, USA",
      flag: "🇺🇸",
      role: "Institutional Partner",
      avatar: "/src/assets/images/partner_testimonial_1781256052791.jpg",
      feedback: "ACME EduWorld Services demonstrates a strong commitment to educational excellence. Their innovative learning approach, skilled instructors, and focus on student development make them a valuable partner in preparing learners for academic and professional success."
    }
  ];

  const videoTestimonials: VideoTestimonial[] = [
    {
      id: 1,
      name: "Sophia Martinez",
      role: "Pre-University STEM Intern",
      location: "Lagos Hub",
      flag: "🇳🇬",
      cohort: "STEM Innovation Initiative",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
      duration: "0:15m HD Stream",
      summary: "Through experimental labs and peer-driven activities, my pathway with ACME to top global STEM academies became seamless.",
      themeColor: "from-blue-500 to-emerald-500",
      transcript: [
        { time: 0, text: "[Introductory Music] Building the future with robotics & adaptive intelligence." },
        { time: 5, text: "Before I joined ACME EduWorld, my understanding of robotics was purely theoretical." },
        { time: 10, text: "But the interactive STEM curriculum here put the actual tools of the future right into my hands." },
        { time: 12, text: "Now, I am fully equipped to lead and design advanced hardware solutions." }
      ]
    },
    {
      id: 2,
      name: "Daniel Ochieng",
      role: "Corporate Executive Alumnus",
      location: "Nairobi Hub",
      flag: "🇰🇪",
      cohort: "Global Leadership Masterclass",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
      duration: "0:15m HD Stream",
      summary: "The networking and pragmatic frameworks delivered by ACME consultants reshaped how I structure enterprise risk.",
      themeColor: "from-amber-500 to-red-500",
      transcript: [
        { time: 0, text: "[Ambient office environment sound]" },
        { time: 4, text: "Leading a complex team across East Africa requires more than standard management." },
        { time: 8, text: "ACME's Corporate Leadership program transformed my entire strategic psychology." },
        { time: 12, text: "The frameworks are highly practical, immediate, and universally effective." }
      ]
    },
    {
      id: 3,
      name: "Dr. Elena Rostova",
      role: "Academic Partner",
      location: "London Affiliate",
      flag: "🇬🇧",
      cohort: "International Education Board",
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
      duration: "0:15m HD Stream",
      summary: "Our institutional partnership with ACME represents the gold standard for crossing the gap between developing talents and elite Western universities.",
      themeColor: "from-emerald-500 to-teal-500",
      transcript: [
        { time: 0, text: "[Classical strings playing warmly]" },
        { time: 4, text: "At our university in London, we look for exceptional, curious scholars." },
        { time: 8, text: "The students ACME prepares are simply on another academic tier." },
        { time: 12, text: "They arrive with advanced critical thinking, resilience, and curiosity." }
      ]
    }
  ];

  // Sync state actions
  const togglePlay = () => {
    if (videoRef.current && typeof videoRef.current.play === 'function') {
      try {
        if (isPlaying) {
          videoRef.current.pause();
        } else {
          videoRef.current.play();
        }
        setIsPlaying(!isPlaying);
      } catch (err) {
        console.warn(err);
      }
    } else {
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      try {
        const muting = !isMuted;
        videoRef.current.muted = muting;
        setIsMuted(muting);
      } catch (err) {
        console.warn(err);
      }
    } else {
      setIsMuted(!isMuted);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      try {
        videoRef.current.volume = val;
        if (val === 0) {
          setIsMuted(true);
          videoRef.current.muted = true;
        } else {
          setIsMuted(false);
          videoRef.current.muted = false;
        }
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const handleTimelineChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    setCurrentTime(time);
    if (videoRef.current) {
      try {
        videoRef.current.currentTime = time;
      } catch (err) {
        console.warn(err);
      }
    }
  };

  const handleTranscriptSeek = (time: number) => {
    if (videoRef.current && typeof videoRef.current.play === 'function') {
      try {
        videoRef.current.currentTime = time;
        setCurrentTime(time);
        if (!isPlaying) {
          videoRef.current.play();
          setIsPlaying(true);
        }
      } catch (err) {
        console.warn(err);
      }
    } else {
      // YouTube fallback or other
      setCurrentTime(time);
    }
  };

  // Close player and cleanup
  const handleClosePlayer = () => {
    if (videoRef.current && typeof videoRef.current.pause === 'function') {
      try {
        videoRef.current.pause();
      } catch (err) {
        console.warn(err);
      }
    }
    setSelectedVideo(null);
    setIsPlaying(false);
    setIsTheaterFocus(false);
    setCurrentTime(0);
    setDuration(0);
  };

  // Safe format duration helper
  const formatTime = (secs: number) => {
    const min = Math.floor(secs / 60);
    const sec = Math.floor(secs % 60);
    return `${min}:${sec < 10 ? '0' : ''}${sec}`;
  };

  // Retrieve current active subtitle line index based on elapsed playback time
  const getActiveSubtitleIndex = (subtitles: { time: number; text: string }[]) => {
    let index = 0;
    for (let i = 0; i < subtitles.length; i++) {
      if (currentTime >= subtitles[i].time) {
        index = i;
      }
    }
    return index;
  };

  return (
    <section className="bg-slate-50 py-16 border-t border-b border-slate-200/50" id="testimonials-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="text-[10px] font-mono tracking-widest text-emerald-800 uppercase font-black bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-150">
            Global Educational Impact
          </span>
          <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 mt-3 tracking-tight">
            Trusted by Learners, Parents & Educators
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-relaxed">
            Real testimonies of excellence from our international learning hubs and professional capacity building directories.
          </p>
          <div className="w-12 h-1 bg-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Cinematic Navigation Tabs with Veo Indicator */}
        <div className="flex justify-center mb-12">
          <div className="bg-slate-100 p-1.5 rounded-2xl border border-slate-200 inline-flex shadow-inner">
            <button
              onClick={() => setActiveTab('text')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 cursor-pointer ${
                activeTab === 'text'
                  ? 'bg-white text-slate-900 shadow-sm border border-slate-200/30 font-extrabold'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
              id="tab-feedback-text"
            >
              <Quote className="w-3.5 h-3.5 text-emerald-600" />
              <span>Written Portfolios</span>
            </button>
            <button
              onClick={() => setActiveTab('video')}
              className={`px-4 sm:px-5 py-2.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-2 cursor-pointer relative overflow-hidden ${
                activeTab === 'video'
                  ? 'bg-slate-900 text-white shadow-md border border-slate-800'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
              id="tab-feedback-video"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse shrink-0" />
              <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 bg-clip-text text-transparent font-extrabold">Veo™ Video Reviews</span>
              <span className="bg-rose-500 text-white text-[8px] font-sans font-black px-1.5 py-0.2 rounded-full animate-bounce shrink-0 scale-95 uppercase tracking-wider">NEW</span>
            </button>
          </div>
        </div>

        {/* Conditional layouts based on active view choices */}
        <AnimatePresence mode="wait">
          {activeTab === 'text' ? (
            <motion.div
              key="text-reviews"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              {/* Key Metric & Closing Vision Panel */}
              <div className="lg:col-span-4 flex flex-col justify-between bg-gradient-to-br from-slate-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
                
                <div className="space-y-6">
                  <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-300 text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full border border-emerald-500/20">
                    <Award className="w-3.5 h-3.5" />
                    <span>Verified Feedback Score</span>
                  </div>
                  
                  <div>
                    <span className="text-5xl font-display font-black tracking-tight text-white block">5.0</span>
                    <div className="flex items-center gap-1.5 mt-2">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} className="w-5 h-5 fill-amber-400 text-amber-400 shrink-0" />
                      ))}
                    </div>
                    <p className="text-slate-400 text-xs mt-2 font-mono">Overall Rating: 5.0 / 5.0 based on program outcomes</p>
                  </div>

                  <div className="border-t border-slate-800 pt-6">
                    <Quote className="w-8 h-8 text-emerald-400 opacity-40 mb-3" />
                    <p className="text-slate-200 text-xs sm:text-sm leading-relaxed font-medium italic">
                      "ACME EduWorld Services continues to empower learners, educators, and institutions through innovative education, professional development, and lifelong learning opportunities."
                    </p>
                  </div>
                </div>

                <div className="mt-8 lg:mt-0 pt-6 border-t border-slate-800 flex items-center gap-2.5 text-slate-400 text-[11px] font-mono">
                  <Globe className="w-4 h-4 text-emerald-400 shrink-0 animate-pulse" />
                  <span>TRANSFORMING REGIONAL PEDAGOGY</span>
                </div>
              </div>

              {/* Testimonial Cards Grid */}
              <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {testimonials.map((test) => (
                  <div 
                    key={test.id}
                    className="bg-white border border-slate-200/80 rounded-2xl p-6 hover:shadow-md hover:border-emerald-500/20 transition-all duration-300 flex flex-col justify-between group relative"
                  >
                    <div className="space-y-4">
                      {/* Rating Stars */}
                      <div className="flex items-center gap-0.5">
                        {[...Array(5)].map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-amber-400 text-amber-400 shrink-0" />
                        ))}
                      </div>

                      {/* Feedback Text */}
                      <p className="text-slate-650 text-xs sm:text-[12.5px] leading-relaxed font-medium font-sans">
                        "{test.feedback}"
                      </p>
                    </div>

                    {/* Profile Meta Area */}
                    <div className="border-t border-slate-100 mt-5 pt-4 flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        {test.avatar ? (
                          <img 
                            src={test.avatar} 
                            alt={test.name}
                            referrerPolicy="no-referrer"
                            className="w-9 h-9 rounded-full object-cover border border-slate-200/60 shadow-2xs shrink-0"
                          />
                        ) : (
                          <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center text-slate-700 text-xs font-bold font-mono border border-slate-200/50 shadow-2xs shrink-0">
                            {test.name.split(' ').map(n => n[0]).join('')}
                          </div>
                        )}
                        <div>
                          <h4 className="font-display font-extrabold text-xs text-slate-900">{test.name}</h4>
                          <p className="text-[10px] text-emerald-700 font-mono font-medium tracking-wide leading-tight mt-0.5">
                            {test.role}
                          </p>
                        </div>
                      </div>
                      
                      {/* Flag and Location Badge */}
                      <span className="inline-flex items-center gap-1 bg-slate-50 border border-slate-200/50 rounded-full px-2 py-0.5 text-[10px] text-slate-500 font-mono">
                        <span>{test.flag}</span>
                        <span className="hidden sm:inline">{test.location.split(',')[0]}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="video-reviews"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="space-y-8"
            >
              {/* Showcase Banner on Veo Integration */}
              <div className="p-6 bg-slate-900 border border-slate-800 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative shadow-lg">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="space-y-2 max-w-2xl">
                  <div className="flex items-center gap-2">
                    <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-mono tracking-widest font-black uppercase px-2 py-0.5 rounded-md">
                      Veo™ Video System
                    </span>
                    <span className="text-slate-500 text-[10px] font-mono">High-Fidelity Gen-AI Review Synthesis</span>
                  </div>
                  <h3 className="font-display font-black text-lg sm:text-xl text-white tracking-tight">
                    Interactive AI-Aided Cohort Spotlights
                  </h3>
                  <p className="text-slate-400 text-xs leading-relaxed max-w-xl">
                    Experience direct video commentary generated in absolute high definition from student feedback logs on Veo. Select an active card to play, track live subtitle synchronization, or click dialogue nodes to seek perfectly!
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 bg-slate-950/60 p-4 border border-slate-800 rounded-2xl shrink-0 w-full md:w-auto">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl text-white shadow-md shadow-emerald-950">
                      <Tv className="w-5 h-5 shrink-0" />
                    </div>
                    <div>
                      <span className="text-[9px] font-mono text-slate-500 block">AVAILABLE MEDIA</span>
                      <span className="text-xs font-mono font-black text-slate-200">3 Video Subtitle Reels</span>
                    </div>
                  </div>
                  
                  {/* Accessibility Switch Toggle */}
                  <div className="border-t sm:border-t-0 sm:border-l border-slate-800/80 pt-3 sm:pt-0 sm:pl-4 flex items-center justify-between gap-4">
                    <div className="text-left">
                      <span className="text-[9px] font-mono text-emerald-400 block font-bold leading-none">PERFORMANCE</span>
                      <span className="text-[10px] text-slate-400 font-medium">Auto-play Video</span>
                    </div>
                    <button
                      type="button"
                      onClick={toggleAutoplay}
                      className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        autoplayEnabled ? 'bg-emerald-500' : 'bg-slate-800'
                      }`}
                      aria-label="Toggle automatic testimonial play"
                      id="veo-autoplay-selector-toggle"
                    >
                      <span
                        className={`pointer-events-none inline-block h-4 w-4 transform rounded-full shadow transition duration-200 ease-in-out ${
                          autoplayEnabled ? 'translate-x-5 bg-white' : 'translate-x-[2px] bg-slate-400'
                        } mt-[1px]`}
                      />
                    </button>
                  </div>
                </div>
              </div>

              {/* Custom YouTube / Video link loader sandbox */}
              <div className="bg-slate-900 border border-slate-850 rounded-3xl p-6 flex flex-col lg:flex-row items-center gap-5 shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
                <div className="flex-1 w-full space-y-1">
                  <span className="text-[9px] font-mono font-bold tracking-widest text-emerald-400 uppercase flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    ACME Cinema Sandbox
                  </span>
                  <h4 className="text-sm font-sans font-black text-white">Load Custom YouTube or Media Link</h4>
                  <p className="text-[11px] text-slate-400 leading-relaxed max-w-xl">
                    Want to view or test another video? Paste any public YouTube link (watch URL, shorts, or embed code) or a direct `.mp4` video URL to instantly open it inside our synchronized play session theater.
                  </p>
                </div>
                <div className="flex w-full lg:w-auto items-center gap-2 z-10">
                  <input 
                    type="text" 
                    placeholder="E.g., https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                    className="flex-1 min-w-0 lg:w-80 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-emerald-500/50 font-mono"
                    onChange={(e) => setCustomUrl(e.target.value)}
                    value={customUrl}
                  />
                  <button 
                    type="button"
                    onClick={() => {
                      if (!customUrl.trim()) return;
                      const tempVideo: VideoTestimonial = {
                        id: 999,
                        name: "Custom Sandboxed Feed Stream",
                        role: "Sandbox View Mode",
                        location: "Interactive Player Engine",
                        flag: "📺",
                        cohort: "Live Custom Link Session",
                        videoUrl: customUrl.trim(),
                        duration: "Live Stream",
                        summary: "Playing user supplied custom video link. Feel free to input any secondary public YouTube URL or direct MP4 streams.",
                        themeColor: "from-slate-500 to-emerald-500",
                        transcript: [
                          { time: 0, text: "[System Online] Successfully initialized interactive playback module." },
                          { time: 5, text: "You can watch any video from YouTube natively in full HD." },
                          { time: 20, text: "Enjoy high fidelity educational streams curated on demand!" }
                        ]
                      };
                      setSelectedVideo(tempVideo);
                    }}
                    className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 border border-emerald-500 text-white rounded-xl text-xs font-bold font-sans uppercase tracking-wider transition-all cursor-pointer select-none active:scale-95"
                  >
                    Play
                  </button>
                </div>
              </div>

              {/* Video Testimonials Thumbnails Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {videoTestimonials.map((vTest) => (
                  <div
                    key={vTest.id}
                    onClick={() => setSelectedVideo(vTest)}
                    className="bg-slate-900 border border-slate-850 rounded-2xl p-5 overflow-hidden hover:border-emerald-500/35 transition-all duration-300 flex flex-col justify-between group cursor-pointer hover:shadow-xl relative"
                  >
                    {/* Animated Play Thumbnail simulation */}
                    <div className="aspect-video w-full rounded-xl bg-slate-950 border border-slate-800 overflow-hidden relative flex items-center justify-center mb-4 block select-none">
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent z-10" />
                      
                      {/* Subdued Abstract Visual Background representing generic Veo-AI streams */}
                      <div className="absolute inset-0 bg-emerald-950/20 opacity-45 group-hover:scale-105 duration-500 transition-transform flex items-center justify-center overflow-hidden">
                        <Film className="w-20 h-20 text-emerald-500/5 animate-spin duration-[60000ms]" />
                      </div>

                      {/* Video timing sticker and label */}
                      <span className="absolute bottom-2.5 right-2.5 z-20 px-2 py-0.5 bg-slate-950/85 border border-slate-800 text-[10px] font-mono text-slate-400 rounded-md">
                        {vTest.duration}
                      </span>

                      {/* Top Category Tag */}
                      <span className="absolute top-2.5 left-2.5 z-20 px-2 py-0.5 bg-emerald-500/15 border border-emerald-500/20 text-[8.5px] font-mono text-emerald-400 font-extrabold uppercase tracking-wider rounded-md">
                        {vTest.cohort}
                      </span>

                      {/* Pulsating play trigger button overlay */}
                      <div className="relative z-20 p-3 rounded-full bg-slate-900/90 border border-slate-750 group-hover:bg-emerald-600 group-hover:border-emerald-500 group-hover:scale-110 text-slate-300 group-hover:text-white transition-all duration-300 shadow-lg">
                        <Play className="w-4 h-4 fill-current ml-0.5" />
                      </div>
                    </div>

                    {/* Brief Synopsis Quote block */}
                    <div className="space-y-3">
                      <p className="text-slate-300 text-xs leading-relaxed font-sans italic font-medium">
                        "{vTest.summary}"
                      </p>

                      {/* Profile Card details */}
                      <div className="border-t border-slate-800/80 pt-3.5 flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400 text-xs font-bold font-mono border border-emerald-500/20">
                            {vTest.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <h4 className="font-display font-extrabold text-xs text-white group-hover:text-emerald-400 transition-colors">{vTest.name}</h4>
                            <p className="text-[9.5px] text-slate-500 font-mono mt-0.5">{vTest.role}</p>
                          </div>
                        </div>

                        <span className="inline-flex items-center gap-1 bg-slate-950 border border-slate-800 rounded-full px-2 py-0.5 text-[10px] text-slate-400 font-mono">
                          <span>{vTest.flag}</span>
                          <span>{vTest.location.split(' ')[0]}</span>
                        </span>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Veo Cinema Player Overlay Modal */}
        <AnimatePresence>
          {selectedVideo && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              
              {/* Blur Overlay Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={handleClosePlayer}
                className="fixed inset-0 bg-slate-950/90 backdrop-blur-md cursor-pointer"
                id="veo-modal-overlay"
              />

              {/* Theater View Panel */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 30 }}
                transition={{ type: "spring", stiffness: 350, damping: 28 }}
                className={`relative w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row transition-all duration-300 ${
                  isTheaterFocus 
                    ? 'max-w-5xl h-[85vh] md:h-[80vh]' 
                    : 'max-w-4xl max-h-[90vh] md:max-h-[80vh]'
                } font-sans`}
                id="veo-cinema-panel"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Control Action Deck (absolute top-right) */}
                <div className="absolute top-4 right-4 flex items-center gap-2 z-30">
                  <button
                    onClick={() => setIsTheaterFocus(!isTheaterFocus)}
                    className="text-slate-400 hover:text-white bg-slate-950/75 hover:bg-slate-900 px-3 py-1.5 rounded-xl transition-all border border-slate-800 cursor-pointer flex items-center gap-1.5 text-xs font-mono select-none"
                    title={isTheaterFocus ? "Exit Distraction-Free Mode" : "Expand to Cinema Focus Mode"}
                  >
                    {isTheaterFocus ? <Minimize className="w-3.5 h-3.5 text-emerald-400" /> : <Maximize className="w-3.5 h-3.5 text-slate-400" />}
                    <span className="hidden sm:inline text-[9px] uppercase font-bold tracking-tight">
                      {isTheaterFocus ? 'Normal View' : 'Cinema Focus'}
                    </span>
                  </button>
                  <button
                    onClick={handleClosePlayer}
                    className="text-slate-400 hover:text-white bg-slate-955 bg-slate-950/75 hover:bg-slate-900 p-1.5 rounded-xl transition-all border border-slate-800 cursor-pointer"
                    aria-label="Close Lightbox"
                    id="veo-close-theater"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {/* Left Side: Cinema Screen Visualizer & Controller Grid (expanded view) */}
                <div className="flex-1 bg-slate-950 flex flex-col overflow-y-auto custom-scrollbar relative border-r border-slate-850 h-full">
                  
                  {/* Container for Video Player */}
                  <div className={`w-full bg-black flex flex-col ${isTheaterFocus ? 'max-h-[55%] md:max-h-[60%] shrink-0' : 'h-full justify-center'}`}>
                    <VideoPlayer
                      key={`testimonial-veo-player-${selectedVideo.id}`}
                      id={`testimonial-veo-player-${selectedVideo.id}`}
                      src={selectedVideo.videoUrl}
                      title={selectedVideo.name}
                      subtitle={`${selectedVideo.role} • ${selectedVideo.cohort}`}
                      autoplay={autoplayEnabled}
                      loop={true}
                      customRef={videoRef}
                      transcript={selectedVideo.transcript}
                      onTimeUpdateCallback={(time) => setCurrentTime(time)}
                    />
                  </div>

                  {/* Focused Expanded View Details Content - Only visible in Cinema/Theater Focus layout */}
                  {isTheaterFocus && (
                    <div className="p-6 sm:p-8 space-y-6 text-left bg-slate-900/95 flex-1 border-t border-slate-850">
                      {/* Avatar Profile Section */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-850">
                        <div className="flex items-center gap-3.5">
                          <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-500/25 flex items-center justify-center text-emerald-400 text-sm font-black font-mono">
                            {selectedVideo.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-display font-black text-xl text-white tracking-tight">
                                {selectedVideo.name}
                              </h3>
                              <span className="text-sm" title={selectedVideo.location}>{selectedVideo.flag}</span>
                            </div>
                            <p className="text-xs text-emerald-400 font-mono mt-0.5">
                              {selectedVideo.role} • <strong className="text-slate-300">{selectedVideo.location}</strong>
                            </p>
                          </div>
                        </div>

                        <div className="text-left sm:text-right font-mono text-[10px] space-y-0.5">
                          <span className="px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-extrabold uppercase rounded-lg">
                            {selectedVideo.cohort}
                          </span>
                          <p className="text-slate-500 pt-1.5">{selectedVideo.duration} • Synchronized</p>
                        </div>
                      </div>

                      {/* Display Blockquote of Testimonial Narrative Story */}
                      <div className="relative">
                        <span className="text-emerald-500/10 font-display text-7xl absolute -top-5 -left-4 select-none pointer-events-none">“</span>
                        <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-semibold italic pl-6 pt-2">
                          {selectedVideo.summary}
                        </p>
                      </div>

                      {/* Unified Inline Horizontal Transcript Seek Bar (focused) */}
                      <div className="space-y-3 pt-2">
                        <h4 className="font-display font-black text-[10px] uppercase text-emerald-400 tracking-wider flex items-center gap-1.5">
                          <Tv className="w-4 h-4 text-emerald-400" />
                          <span>Interactive Dialogue Timeline (Click cues to jump video)</span>
                        </h4>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                          {selectedVideo.transcript.map((line, idx) => {
                            const isActive = getActiveSubtitleIndex(selectedVideo.transcript) === idx;
                            return (
                              <button
                                key={idx}
                                type="button"
                                onClick={() => handleTranscriptSeek(line.time)}
                                className={`text-left p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                                  isActive
                                    ? 'bg-gradient-to-br from-emerald-950/70 to-slate-900 border-emerald-500/40 shadow-md ring-1 ring-emerald-500/20'
                                    : 'bg-slate-950/40 border-slate-850 hover:bg-slate-800 hover:border-slate-800'
                                }`}
                              >
                                <span className={`text-[9px] font-mono block mb-1 ${isActive ? 'text-emerald-400 font-extrabold' : 'text-slate-500'}`}>
                                  🕒 Jump to 0:{line.time < 10 ? '0' : ''}{line.time}s
                                </span>
                                <p className={`text-[11.5px] leading-relaxed ${isActive ? 'text-white font-extrabold' : 'text-slate-400'}`}>
                                  "{line.text}"
                                </p>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                    </div>
                  )}

                </div>

                {/* Right Side: Smart Interactive Subtitle Sync Box (span-5 equivalent) - Hidden in Focus mode */}
                {!isTheaterFocus && (
                  <div className="w-full md:w-80 bg-slate-900 flex flex-col justify-between overflow-hidden md:max-h-full">
                    
                    {/* Console Segment Header */}
                    <div className="p-4 bg-slate-900 border-b border-slate-850 shrink-0 select-none">
                      <div className="flex items-center gap-2 text-amber-400">
                        <Layers className="w-3.5 h-3.5" />
                        <span className="text-[10px] font-mono tracking-widest font-black uppercase">
                          Active Transcript Sync
                        </span>
                      </div>
                      <span className="text-[9.2px] text-slate-500 font-mono block mt-0.5">
                        * Dialogue cues. Click text to seek track video time.
                      </span>
                    </div>

                    {/* Subtitle Cue List Block */}
                    <div className="p-4 sm:p-5 overflow-y-auto flex-1 space-y-4 custom-scrollbar max-h-[30vh] md:max-h-full">
                      {selectedVideo.transcript.map((line, idx) => {
                        const isActive = getActiveSubtitleIndex(selectedVideo.transcript) === idx;
                        return (
                          <div
                            key={idx}
                            onClick={() => handleTranscriptSeek(line.time)}
                            className={`p-3 rounded-xl border transition-all duration-300 cursor-pointer ${
                              isActive
                                ? 'bg-gradient-to-r from-emerald-950/70 to-slate-900 border-emerald-500/35 shadow-sm scale-[1.02]'
                                : 'bg-slate-950/20 border-slate-850 hover:bg-slate-850/40 hover:border-slate-800'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className={`text-[9px] font-mono ${isActive ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}>
                                🕒 Seek to 0:{line.time < 10 ? '0' : ''}{line.time}s
                              </span>
                              {isActive && (
                                <span className="flex h-1.5 w-1.5 relative">
                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-400" />
                                </span>
                              )}
                            </div>
                            <p className={`text-xs leading-relaxed ${isActive ? 'text-white font-extrabold' : 'text-slate-400'}`}>
                              {line.text}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    {/* Quick System Action/Indicator specs foot */}
                    <div className="p-4 bg-slate-950 border-t border-slate-850 shrink-0 flex items-center justify-between text-[9px] font-mono text-slate-500 select-none">
                      <span>SYNCHRONIZER V2.5</span>
                      <span className="text-emerald-500 flex items-center gap-1 font-bold">
                        <Check className="w-3 h-3" />
                        <span>ACCURATE CUES</span>
                      </span>
                    </div>

                  </div>
                )}

              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
