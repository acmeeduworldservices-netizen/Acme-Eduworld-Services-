import React, { useState, useRef, useEffect } from 'react';
import { Bot, X, Send, Sparkles, User, RefreshCw, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { FLAGSHIP_PROGRAMS, BUSINESS_DIVISIONS } from '../data';

interface AIChatWidgetProps {
  selectedProgramId: string | null;
  selectedDivisionId?: string | null;
  onApplyFormAutofill: (data: any) => void;
  accentColor?: string;
}

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  isStreaming?: boolean;
}

const THEME_MAP: Record<string, any> = {
  emerald: {
    bgFrom: 'from-emerald-500',
    bgTo: 'to-teal-600',
    text: 'text-emerald-400',
    textBase: 'text-emerald-200',
    border: 'border-emerald-500/50',
    headerBg: 'bg-emerald-950/80',
    headerBorder: 'border-emerald-900/50',
    iconBg: 'bg-emerald-900/50',
    shadow: 'shadow-emerald-500/30',
    hoverShadow: 'hover:shadow-emerald-500/50',
    buttonBg: 'bg-emerald-500/20',
    buttonHoverBg: 'hover:bg-emerald-500',
    userBubbleBg: 'bg-emerald-600/20',
    userBubbleBorder: 'border-emerald-500/10',
    userBubbleText: 'text-emerald-100',
    focusBorder: 'focus-within:border-emerald-500/50',
    statusDot: 'bg-green-500',
    pingGlow: 'bg-emerald-300'
  },
  blue: {
    bgFrom: 'from-blue-500',
    bgTo: 'to-sky-600',
    text: 'text-blue-400',
    textBase: 'text-blue-200',
    border: 'border-blue-500/50',
    headerBg: 'bg-blue-950/80',
    headerBorder: 'border-blue-900/50',
    iconBg: 'bg-blue-900/50',
    shadow: 'shadow-blue-500/30',
    hoverShadow: 'hover:shadow-blue-500/50',
    buttonBg: 'bg-blue-500/20',
    buttonHoverBg: 'hover:bg-blue-500',
    userBubbleBg: 'bg-blue-600/20',
    userBubbleBorder: 'border-blue-500/10',
    userBubbleText: 'text-blue-100',
    focusBorder: 'focus-within:border-blue-500/50',
    statusDot: 'bg-blue-500',
    pingGlow: 'bg-blue-300'
  },
  amber: {
    bgFrom: 'from-amber-500',
    bgTo: 'to-orange-600',
    text: 'text-amber-400',
    textBase: 'text-amber-200',
    border: 'border-amber-500/50',
    headerBg: 'bg-amber-950/80',
    headerBorder: 'border-amber-900/50',
    iconBg: 'bg-amber-900/50',
    shadow: 'shadow-amber-500/30',
    hoverShadow: 'hover:shadow-amber-500/50',
    buttonBg: 'bg-amber-500/20',
    buttonHoverBg: 'hover:bg-amber-500',
    userBubbleBg: 'bg-amber-600/20',
    userBubbleBorder: 'border-amber-500/10',
    userBubbleText: 'text-amber-100',
    focusBorder: 'focus-within:border-amber-500/50',
    statusDot: 'bg-orange-500',
    pingGlow: 'bg-amber-300'
  },
  sky: {
    bgFrom: 'from-sky-500',
    bgTo: 'to-purple-600',
    text: 'text-sky-400',
    textBase: 'text-sky-200',
    border: 'border-sky-500/50',
    headerBg: 'bg-sky-950/80',
    headerBorder: 'border-sky-900/50',
    iconBg: 'bg-sky-900/50',
    shadow: 'shadow-sky-500/30',
    hoverShadow: 'hover:shadow-sky-500/50',
    buttonBg: 'bg-sky-500/20',
    buttonHoverBg: 'hover:bg-sky-500',
    userBubbleBg: 'bg-sky-600/20',
    userBubbleBorder: 'border-sky-500/10',
    userBubbleText: 'text-sky-100',
    focusBorder: 'focus-within:border-sky-500/50',
    statusDot: 'bg-sky-400',
    pingGlow: 'bg-sky-300'
  },
  purple: {
    bgFrom: 'from-purple-500',
    bgTo: 'to-fuchsia-600',
    text: 'text-purple-400',
    textBase: 'text-purple-200',
    border: 'border-purple-500/50',
    headerBg: 'bg-purple-950/80',
    headerBorder: 'border-purple-900/50',
    iconBg: 'bg-purple-900/50',
    shadow: 'shadow-purple-500/30',
    hoverShadow: 'hover:shadow-purple-500/50',
    buttonBg: 'bg-purple-500/20',
    buttonHoverBg: 'hover:bg-purple-500',
    userBubbleBg: 'bg-purple-600/20',
    userBubbleBorder: 'border-purple-500/10',
    userBubbleText: 'text-purple-100',
    focusBorder: 'focus-within:border-purple-500/50',
    statusDot: 'bg-fuchsia-500',
    pingGlow: 'bg-purple-300'
  },
  rose: {
    bgFrom: 'from-rose-500',
    bgTo: 'to-pink-600',
    text: 'text-rose-400',
    textBase: 'text-rose-200',
    border: 'border-rose-500/50',
    headerBg: 'bg-rose-950/80',
    headerBorder: 'border-rose-900/50',
    iconBg: 'bg-rose-900/50',
    shadow: 'shadow-rose-500/30',
    hoverShadow: 'hover:shadow-rose-500/50',
    buttonBg: 'bg-rose-500/20',
    buttonHoverBg: 'hover:bg-rose-500',
    userBubbleBg: 'bg-rose-600/20',
    userBubbleBorder: 'border-rose-500/10',
    userBubbleText: 'text-rose-100',
    focusBorder: 'focus-within:border-rose-500/50',
    statusDot: 'bg-pink-500',
    pingGlow: 'bg-rose-300'
  },
  violet: {
    bgFrom: 'from-violet-500',
    bgTo: 'to-purple-600',
    text: 'text-violet-400',
    textBase: 'text-violet-200',
    border: 'border-violet-500/50',
    headerBg: 'bg-violet-950/80',
    headerBorder: 'border-violet-900/50',
    iconBg: 'bg-violet-900/50',
    shadow: 'shadow-violet-500/30',
    hoverShadow: 'hover:shadow-violet-500/50',
    buttonBg: 'bg-violet-500/20',
    buttonHoverBg: 'hover:bg-violet-500',
    userBubbleBg: 'bg-violet-600/20',
    userBubbleBorder: 'border-violet-500/10',
    userBubbleText: 'text-violet-100',
    focusBorder: 'focus-within:border-violet-500/50',
    statusDot: 'bg-violet-400',
    pingGlow: 'bg-violet-300'
  },
  teal: {
    bgFrom: 'from-teal-500',
    bgTo: 'to-emerald-600',
    text: 'text-teal-400',
    textBase: 'text-teal-200',
    border: 'border-teal-500/50',
    headerBg: 'bg-teal-950/80',
    headerBorder: 'border-teal-900/50',
    iconBg: 'bg-teal-900/50',
    shadow: 'shadow-teal-500/30',
    hoverShadow: 'hover:shadow-teal-500/50',
    buttonBg: 'bg-teal-500/20',
    buttonHoverBg: 'hover:bg-teal-500',
    userBubbleBg: 'bg-teal-600/20',
    userBubbleBorder: 'border-teal-500/10',
    userBubbleText: 'text-teal-100',
    focusBorder: 'focus-within:border-teal-500/50',
    statusDot: 'bg-teal-400',
    pingGlow: 'bg-teal-300'
  },
  sunset: {
    bgFrom: 'from-pink-500',
    bgTo: 'to-rose-600',
    text: 'text-pink-400',
    textBase: 'text-pink-200',
    border: 'border-pink-500/50',
    headerBg: 'bg-pink-950/80',
    headerBorder: 'border-pink-900/50',
    iconBg: 'bg-pink-900/50',
    shadow: 'shadow-pink-500/30',
    hoverShadow: 'hover:shadow-pink-500/50',
    buttonBg: 'bg-pink-500/20',
    buttonHoverBg: 'hover:bg-pink-500',
    userBubbleBg: 'bg-pink-600/20',
    userBubbleBorder: 'border-pink-500/10',
    userBubbleText: 'text-pink-100',
    focusBorder: 'focus-within:border-pink-500/50',
    statusDot: 'bg-pink-500',
    pingGlow: 'bg-pink-300'
  },
  aurora: {
    bgFrom: 'from-indigo-500',
    bgTo: 'to-teal-600',
    text: 'text-indigo-400',
    textBase: 'text-indigo-200',
    border: 'border-indigo-500/50',
    headerBg: 'bg-indigo-950/80',
    headerBorder: 'border-indigo-900/50',
    iconBg: 'bg-indigo-900/50',
    shadow: 'shadow-indigo-500/30',
    hoverShadow: 'hover:shadow-indigo-500/50',
    buttonBg: 'bg-indigo-500/20',
    buttonHoverBg: 'hover:bg-indigo-500',
    userBubbleBg: 'bg-indigo-600/20',
    userBubbleBorder: 'border-indigo-500/10',
    userBubbleText: 'text-indigo-100',
    focusBorder: 'focus-within:border-indigo-500/50',
    statusDot: 'bg-teal-450',
    pingGlow: 'bg-indigo-300'
  }
};

export default function AIChatWidget({ selectedProgramId, selectedDivisionId, onApplyFormAutofill, accentColor }: AIChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const activeProgram = FLAGSHIP_PROGRAMS.find(p => p.id === selectedProgramId);
  const activeDivision = BUSINESS_DIVISIONS.find(d => d.id === selectedDivisionId);

  // Reload session helper to soft-restart the assistant instance
  const handleReloadSession = () => {
    setIsLoading(true);
    setMessages([
      {
        id: 'system-reset',
        role: 'assistant',
        content: '🔄 System refreshed. Re-establishing high-fidelity advisory stream...'
      }
    ]);
    setTimeout(() => {
      setMessages([
        {
          id: 'welcome',
          role: 'assistant',
          content: 'Welcome to ACME EduWorld! I am your AI Advisory Assistant. How can I guide you with your educational and curriculum needs today?'
        }
      ]);
      setIsLoading(false);
    }, 600);
  };

  // Fallback program colors if no division active (based on known flagship program associations or index)
  let baseColorName = accentColor || 'emerald'; // default 
  if (activeDivision?.colorTheme && !accentColor) {
    baseColorName = activeDivision.colorTheme;
  } else if (activeProgram && !accentColor) {
    // Arbitrary color mapping for flagship programs if no division is explicitly set
    const programIndex = FLAGSHIP_PROGRAMS.findIndex(p => p.id === activeProgram.id);
    const colors = ['emerald', 'blue', 'amber', 'sky', 'purple', 'rose'];
    baseColorName = colors[programIndex % colors.length];
  }

  const themeVars = THEME_MAP[baseColorName] || THEME_MAP['emerald'];

  const programContext = activeProgram 
    ? `The user is currently viewing the program "${activeProgram.name}" (ID: ${activeProgram.id}). Keep this context in mind if they ask questions.` 
    : (activeDivision ? `The user is exploring the business division "${activeDivision.name}".` : "The user is browsing the ACME EduWorld portal.");

  // Scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  // Initial greeting
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{
        id: 'welcome',
        role: 'assistant',
        content: `Welcome to ACME EduWorld! I am your AI Advisory Assistant. How can I guide you with your educational and curriculum needs today?`
      }]);
    }
  }, []);

  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputVal.trim() || isLoading) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: inputVal.trim() };
    const newMessages = [...messages, userMsg];
    
    setMessages(newMessages);
    setInputVal('');
    setIsLoading(true);

    try {
      // Create a context message to silently pass the program state to the AI
      const systemContextMessage = {
        role: 'user',
        content: `[SYSTEM_CONTEXT: ${programContext}]`
      };

      const payloadUrl = '/api/chat';
      
      const response = await fetch(payloadUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [systemContextMessage, ...newMessages.map(m => ({
            role: m.role,
            content: m.content
          }))]
        })
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();
      
      // Check for FORM_AUTOFILL_SPEC
      let replyText = data.reply || "I'm sorry, I couldn't process that.";
      const autofillMatch = replyText.match(/FORM_AUTOFILL_SPEC\s*```json\s*([\s\S]*?)\s*```/);
      
      if (autofillMatch && autofillMatch[1]) {
        try {
          const autofillData = JSON.parse(autofillMatch[1]);
          onApplyFormAutofill(autofillData);
          // Remove from display text
          replyText = replyText.replace(/FORM_AUTOFILL_SPEC\s*```json\s*[\s\S]*?\s*```/, '').trim();
        } catch (err) {
          console.error("Failed to parse autofill spec", err);
        }
      }

      const aiMsg: Message = { id: (Date.now() + 1).toString(), role: 'assistant', content: replyText };
      setMessages(prev => [...prev, aiMsg]);

    } catch (error) {
      console.error(error);
      const errMsg: Message = { 
        id: (Date.now() + 1).toString(), 
        role: 'assistant', 
        content: 'I encountered a connection error. Please ensure you have set the GEMINI_API_KEY environment variable and try again.' 
      };
      setMessages(prev => [...prev, errMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="fixed bottom-24 right-6 z-40 flex flex-col items-end pointer-events-none">
        
        {/* Chat Widget Dialog */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="bg-slate-900 border border-slate-700/60 rounded-2xl shadow-2xl overflow-hidden w-[350px] sm:w-[400px] mb-4 pointer-events-auto flex flex-col h-[520px] max-h-[80vh]"
            >
              {/* Header */}
              <div className={`${themeVars.headerBg} border-b ${themeVars.headerBorder} p-4 flex items-center justify-between shrink-0 transition-colors duration-300`}>
                <div className={`flex items-center gap-3 ${themeVars.text}`}>
                  <div className={`${themeVars.iconBg} p-2 rounded-xl relative`}>
                    <Bot className="w-5 h-5" />
                    <span className={`absolute -top-1 -right-1 w-2.5 h-2.5 ${themeVars.statusDot} rounded-full border border-slate-900 animate-pulse`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-100 leading-tight">ACME AI Advisor</h3>
                    <p className={`text-[10px] ${themeVars.text} font-mono`}>Curriculum Assistant</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handleReloadSession}
                    className="text-slate-400 hover:text-emerald-400 p-2 rounded-lg hover:bg-slate-800/60 transition-colors cursor-pointer select-none"
                    title="Reload AI advisory Assistant Session"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsOpen(false)}
                    className="text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800/60 transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Messages Area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-950 scrollbar-thin scrollbar-thumb-slate-800">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex items-end gap-2.5 ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}
                  >
                    <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
                      msg.role === 'user' 
                        ? `${themeVars.userBubbleBg} ${themeVars.text}` 
                        : `${themeVars.buttonBg} ${themeVars.text}`
                    }`}>
                      {msg.role === 'user' ? <User className="w-3.5 h-3.5" /> : <Sparkles className="w-3.5 h-3.5" />}
                    </div>
                    
                    <div className={`max-w-[80%] rounded-2xl p-3 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? `${themeVars.userBubbleBg} border ${themeVars.userBubbleBorder} ${themeVars.userBubbleText} rounded-br-none`
                        : 'bg-slate-800/80 border border-slate-700/50 text-slate-200 rounded-bl-none'
                    }`}>
                      {msg.content}
                    </div>
                  </div>
                ))}
                
                {isLoading && (
                  <div className="flex items-end gap-2.5">
                    <div className={`w-6 h-6 rounded-lg ${themeVars.buttonBg} ${themeVars.text} flex items-center justify-center shrink-0`}>
                      <Sparkles className="w-3.5 h-3.5" />
                    </div>
                    <div className="bg-slate-800/80 border border-slate-700/50 rounded-2xl rounded-bl-none p-3">
                      <div className="flex gap-1.5 items-center h-4">
                        <span className={`w-1.5 h-1.5 ${themeVars.statusDot} rounded-full animate-bounce`} style={{ animationDelay: '0ms' }} />
                        <span className={`w-1.5 h-1.5 ${themeVars.statusDot} rounded-full animate-bounce`} style={{ animationDelay: '150ms' }} />
                        <span className={`w-1.5 h-1.5 ${themeVars.statusDot} rounded-full animate-bounce`} style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input Area */}
              <div className="p-3 bg-slate-900 border-t border-slate-800">
                <form 
                  onSubmit={handleSend}
                  className={`flex items-center gap-2 bg-slate-950 border border-slate-750 ${themeVars.focusBorder} rounded-xl px-2 py-1.5 transition-colors`}
                >
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    placeholder="Ask about programs & courses..."
                    className="flex-1 bg-transparent border-none focus:outline-none text-sm text-white placeholder-slate-500 px-2 min-w-0"
                    disabled={isLoading}
                  />
                  <button
                    type="submit"
                    disabled={!inputVal.trim() || isLoading}
                    className={`w-8 h-8 rounded-lg ${themeVars.buttonBg} ${themeVars.buttonHoverBg} hover:text-slate-900 ${themeVars.text} flex items-center justify-center transition-colors disabled:opacity-50 disabled:${themeVars.buttonBg} disabled:hover:text-current`}
                  >
                    <Send className="w-4 h-4 ml-0.5" />
                  </button>
                </form>
                <div className="text-center mt-2">
                   <p className="text-[9px] font-mono text-slate-500 uppercase tracking-widest">
                     Powered by Gemini AI Engine
                   </p>
                </div>
              </div>

            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Button Vector */}
        {!isOpen && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onHoverStart={() => setIsHovered(true)}
            onHoverEnd={() => setIsHovered(false)}
            onClick={() => setIsOpen(true)}
            className={`flex items-center justify-center pointer-events-auto bg-gradient-to-br ${themeVars.bgFrom} ${themeVars.bgTo} text-slate-950 w-14 h-14 rounded-full shadow-2xl ${themeVars.shadow} ${themeVars.hoverShadow} border border-white/10 cursor-pointer relative transition-colors duration-500`}
          >
            <Bot className="w-6 h-6" />
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full ${themeVars.pingGlow} opacity-75`} />
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400 border border-slate-900" />
            </span>
          </motion.button>
        )}
      </div>
    </>
  );
}
