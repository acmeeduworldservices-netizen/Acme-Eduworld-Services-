import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, 
  Search, 
  RefreshCw, 
  Video, 
  Music, 
  Tv, 
  Upload, 
  FileAudio, 
  FileVideo, 
  Sparkles, 
  AlertCircle, 
  Info, 
  CheckCircle,
  HelpCircle,
  Volume2
} from 'lucide-react';
import VideoPlayer from './VideoPlayer';
import AudioPlayer from './AudioPlayer';

interface VideoTrack {
  id: string;
  title: string;
  url: string;
  category: string;
  duration: string;
  instructor: string;
  description: string;
  transcript: { time: number; text: string }[];
}

interface AudioTrack {
  id: string;
  title: string;
  url: string;
  category: string;
  duration: string;
  artist: string;
  description: string;
}

// Highly reliable public-domain / royalty-free HTTP MP4 video files
const PRESET_VIDEOS: VideoTrack[] = [
  {
    id: 'vid-1',
    title: 'ACME CBT Online Prep & Digital Examination Suite - User Guide',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    category: 'Computer-Based Test Guide',
    duration: '0:15',
    instructor: 'Dean Arthur Cole',
    description: 'Learn how to utilize our adaptive exam simulator, access board-compliant WAEC/NECO questions, review granular diagnostic analytics, and generate continuous assessment study plans.',
    transcript: [
      { time: 0, text: 'Welcome to the ACME Computer-Based Test onboarding session.' },
      { time: 4, text: 'Today, we will explore our adaptive diagnostic board engine.' },
      { time: 8, text: 'First, select your target regional board, such as JAMB or WASSCE.' },
      { time: 12, text: 'Our cognitive selector adjusts next-item values on the fly.' }
    ]
  },
  {
    id: 'vid-2',
    title: 'National School Accreditation Standards & Physical Lab Requirements',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    category: 'Accreditation guide',
    duration: '0:14',
    instructor: 'Dr. Evelyn Peters',
    description: 'A deep-dive overview of physical computer room layout rules, workstation density spacing, security protocols, and fire-safety audits mandated by ministry coordinators.',
    transcript: [
      { time: 0, text: 'Academic Accreditation services brings you workstation placement updates.' },
      { time: 4, text: 'We review the physical spaces required by regional inspection boards.' },
      { time: 8, text: 'A digital testing room should boast ergonomic chairs and fire extinguishers.' },
      { time: 12, text: 'For computer labs, ensure workstation margin buffers exceed 1 meter.' }
    ]
  },
  {
    id: 'vid-3',
    title: 'Advisory Portfolios: From West Africa to Global Academic Destinations',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    category: 'Alumni Chronicles',
    duration: '10:53',
    instructor: 'Senior Consultant Isaac Obi',
    description: 'Real testimonials from academic candidates who utilized our advisory services to match with scholarship grants, secure admissions, and study abroad successfully.',
    transcript: [
      { time: 0, text: 'I started my university prep right here inside our high-performance Hub.' },
      { time: 10, text: 'The mentorship matched me with research professionals worldwide.' },
      { time: 25, text: 'Now studying Computer Science at Toronto, representing my community.' },
      { time: 45, text: 'Don’t just study for the test, prepare for global impact.' }
    ]
  }
];

// Highly reliable public-domain / royalty-free HTTP MP3 audio files
const PRESET_AUDIOS: AudioTrack[] = [
  {
    id: 'aud-1',
    title: 'Cognitive Science: Creative Learning Pathways & Exam Psychology',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    category: 'Academic Podcast',
    duration: '6:12',
    artist: 'Professor Margaret Alade (PhD)',
    description: 'An expert audio briefing addressing active recall, spaced repetition cycles, and tactical anxiety reduction techniques before taking major CBT board certifications.'
  },
  {
    id: 'aud-2',
    title: 'Inspirational Study Waves: Alpha Frequency Focus Ambient',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    category: 'Symphony Beats',
    duration: '7:05',
    artist: 'ACME Calm Engine Labs',
    description: 'A customized, continuous instrumental soundscape specifically compiled to sync brains of critical thinkers into maximum retention rhythms and calm focus periods.'
  },
  {
    id: 'aud-3',
    title: 'Elite Mentor Session: Engineering Scholarship Applications Guide',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    category: 'Mentorship Series',
    duration: '5:02',
    artist: 'Engr. Daniel Nwosu (Alumnus)',
    description: 'High-value audio session walking through letter writing, portfolio architecture, and interview prep tactics to secure full undergraduate bursaries.'
  }
];

export default function MediaHub() {
  const [activeTab, setActiveTab] = useState<'video' | 'audio'>('video');
  const [videoSearch, setVideoSearch] = useState<string>('');
  const [audioSearch, setAudioSearch] = useState<string>('');

  const [videoPlaylist, setVideoPlaylist] = useState<VideoTrack[]>(PRESET_VIDEOS);
  const [audioPlaylist, setAudioPlaylist] = useState<AudioTrack[]>(PRESET_AUDIOS);

  const [activeVideo, setActiveVideo] = useState<VideoTrack>(PRESET_VIDEOS[0]);
  const [activeAudio, setActiveAudio] = useState<AudioTrack>(PRESET_AUDIOS[0]);

  // Upload zones
  const [dragActive, setDragActive] = useState<boolean>(false);
  const [uploadFeedback, setUploadFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Filter lists
  const filteredVideos = videoPlaylist.filter(v => 
    v.title.toLowerCase().includes(videoSearch.toLowerCase()) || 
    v.category.toLowerCase().includes(videoSearch.toLowerCase()) || 
    v.instructor.toLowerCase().includes(videoSearch.toLowerCase())
  );

  const filteredAudios = audioPlaylist.filter(a => 
    a.title.toLowerCase().includes(audioSearch.toLowerCase()) || 
    a.category.toLowerCase().includes(audioSearch.toLowerCase()) || 
    a.artist.toLowerCase().includes(audioSearch.toLowerCase())
  );

  // Handle Drag & Drop physical files
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFile = (file: File) => {
    const isMp3 = file.name.endsWith('.mp3') || file.type.includes('audio');
    const isMp4 = file.name.endsWith('.mp4') || file.type.includes('video');

    if (!isMp3 && !isMp4) {
      setUploadFeedback({
        type: 'error',
        message: 'Invalid format! Please browse or drag in either highly compatible MP3 audio or MP4 video files.'
      });
      return;
    }

    // Generate local virtual url
    const blobUrl = URL.createObjectURL(file);
    const formattedSize = (file.size / (1024 * 1024)).toFixed(1);

    if (isMp4) {
      const newVid: VideoTrack = {
        id: `uploaded-vid-${Date.now()}`,
        title: file.name.replace(/\.[^/.]+$/, ""), // strip extension
        url: blobUrl,
        category: 'Custom Local MP4 Video',
        duration: `Size: ${formattedSize} MB`,
        instructor: 'Uploaded User Media',
        description: `Successfully mounted local offline file: "${file.name}" at size ${formattedSize} MB. High-contrast custom playback controller supports seeking, speed, and standard scaling.`,
        transcript: [
          { time: 0, text: 'Scanning local uploaded mp4 media stream content.' },
          { time: 5, text: 'Custom direct rendering active. No third-party network buffers required.' }
        ]
      };

      setVideoPlaylist(prev => [newVid, ...prev]);
      setActiveVideo(newVid);
      setActiveTab('video');
      setUploadFeedback({
        type: 'success',
        message: `Mounted Local Video Successfully! "${file.name}" is now ready to play.`
      });
    } else {
      const newAud: AudioTrack = {
        id: `uploaded-aud-${Date.now()}`,
        title: file.name.replace(/\.[^/.]+$/, ""),
        url: blobUrl,
        category: 'Custom Local MP3 Audio',
        duration: `Size: ${formattedSize} MB`,
        artist: 'Uploaded User Media',
        description: `Successfully parsed local file: "${file.name}" (${formattedSize} MB). Audio synthesizer emulation and visualizers mapped instantly.`
      };

      setAudioPlaylist(prev => [newAud, ...prev]);
      setActiveAudio(newAud);
      setActiveTab('audio');
      setUploadFeedback({
        type: 'success',
        message: `Parsed Local Audio Track Successfully! "${file.name}" loaded into the lounge.`
      });
    }

    // Clear alert after a few seconds
    setTimeout(() => {
      setUploadFeedback(null);
    }, 5000);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div id="acme-highfidelity-media-hub" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 text-left">
      
      {/* Upper Title Hero info */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-60 h-60 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-500/15 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono tracking-widest uppercase font-black rounded-lg select-none">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
              <span>Offline Direct Media Platform</span>
            </div>
            <h1 className="font-display font-black text-2xl sm:text-3xl text-white tracking-tight">
              Acoustic &amp; Cinematic Media Resource Station
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-semibold">
              Enjoy custom educational and instructional resources with zero buffering logs! Play preloaded high-fidelity streams, or simply **drag and drop any MP3 / MP4 files** from your system. Played strictly within secure local browser nodes - no servers required.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-4 bg-slate-950/80 border border-slate-850 p-2 rounded-2xl">
            <button
              onClick={() => setActiveTab('video')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-black uppercase rounded-xl transition-all cursor-pointer ${
                activeTab === 'video'
                  ? 'bg-emerald-500 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>MP4 Theater</span>
            </button>
            <button
              onClick={() => setActiveTab('audio')}
              className={`flex items-center gap-2 px-4 py-2 text-xs font-mono font-black uppercase rounded-xl transition-all cursor-pointer ${
                activeTab === 'audio'
                  ? 'bg-cyan-400 text-slate-950 shadow-md'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900'
              }`}
            >
              <Music className="w-4 h-4" />
              <span>MP3 Lounge</span>
            </button>
          </div>
        </div>
      </div>

      {/* Dynamic Drag Drop Mounting Zone */}
      <div 
        onDragEnter={handleDrag}
        onDragOver={handleDrag}
        onDragLeave={handleDrag}
        onDrop={handleDrop}
        className={`border-2 border-dashed rounded-3xl p-6 text-center transition-all relative overflow-hidden select-none ${
          dragActive
            ? 'border-cyan-400 bg-cyan-950/20 scale-[1.005]'
            : 'border-slate-800 bg-slate-950/40 hover:border-slate-700'
        }`}
      >
        <input 
          id="custom-file-upload-input"
          type="file"
          accept="audio/mp3,audio/mpeg,video/mp4"
          onChange={handleFileInput}
          className="hidden"
        />
        
        <label 
          htmlFor="custom-file-upload-input"
          className="cursor-pointer max-w-xl mx-auto flex flex-col items-center gap-3"
        >
          <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-850 flex items-center justify-center text-slate-400 group-hover:text-white transition-colors">
            <Upload className="w-6 h-6 text-cyan-400" />
          </div>
          <div className="space-y-1">
            <p className="text-sm font-display font-bold text-slate-200">
              Drag &amp; Drop or <span className="text-cyan-400 underline hover:text-cyan-300">Browse local files</span>
            </p>
            <p className="text-xs text-slate-450 font-mono">
              Supports standard high-fidelity audio (MP3) or videos (MP4) from your school databases.
            </p>
          </div>
        </label>

        {uploadFeedback && (
          <div className={`mt-4 max-w-md mx-auto p-3.5 rounded-xl border flex items-center gap-2.5 text-xs font-mono ${
            uploadFeedback.type === 'success' 
              ? 'bg-emerald-500/10 border-emerald-500/25 text-emerald-400' 
              : 'bg-rose-500/10 border-rose-500/25 text-rose-400'
          }`}>
            <CheckCircle className="w-4.5 h-4.5 shrink-0" />
            <span className="text-left leading-relaxed">{uploadFeedback.message}</span>
          </div>
        )}
      </div>

      {/* Primary Players Dashboard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column - Active Player */}
        <div className="lg:col-span-8 space-y-6">
          <AnimatePresence mode="wait">
            {activeTab === 'video' ? (
              <motion.div
                key="video-player-pane"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Custom Interactive Video Frame */}
                <div className="bg-slate-950 border border-slate-850 rounded-3xl p-4 sm:p-6 space-y-6 shadow-xl">
                  {/* Dynamic Source Binding */}
                  <VideoPlayer 
                    key={activeVideo.id}
                    src={activeVideo.url}
                    title={activeVideo.title}
                    subtitle={`Instructor: ${activeVideo.instructor}`}
                    loop={false}
                    transcript={activeVideo.transcript}
                  />

                  {/* Video meta descriptions */}
                  <div className="border-t border-slate-900 pt-5 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                      <span className="text-[10px] font-mono uppercase bg-slate-900 border border-slate-800 text-slate-300 px-2.5 py-1 rounded">
                        Category: {activeVideo.category.toUpperCase()}
                      </span>
                      <span className="text-[11px] font-mono text-slate-500">
                        Reference Limit: <strong className="text-emerald-400">{activeVideo.duration}</strong>
                      </span>
                    </div>
                    <h3 className="font-display font-black text-lg text-slate-100 sm:text-xl leading-snug">
                      {activeVideo.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                      {activeVideo.description}
                    </p>
                  </div>
                </div>

                {/* Video Captions Desk */}
                <div className="bg-slate-950 border border-slate-850 rounded-2xl p-5 space-y-3 shadow-md">
                  <h4 className="font-display font-black text-xs uppercase text-slate-300 tracking-wider flex items-center gap-1.5">
                    <Tv className="w-4.5 h-4.5 text-emerald-400" />
                    <span>Synchronized Session Transcript Markers</span>
                  </h4>
                  <div className="grid grid-cols-1 gap-2 pt-2">
                    {activeVideo.transcript.map((line, idx) => (
                      <div key={idx} className="flex items-start gap-4 p-2.5 bg-slate-900/60 rounded-xl border border-slate-800 hover:border-slate-750 transition-all text-xs font-mono">
                        <span className="text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/15 px-2 py-0.5 rounded leading-none text-[10px]">
                          00:{line.time < 10 ? '0' : ''}{line.time}
                        </span>
                        <p className="text-slate-300 font-sans leading-normal">
                          "{line.text}"
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="audio-player-pane"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-6"
              >
                {/* Custom Audio Element Card */}
                <AudioPlayer 
                  key={activeAudio.id}
                  src={activeAudio.url}
                  title={activeAudio.title}
                  artist={activeAudio.artist}
                />

                {/* Educational Audio Details metadata explanation */}
                <div className="bg-slate-950 border border-slate-850 rounded-2xl p-5 text-left space-y-3 shadow-lg">
                  <span className="text-[10px] uppercase bg-cyan-500/10 border border-cyan-500/15 text-cyan-400 font-mono font-black px-2 py-1 rounded">
                    Category: {activeAudio.category}
                  </span>
                  <h4 className="font-display font-black text-base text-slate-200">
                    About this Auditive Briefing
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed font-semibold">
                    {activeAudio.description}
                  </p>
                  <div className="flex items-center gap-2 p-3 bg-slate-900/40 rounded-xl border border-slate-800 text-[11px] text-cyan-400 font-mono">
                    <Info className="w-4.5 h-4.5 text-cyan-400 shrink-0" />
                    <span>Using modern acoustic loops helps lock memory indices into long-term brain storage. Try testing different play rates under study sessions.</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Column - playlists selections */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Active Select Category & Playlists */}
          <div className="bg-slate-950 border border-slate-850 rounded-3xl p-5 space-y-4 shadow-xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-900">
              <h3 className="font-display font-black text-xs uppercase text-slate-300 tracking-wider">
                {activeTab === 'video' ? 'Select Video Lectures' : 'Select Audio Briefings'}
              </h3>
              <span className="text-[10px] font-mono text-slate-400 uppercase">
                {activeTab === 'video' ? `${filteredVideos.length} Available` : `${filteredAudios.length} Available`}
              </span>
            </div>

            {/* Filter Search inside playlist */}
            <div className="relative">
              <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder={activeTab === 'video' ? "Search videos, concepts..." : "Search podcasts, artists..."}
                value={activeTab === 'video' ? videoSearch : audioSearch}
                onChange={e => activeTab === 'video' ? setVideoSearch(e.target.value) : setAudioSearch(e.target.value)}
                className="w-full bg-slate-900 border border-slate-800 text-xs px-9 py-2 rounded-xl focus:outline-none focus:border-cyan-400 text-slate-200 placeholder:text-slate-500 font-medium font-mono"
              />
            </div>

            {/* Selected playlist stack */}
            <div className="space-y-3 max-h-[420px] overflow-y-auto pr-1">
              {activeTab === 'video' ? (
                filteredVideos.map((video) => {
                  const isSelected = activeVideo.id === video.id;
                  return (
                    <button
                      key={video.id}
                      onClick={() => setActiveVideo(video)}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-1 select-none relative ${
                        isSelected
                          ? 'bg-emerald-500/5 border-emerald-500/30'
                          : 'bg-slate-900/40 border-slate-850 hover:border-slate-800'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2 w-full">
                        <span className={`text-[11.5px] font-display font-black leading-tight ${
                          isSelected ? 'text-emerald-400' : 'text-slate-200'
                        }`}>
                          {video.title}
                        </span>
                        <span className={`w-5 h-5 rounded flex items-center justify-center shrink-0 border text-[10px] ${
                          isSelected ? 'bg-emerald-500 border-emerald-500 text-slate-950' : 'bg-slate-950 border-slate-800 text-slate-500'
                        }`}>
                          <Play className="w-2.5 h-2.5 fill-current ml-[1px]" />
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-450 line-clamp-2 leading-relaxed">
                        {video.description}
                      </p>
                      <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 pt-1.5 border-t border-slate-900/60 mt-1">
                        <span>BY: {video.instructor}</span>
                        <span className="text-emerald-400 text-[8.5px]">{video.duration}</span>
                      </div>
                    </button>
                  );
                })
              ) : (
                filteredAudios.map((audio) => {
                  const isSelected = activeAudio.id === audio.id;
                  return (
                    <button
                      key={audio.id}
                      onClick={() => setActiveAudio(audio)}
                      className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer flex flex-col gap-1 select-none relative ${
                        isSelected
                          ? 'bg-cyan-500/5 border-cyan-500/30'
                          : 'bg-slate-900/40 border-slate-850 hover:border-slate-800'
                      }`}
                    >
                      <div className="flex justify-between items-start gap-2 w-full">
                        <span className={`text-[11.5px] font-display font-black leading-tight ${
                          isSelected ? 'text-cyan-400' : 'text-slate-200'
                        }`}>
                          {audio.title}
                        </span>
                        <span className={`w-5 h-5 rounded flex items-center justify-center shrink-0 border text-[10px] ${
                          isSelected ? 'bg-cyan-400 border-cyan-400 text-slate-950' : 'bg-slate-950 border-slate-800 text-slate-500'
                        }`}>
                          <Play className="w-2.5 h-2.5 fill-current ml-[1px]" />
                        </span>
                      </div>
                      <p className="text-[10px] text-slate-450 line-clamp-2 leading-relaxed">
                        {audio.description}
                      </p>
                      <div className="flex items-center justify-between text-[9px] font-mono text-slate-500 pt-1.5 border-t border-slate-900/60 mt-1">
                        <span>BY: {audio.artist}</span>
                        <span className="text-cyan-400 text-[8.5px] font-bold">{audio.duration}</span>
                      </div>
                    </button>
                  );
                })
              )}

              {((activeTab === 'video' && filteredVideos.length === 0) || (activeTab === 'audio' && filteredAudios.length === 0)) && (
                <div className="py-8 text-center text-slate-550 space-y-2">
                  <AlertCircle className="w-6 h-6 text-slate-600 mx-auto animate-pulse" />
                  <p className="text-[10px] font-mono uppercase font-semibold">No media references match filter terms</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick FAQ info panel */}
          <div className="bg-slate-900/60 border border-slate-850 p-5 rounded-2xl space-y-2 text-xs">
            <h4 className="font-display font-bold text-slate-300 uppercase tracking-wide flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-cyan-400" />
              <span>Institutional Policy &amp; Security</span>
            </h4>
            <p className="text-slate-400 text-[10.5px] leading-relaxed font-semibold">
              ACME Offline Media nodes protect student information. When browsing or dragging custom digital transcripts, files are kept fully quarantined and offline. No local video is ever copied back to online metadata repositories unless explicitly verified.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
