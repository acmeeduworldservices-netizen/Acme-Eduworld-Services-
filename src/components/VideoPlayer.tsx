/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Maximize, 
  Minimize, 
  Tv, 
  RotateCcw,
  Loader2,
  Subtitles
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export interface TranscriptLine {
  time: number;
  text: string;
}

interface VideoPlayerProps {
  key?: React.Key;
  id?: string;
  src: string;
  posterBgClass?: string;
  title?: string;
  subtitle?: string;
  autoplay?: boolean;
  loop?: boolean;
  transcript?: TranscriptLine[];
  onTimeUpdateCallback?: (time: number) => void;
  onEndedCallback?: () => void;
  customRef?: React.RefObject<HTMLVideoElement | null>;
}

export default function VideoPlayer({
  id = 'acme-video-player',
  src,
  posterBgClass = 'bg-slate-950',
  title = 'ACME Course Demonstration',
  subtitle = 'Veo Cinematic Feed',
  autoplay = false,
  loop = true,
  transcript = [],
  onTimeUpdateCallback,
  onEndedCallback,
  customRef
}: VideoPlayerProps) {
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const videoRef = customRef || localVideoRef;
  const containerRef = useRef<HTMLDivElement>(null);

  // Parse YouTube ID
  const getYouTubeId = (url: string) => {
    if (!url) return null;
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=|shorts\/)([^#\&\?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const youtubeId = getYouTubeId(src);
  const isYouTube = !!youtubeId;

  // Status metrics states
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.8);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [isSupported, setIsSupported] = useState(true);
  
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isExporting, setIsExporting] = useState(false);
  const [exportStep, setExportStep] = useState(0);

  const handleExportToYouTube = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Pause actual video playback if running
    if (videoRef.current && typeof videoRef.current.pause === 'function') {
      try { videoRef.current.pause(); } catch (err) {}
    }
    setIsPlaying(false);
    
    setIsExporting(true);
    setExportStep(1);
    
    setTimeout(() => {
      setExportStep(2);
      setTimeout(() => {
        setExportStep(3);
        setTimeout(() => {
          setExportStep(4);
          setTimeout(() => {
            setIsExporting(false);
            setExportStep(0);
            window.open('https://youtube.com/@acmeeediworldltd?si=Kh6J4aGS1D9rg2Nq', '_blank', 'noreferrer,noopener');
          }, 1500);
        }, 1500);
      }, 1500);
    }, 1200);
  };

  // Check format video/mp4 support to bypass headless browser load errors
  useEffect(() => {
    if (isYouTube) {
      setIsLoading(false);
      return;
    }
    if (typeof window !== 'undefined' && window.document) {
      const video = document.createElement('video');
      const canPlay = !!(video.canPlayType && video.canPlayType('video/mp4').replace(/no/, ''));
      setIsSupported(canPlay);
      if (!canPlay) {
        setIsLoading(false);
      }
    }
  }, [src, isYouTube]);

  // Sync playback rate when modified
  useEffect(() => {
    if (videoRef.current && !isYouTube) {
      videoRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate, src, isYouTube]);

  // Auto-hide controls timeout
  const controlsTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Reset controls hide timer on activity
  const resetControlsTimer = () => {
    setShowControls(true);
    if (controlsTimeoutRef.current) {
      clearTimeout(controlsTimeoutRef.current);
    }
    if (isPlaying) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 3000);
    }
  };

  useEffect(() => {
    resetControlsTimer();
    return () => {
      if (controlsTimeoutRef.current) {
        clearTimeout(controlsTimeoutRef.current);
      }
    };
  }, [isPlaying]);

  // Handle autoplay prop
  useEffect(() => {
    if (isYouTube) return;
    if (autoplay && videoRef.current) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {
          // Handled browser block autoplays
          setIsPlaying(false);
        });
    }
  }, [autoplay, src, isYouTube]);

  // Handle native key listeners for player accessibility
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (isYouTube) return;
    if (e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault();
      togglePlay();
    } else if (e.key === 'm' || e.key === 'M') {
      e.preventDefault();
      toggleMute();
    } else if (e.key === 'f' || e.key === 'F') {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      seekRelative(5);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      seekRelative(-5);
    }
  };

  const seekRelative = (secs: number) => {
    if (videoRef.current) {
      let next = videoRef.current.currentTime + secs;
      if (next < 0) next = 0;
      if (next > duration) next = duration;
      videoRef.current.currentTime = next;
      setCurrentTime(next);
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((e) => console.log('Video autoplay error:', e));
    }
    resetControlsTimer();
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const nextMute = !isMuted;
    videoRef.current.muted = nextMute;
    setIsMuted(nextMute);
    resetControlsTimer();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const val = parseFloat(e.target.value);
    setVolume(val);
    videoRef.current.volume = val;
    if (val === 0) {
      videoRef.current.muted = true;
      setIsMuted(true);
    } else {
      videoRef.current.muted = false;
      setIsMuted(false);
    }
    resetControlsTimer();
  };

  const handleTimelineChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!videoRef.current) return;
    const time = parseFloat(e.target.value);
    videoRef.current.currentTime = time;
    setCurrentTime(time);
    resetControlsTimer();
  };

  const restartVideo = () => {
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().then(() => setIsPlaying(true));
    }
    resetControlsTimer();
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;

    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen()
        .then(() => setIsFullscreen(true))
        .catch((err) => console.warn('Could not request fullscreen:', err));
    } else {
      document.exitFullscreen()
        .then(() => setIsFullscreen(false));
    }
  };

  // Listen to external fullscreen exits
  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, []);

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Find active subtitle
  const getActiveSubtitle = () => {
    if (!showSubtitles || transcript.length === 0) return null;
    const activeLine = [...transcript]
      .reverse()
      .find((line) => currentTime >= line.time);
    return activeLine ? activeLine.text : null;
  };

  const activeSubtitle = getActiveSubtitle();

  return (
    <div 
      id={id}
      ref={containerRef}
      onMouseMove={resetControlsTimer}
      onMouseLeave={() => isPlaying && setShowControls(false)}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      className={`relative w-full aspect-video rounded-2xl overflow-hidden focus:outline-none focus:ring-2 focus:ring-emerald-500/50 select-none ${posterBgClass} group`}
    >
      {isYouTube ? (
        <iframe
          id={`${id}-yt-iframe`}
          title={title}
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=${autoplay ? 1 : 0}&mute=${isMuted ? 1 : 0}&controls=1&rel=0&showinfo=0&modestbranding=1&enablejsapi=1`}
          className="w-full h-full border-0 absolute inset-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          onLoad={() => setIsLoading(false)}
        />
      ) : (
        <video
          ref={videoRef}
          src={isSupported ? src : undefined}
          loop={loop}
          playsInline
          onClick={togglePlay}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onWaiting={() => setIsLoading(true)}
          onCanPlay={() => setIsLoading(false)}
          onError={(e) => {
            console.warn("Video tag loading warning/unsupported codec");
            setIsLoading(false);
          }}
          onTimeUpdate={(e) => {
            const t = e.currentTarget.currentTime;
            setCurrentTime(t);
            if (onTimeUpdateCallback) {
              onTimeUpdateCallback(t);
            }
          }}
          onDurationChange={(e) => setDuration(e.currentTarget.duration)}
          onEnded={() => {
            setIsPlaying(false);
            if (onEndedCallback) {
              onEndedCallback();
            }
          }}
          className="w-full h-full object-cover cursor-pointer"
        />
      )}

      {/* Loading overlay spinner */}
      <AnimatePresence>
        {isLoading && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/70 flex items-center justify-center pointer-events-none z-20"
          >
            <div className="flex flex-col items-center gap-2">
              <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
              <span className="text-[10px] uppercase tracking-wider font-mono text-slate-300">Synchronizing stream...</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Export & Redirection Button */}
      <div className="absolute top-3 right-3 z-35 flex items-center gap-2">
        <button
          type="button"
          onClick={handleExportToYouTube}
          className="bg-[#ef4444] hover:bg-rose-600 active:scale-95 border border-[#ef4444]/30 text-white px-3 py-1.5 rounded-xl text-[9px] font-sans font-black uppercase tracking-wider flex items-center gap-1.5 shadow-xl transition-all cursor-pointer select-none"
          title="Export Video / Broadcast to @acmeeediworldltd YouTube Handle"
        >
          <svg className="w-3.5 h-3.5 text-white fill-current shrink-0" viewBox="0 0 24 24">
            <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.516 3.545 12 3.545 12 3.545s-7.516 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.872.508 9.388.508 9.388.508s7.516 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
          <span className="hidden sm:inline">Export to YouTube</span>
          <span className="sm:hidden">Export</span>
        </button>
      </div>

      {/* High-tech Export/Broadcast Overlay */}
      <AnimatePresence>
        {isExporting && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-slate-950/95 flex flex-col items-center justify-center p-6 z-40 text-center select-none"
          >
            <div className="max-w-md space-y-4">
              {/* Spinning Red Ring */}
              <div className="relative flex items-center justify-center mx-auto">
                <div className="absolute w-20 h-20 bg-[#ef4444]/10 rounded-full blur-xl animate-pulse" />
                <div className="w-12 h-12 rounded-full border-2 border-[#ef4444]/20 border-t-[#ef4444] animate-spin flex items-center justify-center">
                  <svg className="w-5 h-5 text-[#ef4444] fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.163a3.003 3.003 0 0 0-2.11-2.11C19.516 3.545 12 3.545 12 3.545s-7.516 0-9.388.508a3.003 3.003 0 0 0-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 0 0 2.11 2.11c1.872.508 9.388.508 9.388.508s7.516 0 9.388-.508a3.003 3.003 0 0 0 2.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </div>
              </div>

              <div className="space-y-1">
                <h4 className="text-xs font-sans font-black text-white uppercase tracking-wider">
                  Syncing with ACME YouTube Broadcast Hub
                </h4>
                <p className="text-[10px] text-slate-400 font-mono">
                  Target Channel: <span className="text-[#ef4444] font-bold">@acmeeediworldltd</span>
                </p>
              </div>

              {/* Progress Steps Checklist */}
              <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 text-left space-y-2 max-w-sm mx-auto shadow-inner">
                <div className="flex items-center gap-2 text-[10.5px]">
                  <span className={`w-1.5 h-1.5 rounded-full ${exportStep >= 1 ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`} />
                  <span className={`font-mono ${exportStep >= 1 ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}>
                    {exportStep > 1 ? '✓' : '•'} 1. Loading original video feed...
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10.5px]">
                  <span className={`w-1.5 h-1.5 rounded-full ${exportStep >= 2 ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`} />
                  <span className={`font-mono ${exportStep >= 2 ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}>
                    {exportStep > 2 ? '✓' : '•'} 2. Embedding sync subtitles...
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10.5px]">
                  <span className={`w-1.5 h-1.5 rounded-full ${exportStep >= 3 ? 'bg-emerald-500 animate-pulse' : 'bg-slate-700'}`} />
                  <span className={`font-mono ${exportStep >= 3 ? 'text-emerald-400 font-bold' : 'text-slate-500'}`}>
                    {exportStep > 3 ? '✓' : '•'} 3. Preparing metadata description...
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[10.5px]">
                  <span className={`w-1.5 h-1.5 rounded-full ${exportStep >= 4 ? 'bg-[#ef4444] animate-pulse' : 'bg-slate-700'}`} />
                  <span className={`font-mono ${exportStep >= 4 ? 'text-red-400 font-bold' : 'text-slate-500'}`}>
                    • 4. Broadcasting stream successfully...
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* YouTube specific tag/badge */}
      {isYouTube && (
        <div className="absolute top-3 left-3 bg-slate-900/90 border border-slate-850 px-2 py-1 rounded-md text-[8.5px] font-mono font-bold tracking-widest text-[#ef4444] uppercase pointer-events-none select-none z-10 flex items-center gap-1.5 shadow-md">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ef4444] animate-pulse" />
          YouTube Feed
        </div>
      )}

      {/* Action Play/Pause Center Indicator overlay */}
      {!isYouTube && (
        <AnimatePresence>
          {!isPlaying && !isLoading && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={togglePlay}
              className="absolute inset-0 flex items-center justify-center bg-transparent z-10 cursor-pointer"
            >
              <div className="p-4 rounded-full bg-slate-900/95 border border-emerald-500/30 text-emerald-400 shadow-2xl hover:scale-115 transition-transform flex items-center justify-center">
                <Play className="w-8 h-8 fill-current translate-x-0.5 text-emerald-400" />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}

      {/* Embedded Live Subtitles Overlay */}
      {!isYouTube && activeSubtitle && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute bottom-16 left-4 right-4 text-center z-15 pointer-events-none"
          >
            <span className="bg-black/85 text-emerald-300 font-sans text-[11px] sm:text-xs md:text-sm px-4 py-2 rounded-xl inline-block max-w-[85%] border border-slate-800 shadow-xl leading-relaxed whitespace-pre-line select-none">
              {activeSubtitle}
            </span>
          </motion.div>
        </AnimatePresence>
      )}

      {/* Sleek Custom Control Deck */}
      {!isYouTube && showControls && (
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 15 }}
            className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/95 via-black/80 to-transparent p-4 flex flex-col gap-2.5 z-25"
          >
            {/* Upper details */}
            <div className="flex justify-between items-center text-[10px] font-mono text-slate-400">
              <span className="font-semibold text-slate-250 truncate max-w-[200px]">{title}</span>
              <span className="text-emerald-400 font-bold uppercase tracking-wider shrink-0">{subtitle}</span>
            </div>

            {/* Custom slider timeline bar */}
            <div className="flex items-center gap-3">
              <span className="text-[9.5px] font-mono font-bold text-slate-455 min-w-[32px] block text-left">
                {formatTime(currentTime)}
              </span>
              <input
                type="range"
                min="0"
                max={duration || 10}
                step="0.05"
                value={currentTime}
                onChange={handleTimelineChange}
                className="flex-1 h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 focus:outline-none"
              />
              <span className="text-[9.5px] font-mono font-bold text-slate-400 min-w-[32px] block text-right">
                {formatTime(duration)}
              </span>
            </div>

            {/* Micro Controls row */}
            <div className="flex items-center justify-between pt-1">
              {/* Playback items */}
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={togglePlay}
                  className="p-2 bg-slate-900/80 hover:bg-slate-800 border border-slate-850 hover:text-white rounded-lg text-slate-200 transition-colors cursor-pointer"
                  title={isPlaying ? 'Pause spacebar' : 'Play spacebar'}
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current ml-0.5" />}
                </button>

                <button
                  type="button"
                  onClick={restartVideo}
                  className="p-2 bg-slate-900/80 hover:bg-slate-800 border border-slate-850 hover:text-white rounded-lg text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                  title="Replay from start"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>

                {/* Speaker Controls */}
                <div className="flex items-center gap-1 bg-slate-900/80 border border-slate-850 px-1.5 py-1 rounded-lg">
                  <button
                    type="button"
                    onClick={toggleMute}
                    className="p-1 hover:bg-slate-800 hover:text-white rounded text-slate-400 hover:text-slate-250 transition-colors cursor-pointer"
                    title={isMuted ? 'Unmute (M)' : 'Mute (M)'}
                  >
                    {isMuted ? <VolumeX className="w-3.5 h-3.5 text-rose-500" /> : <Volume2 className="w-3.5 h-3.5" />}
                  </button>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={isMuted ? 0 : volume}
                    onChange={handleVolumeChange}
                    className="w-14 h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 hover:accent-emerald-400 focus:outline-none hidden sm:block"
                  />
                </div>
                {/* Speed Controls */}
                <div className="flex items-center bg-slate-900/90 border border-slate-850 p-1 rounded-lg hidden sm:flex">
                  <span className="text-[8.5px] font-mono text-slate-500 px-1 select-none">SPEED</span>
                  {[1, 1.25, 1.5, 2].map(rate => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => setPlaybackRate(rate)}
                      className={`text-[9px] font-mono px-1.5 py-0.5 rounded cursor-pointer ${
                        playbackRate === rate
                          ? 'bg-emerald-500/20 text-emerald-400 font-bold'
                          : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>

              {/* Functional icons */}
              <div className="flex items-center gap-1.5">
                {/* CC Toggle */}
                {transcript.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setShowSubtitles(!showSubtitles)}
                    className={`p-2 rounded-lg border transition-all cursor-pointer ${
                      showSubtitles 
                        ? 'bg-emerald-600/20 border-emerald-500 text-emerald-400' 
                        : 'bg-slate-900/80 border-slate-850 text-slate-500 hover:text-slate-350'
                    }`}
                    title={showSubtitles ? 'Deactivate subtitles' : 'Activate subtitles'}
                  >
                    <Subtitles className="w-3.5 h-3.5" />
                  </button>
                )}

                {/* Full screen toggle */}
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  className="p-2 bg-slate-900/80 hover:bg-slate-800 border border-slate-850 hover:text-white rounded-lg text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                  title="Toggle Fullscreen (F)"
                >
                  {isFullscreen ? <Minimize className="w-3.5 h-3.5" /> : <Maximize className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </div>
  );
}
