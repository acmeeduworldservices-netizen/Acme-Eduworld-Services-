import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  Maximize, 
  Minus, 
  Plus, 
  Music, 
  Disc, 
  FastForward, 
  Activity, 
  Upload,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AudioPlayerProps {
  key?: React.Key;
  src: string;
  title: string;
  artist: string;
  coverBgClass?: string;
}

export default function AudioPlayer({
  src,
  title,
  artist,
  coverBgClass = 'bg-gradient-to-tr from-cyan-600 to-indigo-600'
}: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(0);
  const [volume, setVolume] = useState<number>(0.8);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [loop, setLoop] = useState<boolean>(false);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Sync state transitions when src changes
  useEffect(() => {
    setIsPlaying(false);
    setIsLoaded(false);
    setCurrentTime(0);
    if (audioRef.current) {
      audioRef.current.load();
    }
  }, [src]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.volume = isMuted ? 0 : volume;
  }, [volume, isMuted]);

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.playbackRate = playbackRate;
  }, [playbackRate, src]);

  const togglePlay = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => {
          console.warn('Audio play execution interrupted safely:', err);
          setIsPlaying(false);
        });
    }
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (audioRef.current) {
      setDuration(audioRef.current.duration);
      setIsLoaded(true);
    }
  };

  const handleScrub = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (audioRef.current) {
      const targetTime = parseFloat(e.target.value);
      audioRef.current.currentTime = targetTime;
      setCurrentTime(targetTime);
    }
  };

  const skipRelative = (seconds: number) => {
    if (audioRef.current) {
      let nextTime = audioRef.current.currentTime + seconds;
      if (nextTime < 0) nextTime = 0;
      if (nextTime > duration) nextTime = duration;
      audioRef.current.currentTime = nextTime;
      setCurrentTime(nextTime);
    }
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Generate responsive high-fidelity equalizer bars
  const eqBarHeights = [20, 45, 30, 25, 55, 35, 40, 60, 45, 30, 25, 40, 50, 30, 20];

  return (
    <div id="acme-custom-audio-player" className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl relative overflow-hidden flex flex-col md:flex-row gap-6 items-center">
      {/* Underlying Audio Native Node */}
      <audio
        ref={audioRef}
        src={src}
        loop={loop}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleLoadedMetadata}
        onEnded={() => setIsPlaying(false)}
        className="hidden"
      />

      {/* Interactive Floating Wave Background */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-cyan-500/5 rounded-full blur-2xl pointer-events-none" />

      {/* Disk Section */}
      <div className="relative shrink-0 select-none">
        <div className={`w-32 h-32 rounded-full ${coverBgClass} p-1 shadow-2xl flex items-center justify-center transition-all duration-1000 ${isPlaying ? 'rotate-spin' : ''}`}>
          <div className="w-full h-full rounded-full bg-slate-950 border border-white/10 flex items-center justify-center relative">
            {/* Spinning Groove Rings */}
            <div className="absolute inset-2 rounded-full border border-white/5" />
            <div className="absolute inset-4 rounded-full border border-white/5" />
            <div className="absolute inset-8 rounded-full border border-white/5" />
            
            {/* Inner Center Label */}
            <div className="w-12 h-12 rounded-full bg-slate-900 border border-white/15 flex items-center justify-center relative">
              <Music className={`w-5 h-5 text-cyan-400 ${isPlaying ? 'animate-pulse' : ''}`} />
              <div className="w-3 h-3 rounded-full bg-slate-950 border border-white/20 absolute" />
            </div>
          </div>
        </div>
        
        {/* Playback Badge */}
        {isPlaying && (
          <span className="absolute -top-1 -right-1 bg-cyan-500 text-slate-950 font-mono font-black text-[9px] uppercase px-2 py-0.5 rounded-full animate-bounce">
            LIVE
          </span>
        )}
      </div>

      {/* Control Mechanics */}
      <div className="flex-1 w-full space-y-4">
        {/* Metadata Titles */}
        <div className="text-left space-y-1">
          <p className="text-[10px] font-mono uppercase bg-cyan-500/10 text-cyan-400 border border-cyan-500/15 px-2 py-0.5 rounded w-max">
            HTML5 Direct Audio (MP3)
          </p>
          <h3 className="font-display font-black text-lg text-slate-100 tracking-tight leading-snug truncate" title={title}>
            {title}
          </h3>
          <p className="text-xs text-slate-400 font-mono">
            Speaker / Track: <strong className="text-slate-300 font-bold">{artist}</strong>
          </p>
        </div>

        {/* Live Audio Equalizer Bars Visualizer */}
        <div className="h-8 bg-slate-950/70 border border-slate-850 rounded-xl px-4 flex items-center justify-between gap-1 overflow-hidden">
          <span className="text-[9px] font-mono text-slate-500 uppercase select-none">Synthesizer Spectrum</span>
          <div className="flex items-end gap-[2px] h-6 flex-1 justify-end">
            {eqBarHeights.map((maxH, idx) => {
              // Apply dynamic scaling based on playing state
              const finalH = isPlaying 
                ? Math.max(4, Math.floor(Math.random() * maxH + 4)) 
                : 4;
              return (
                <motion.div
                  key={idx}
                  animate={{ height: `${finalH}px` }}
                  transition={{ type: 'spring', stiffness: 200, damping: 10 }}
                  className="w-[3px] bg-gradient-to-t from-cyan-500 to-indigo-500 rounded-t"
                />
              );
            })}
          </div>
        </div>

        {/* Navigation Progress bar & Scrubbing */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-3">
            <span className="text-[10px] font-mono text-slate-400 w-10 text-right select-none">{formatTime(currentTime)}</span>
            <input 
              type="range"
              min={0}
              max={duration || 100}
              value={currentTime}
              onChange={handleScrub}
              className="flex-1 h-1.5 bg-slate-850 border border-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-400 focus:outline-none"
            />
            <span className="text-[10px] font-mono text-slate-400 w-10 text-left select-none">{formatTime(duration)}</span>
          </div>
        </div>

        {/* Interactive Playback Buttons Area */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
          {/* Main Controls Group */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => skipRelative(-10)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
              title="Backward 10 Seconds"
            >
              <RotateCcw className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={togglePlay}
              className="w-11 h-11 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title={isPlaying ? 'Pause' : 'Play MP3'}
            >
              {isPlaying ? (
                <Pause className="w-5 h-5 fill-current" />
              ) : (
                <Play className="w-5 h-5 fill-current ml-0.5" />
              )}
            </button>

            <button
              type="button"
              onClick={() => skipRelative(10)}
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-colors cursor-pointer"
              title="Forward 10 Seconds"
            >
              <FastForward className="w-4 h-4" />
            </button>

            {/* Loop status Toggle */}
            <button
              type="button"
              onClick={() => setLoop(!loop)}
              className={`p-2 rounded-xl transition-colors text-xs font-mono border cursor-pointer select-none ${
                loop 
                  ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400 font-extrabold' 
                  : 'bg-transparent border-transparent text-slate-450 hover:text-white'
              }`}
              title="Repeat loop on track completion"
            >
              LOOP: {loop ? 'ON' : 'OFF'}
            </button>
          </div>

          {/* Rate & Volume Controls Group */}
          <div className="flex items-center gap-4">
            {/* Speed selection */}
            <div className="flex items-center bg-slate-950/80 border border-slate-850 p-1 rounded-xl">
              <span className="text-[9px] font-mono text-slate-500 px-2 select-none">RATE</span>
              {[1, 1.5, 2].map(rate => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setPlaybackRate(rate)}
                  className={`text-[9.5px] font-mono px-2 py-0.5 rounded cursor-pointer ${
                    playbackRate === rate
                      ? 'bg-cyan-500/15 text-cyan-400 font-black'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {rate}x
                </button>
              ))}
            </div>

            {/* Mute and Slider */}
            <div className="flex items-center gap-1.5 bg-slate-950/40 px-2 py-1 rounded-xl">
              <button
                type="button"
                onClick={() => setIsMuted(!isMuted)}
                className="text-slate-400 hover:text-white cursor-pointer"
                title={isMuted ? 'Unmute' : 'Mute'}
              >
                {isMuted ? (
                  <VolumeX className="w-4 h-4 text-rose-500 animate-pulse" />
                ) : (
                  <Volume2 className="w-4 h-4 text-cyan-400" />
                )}
              </button>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={isMuted ? 0 : volume}
                onChange={(e) => {
                  const v = parseFloat(e.target.value);
                  setVolume(v);
                  if (v > 0) setIsMuted(false);
                }}
                className="w-16 h-1 bg-slate-800 appearance-none rounded-lg cursor-pointer accent-cyan-400"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
