import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Settings, Bell, BellOff, Timer, X, Maximize2, Minimize2, Headphones } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type TimerMode = 'pomodoro' | 'shortBreak' | 'longBreak';
type AmbientSound = 'none' | 'rain' | 'cafe' | 'whiteNoise';

interface TimerSettings {
  pomodoro: number;
  shortBreak: number;
  longBreak: number;
  autoPlayBreak: boolean;
  autoPlayPomodoro: boolean;
  longBreakInterval: number;
  chimeVolume: number;
}

const defaultSettings: TimerSettings = {
  pomodoro: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
  autoPlayBreak: false,
  autoPlayPomodoro: false,
  longBreakInterval: 4,
  chimeVolume: 0.5,
};

export default function PomodoroTimer() {
  const [timeLeft, setTimeLeft] = useState(defaultSettings.pomodoro);
  const [mode, setMode] = useState<TimerMode>('pomodoro');
  const [isActive, setIsActive] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [settings, setSettings] = useState<TimerSettings>(defaultSettings);
  const [pomodoroCount, setPomodoroCount] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isMinimized, setIsMinimized] = useState(true);
  const [ambientSound, setAmbientSound] = useState<AmbientSound>('none');

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ambientAudioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Create an audio context on first interaction if needed, or simply instantiate Audio object
    audioRef.current = new Audio('https://actions.google.com/sounds/v1/alarms/digital_watch_alarm_long.ogg');
    audioRef.current.volume = settings.chimeVolume;
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = settings.chimeVolume;
    }
  }, [settings.chimeVolume]);

  useEffect(() => {
    if (ambientSound === 'none') {
      if (ambientAudioRef.current) {
        ambientAudioRef.current.pause();
        ambientAudioRef.current = null;
      }
    } else {
      let src = '';
      if (ambientSound === 'rain') src = 'https://actions.google.com/sounds/v1/weather/rain_heavy_loud.ogg';
      if (ambientSound === 'cafe') src = 'https://actions.google.com/sounds/v1/crowds/restaurant_ambience.ogg';
      if (ambientSound === 'whiteNoise') src = 'https://actions.google.com/sounds/v1/office/air_conditioner_hum.ogg';

      if (!ambientAudioRef.current || ambientAudioRef.current.src !== src) {
        if (ambientAudioRef.current) ambientAudioRef.current.pause();
        ambientAudioRef.current = new Audio(src);
        ambientAudioRef.current.loop = true;
        ambientAudioRef.current.volume = 0.5;
      }
      
      if (isActive && mode === 'pomodoro') {
        ambientAudioRef.current.play().catch(e => console.error("Could not play ambient sound", e));
      } else {
        ambientAudioRef.current.pause();
      }
    }
  }, [ambientSound, isActive, mode]);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;

    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((time) => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleComplete();
    }

    return () => {
      if (interval) clearInterval(interval);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isActive, timeLeft]);

  const playNotification = () => {
    if (soundEnabled && audioRef.current) {
      audioRef.current.play().catch(e => console.error("Could not play sound", e));
    }
  };

  const handleComplete = () => {
    setIsActive(false);

    if (mode === 'pomodoro') {
      playNotification();
      const newCount = pomodoroCount + 1;
      setPomodoroCount(newCount);
      
      let nextMode: TimerMode = 'shortBreak';
      let nextTime = settings.shortBreak;

      if (newCount % settings.longBreakInterval === 0) {
        nextMode = 'longBreak';
        nextTime = settings.longBreak;
      }

      setMode(nextMode);
      setTimeLeft(nextTime);
      if (settings.autoPlayBreak) setIsActive(true);
    } else {
      setMode('pomodoro');
      setTimeLeft(settings.pomodoro);
      if (settings.autoPlayPomodoro) setIsActive(true);
    }
  };

  const toggleTimer = () => setIsActive(!isActive);

  const resetTimer = () => {
    setIsActive(false);
    setTimeLeft(settings[mode]);
  };

  const changeMode = (newMode: TimerMode) => {
    setMode(newMode);
    setIsActive(false);
    setTimeLeft(settings[newMode]);
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleSaveSettings = (newSettings: TimerSettings) => {
    setSettings(newSettings);
    // If the timer is stopped, update the current time
    if (!isActive) {
      setTimeLeft(newSettings[mode]);
    }
    setSettingsOpen(false);
  };

  const modeColors = {
    pomodoro: 'bg-emerald-600 text-white shadow-emerald-500/30',
    shortBreak: 'bg-blue-500 text-white shadow-blue-500/30',
    longBreak: 'bg-indigo-600 text-white shadow-indigo-500/30'
  };

  if (isMinimized) {
    return (
      <div 
        className="fixed bottom-6 left-6 z-50 bg-slate-900 border border-slate-700/50 p-3 rounded-full shadow-2xl flex items-center gap-3 cursor-pointer hover:bg-slate-800 transition-colors animate-pulse"
        onClick={() => setIsMinimized(false)}
      >
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${modeColors[mode].split(' ')[0]}`}>
          <Timer className="w-4 h-4 text-white" />
        </div>
        <div className="text-white font-mono font-bold pr-2 text-xs">
          {formatTime(timeLeft)}
        </div>
      </div>
    );
  }

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.95 }}
        className="fixed bottom-6 left-6 z-50 w-80 bg-slate-900 border border-slate-700/50 rounded-3xl shadow-2xl overflow-hidden backdrop-blur-xl"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <Timer className="w-4 h-4 text-slate-400" />
            <span className="text-xs font-bold text-slate-300 uppercase tracking-widest">Focus Timer</span>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={() => setSoundEnabled(!soundEnabled)} className="text-slate-400 hover:text-white transition-colors">
              {soundEnabled ? <Bell className="w-4 h-4" /> : <BellOff className="w-4 h-4" />}
            </button>
            <button onClick={() => setSettingsOpen(!settingsOpen)} className="text-slate-400 hover:text-white transition-colors">
              <Settings className="w-4 h-4" />
            </button>
            <button onClick={() => setIsMinimized(true)} className="text-slate-400 hover:text-white transition-colors">
              <Minimize2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {settingsOpen ? (
          <SettingsPanel 
            settings={settings} 
            onSave={handleSaveSettings} 
            onClose={() => setSettingsOpen(false)} 
          />
        ) : (
          <div className="p-6 flex flex-col items-center">
            {/* Mode Selectors */}
            <div className="flex gap-1 bg-slate-800/50 p-1 rounded-xl mb-8 w-full">
              {(['pomodoro', 'shortBreak', 'longBreak'] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => changeMode(m)}
                  className={`flex-1 py-1.5 text-[10px] font-bold tracking-wider uppercase rounded-lg transition-all ${
                    mode === m 
                      ? 'bg-slate-700 text-white shadow-sm' 
                      : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
                  }`}
                >
                  {m === 'pomodoro' ? 'Focus' : m === 'shortBreak' ? 'Short' : 'Long'}
                </button>
              ))}
            </div>

            {/* Timer Display */}
            <div className="relative mb-8">
               <div className={`absolute inset-0 blur-2xl opacity-20 rounded-full ${modeColors[mode].split(' ')[0]}`} />
               <div className="text-6xl font-mono font-black text-white relative z-10 tracking-widest tabular-nums">
                 {formatTime(timeLeft)}
               </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-4 mb-6">
              <button 
                onClick={resetTimer}
                className="w-10 h-10 flex items-center justify-center rounded-xl bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
                title="Reset Timer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              
              <button
                onClick={toggleTimer}
                className={`w-16 h-16 flex items-center justify-center rounded-2xl shadow-lg transition-transform hover:scale-105 active:scale-95 ${modeColors[mode]}`}
              >
                {isActive ? (
                  <Pause className="w-6 h-6 fill-current" />
                ) : (
                  <Play className="w-6 h-6 fill-current ml-1" />
                )}
              </button>
            </div>

            {/* Ambient Sound Dropdown */}
            <div className="w-full relative group">
              <div className="flex items-center justify-between bg-slate-800/80 border border-slate-700/50 rounded-xl px-3 py-2 cursor-pointer hover:bg-slate-700/80 transition-colors">
                <div className="flex items-center gap-2">
                  <Headphones className="w-4 h-4 text-slate-400" />
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">
                    Ambient Noise: <span className="text-emerald-400">{ambientSound !== 'none' ? ambientSound : 'Off'}</span>
                  </span>
                </div>
                <select
                  value={ambientSound}
                  onChange={(e) => setAmbientSound(e.target.value as AmbientSound)}
                  className="absolute inset-0 opacity-0 cursor-pointer text-sm w-full h-full"
                >
                  <option value="none">Off</option>
                  <option value="rain">Rain</option>
                  <option value="cafe">Cafe</option>
                  <option value="whiteNoise">White Noise</option>
                </select>
              </div>
            </div>

            {/* Progress indicator */}
            <div className="mt-6 flex items-center gap-2">
              {Array.from({ length: settings.longBreakInterval }).map((_, i) => (
                <div 
                  key={i} 
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i < (pomodoroCount % settings.longBreakInterval) 
                      ? modeColors['pomodoro'].split(' ')[0] 
                      : 'bg-slate-800'
                  }`} 
                />
              ))}
            </div>
            <div className="text-[10px] text-slate-500 mt-2 font-mono uppercase tracking-widest font-bold">
              Sessions Completed: {pomodoroCount}
            </div>
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

function SettingsPanel({ 
  settings, 
  onSave, 
  onClose 
}: { 
  settings: TimerSettings; 
  onSave: (s: TimerSettings) => void;
  onClose: () => void;
}) {
  const [localSettings, setLocalSettings] = useState(settings);

  const updateSetting = (key: keyof TimerSettings, value: number | boolean) => {
    setLocalSettings(prev => ({ ...prev, [key]: value }));
  };

  const formatMinutes = (seconds: number) => seconds / 60;
  const parseMinutes = (minutes: number) => minutes * 60;

  return (
    <div className="p-5 space-y-5">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Focus (min)</label>
          <input 
            type="number" 
            min="1" 
            max="60" 
            value={formatMinutes(localSettings.pomodoro)}
            onChange={(e) => updateSetting('pomodoro', parseMinutes(parseInt(e.target.value) || 25))}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm font-mono focus:outline-none focus:border-emerald-500"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Short Break</label>
          <input 
            type="number" 
            min="1" 
            max="30" 
            value={formatMinutes(localSettings.shortBreak)}
            onChange={(e) => updateSetting('shortBreak', parseMinutes(parseInt(e.target.value) || 5))}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm font-mono focus:outline-none focus:border-blue-500"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Long Break</label>
          <input 
            type="number" 
            min="1" 
            max="60" 
            value={formatMinutes(localSettings.longBreak)}
            onChange={(e) => updateSetting('longBreak', parseMinutes(parseInt(e.target.value) || 15))}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm font-mono focus:outline-none focus:border-indigo-500"
          />
        </div>
        <div className="space-y-1">
          <label className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Rounds</label>
          <input 
            type="number" 
            min="1" 
            max="10" 
            value={localSettings.longBreakInterval}
            onChange={(e) => updateSetting('longBreakInterval', parseInt(e.target.value) || 4)}
            className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm font-mono focus:outline-none focus:border-slate-500"
          />
        </div>
      </div>

      <div className="space-y-3 pt-2 border-t border-slate-700/50 mt-4">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Auto-start Breaks</span>
          <input 
            type="checkbox" 
            checked={localSettings.autoPlayBreak}
            onChange={(e) => updateSetting('autoPlayBreak', e.target.checked)}
            className="accent-emerald-500 w-4 h-4 bg-slate-800 border-slate-700 rounded"
          />
        </label>
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-[11px] font-bold uppercase tracking-wider text-slate-300">Auto-start Focus</span>
          <input 
            type="checkbox" 
            checked={localSettings.autoPlayPomodoro}
            onChange={(e) => updateSetting('autoPlayPomodoro', e.target.checked)}
            className="accent-emerald-500 w-4 h-4 bg-slate-800 border-slate-700 rounded"
          />
        </label>
        <div className="space-y-2 pt-2">
          <label className="text-[11px] font-bold uppercase tracking-wider text-slate-300 flex justify-between">
            <span>Chime Volume</span>
            <span className="text-emerald-400">{Math.round(localSettings.chimeVolume * 100)}%</span>
          </label>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={localSettings.chimeVolume}
            onChange={(e) => updateSetting('chimeVolume', parseFloat(e.target.value))}
            className="w-full accent-emerald-500"
          />
        </div>
      </div>

      <div className="pt-4 flex gap-2">
        <button 
          onClick={onClose}
          className="flex-1 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
        >
          Cancel
        </button>
        <button 
          onClick={() => onSave(localSettings)}
          className="flex-1 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-900 bg-emerald-500 hover:bg-emerald-400 rounded-xl transition-colors"
        >
          Save
        </button>
      </div>
    </div>
  );
}
