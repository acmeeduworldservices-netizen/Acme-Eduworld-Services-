/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Send, 
  Trash2, 
  FileCheck, 
  Printer, 
  FileText, 
  HelpCircle, 
  CheckCircle, 
  Sparkles,
  Building2,
  Mail,
  Phone,
  Bot,
  Cpu,
  RefreshCw,
  ArrowRight,
  MessageSquare,
  Sparkle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS_DIVISIONS, FLAGSHIP_PROGRAMS } from '../data';
import { AcademicInquiry } from '../types';

interface InquiryPortalProps {
  compiledQueryData: any;
  setCompiledQueryData: (data: any) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const PRESET_PROMPTS = [
  { label: '🚀 Find STEM paths for kids', text: 'Which program or STEM Hub focus do you recommend for pre-university candidates wishing to excel in engineering paths?' },
  { label: '📚 Compare Teacher trainings', text: 'How does the Teacher\'s Excellence program differ from STEM and how do workshops impact active classrooms?' },
  { label: '💼 Career Placement help', text: 'I am a recent graduate seeking cloud credentials. What is the scope of the Graduate Employability Sprints?' },
  { label: '🏛️ Enterprise sponsor options', text: 'Does ACME provide specialized pricing licensing or dual coaching structures for whole academic sponsors/schools?' }
];

export default function InquiryPortal({ compiledQueryData, setCompiledQueryData }: InquiryPortalProps) {
  // Form view or Chat view mode
  const [activeMode, setActiveMode] = useState<'form' | 'chat'>('form');

  // Form States
  const [clientType, setClientType] = useState<'student' | 'educator' | 'institution' | 'corporation'>('student');
  const [clientName, setClientName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDivisionId, setPreferredDivisionId] = useState(BUSINESS_DIVISIONS[0].id);
  const [programChoiceId, setProgramChoiceId] = useState('');
  const [message, setMessage] = useState('');

  // Chat refinement states
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: 'Hello! I am your ACME Academic Advisory Advisor, powered by Gemini. Ask me any questions about our specialized coaching strategies, pedagogical certifications, or employability accelerators. As we converse, I can extract and auto-populate your inquiry proposal below!'
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isChatLoading, setIsChatLoading] = useState(false);
  const [latestAutofillSpec, setLatestAutofillSpec] = useState<any>(null);

  // Storage states
  const [pastInquiries, setPastInquiries] = useState<AcademicInquiry[]>([]);
  const [selectedInquiryId, setSelectedInquiryId] = useState<string | null>(null);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll under messages updates
  useEffect(() => {
    if (activeMode === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, activeMode]);

  // Handle incoming compiled data sync
  useEffect(() => {
    if (compiledQueryData) {
      if (compiledQueryData.divisionId) {
        setPreferredDivisionId(compiledQueryData.divisionId);
      }
      if (compiledQueryData.programId) {
        setProgramChoiceId(compiledQueryData.programId);
      }
      if (compiledQueryData.message) {
        setMessage(compiledQueryData.message);
      }
      // Reset the compile sync once applied
      setCompiledQueryData(null);
      setFeedbackMsg("Successfully loaded configuration from active planning calculators.");
      setTimeout(() => setFeedbackMsg(''), 6000);
    }
  }, [compiledQueryData, setCompiledQueryData]);

  // Read saved local histories
  useEffect(() => {
    try {
      const saved = localStorage.getItem('acme_academic_inquiries');
      if (saved) {
        setPastInquiries(JSON.parse(saved));
      }
    } catch (e) {
      console.warn("Could not read local storage audits", e);
    }
  }, []);

  const saveInquiries = (list: AcademicInquiry[]) => {
    try {
      localStorage.setItem('acme_academic_inquiries', JSON.stringify(list));
      setPastInquiries(list);
    } catch (e) {
      console.error("Could not write local storage inquiries", e);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!clientName.trim() || !email.trim() || !phone.trim() || !message.trim()) {
      alert("Please complete all required fields (Name, Email, Telephone, Particulars) to submit.");
      return;
    }

    const newInquiry: AcademicInquiry = {
      id: `ACME-INQ-${Date.now()}`,
      clientType,
      clientName,
      email,
      phone,
      preferredDivisionId,
      programChoiceId: programChoiceId || undefined,
      message,
      dateSubmitted: new Date().toLocaleDateString('en-GB') + ' ' + new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }),
      isCustomProposal: message.includes('Interactive') || message.includes('Selected Services') || message.includes('Autofilled')
    };

    const updatedList = [newInquiry, ...pastInquiries];
    saveInquiries(updatedList);
    setSelectedInquiryId(newInquiry.id);

    // Reset inputs
    setClientName('');
    setEmail('');
    setPhone('');
    setProgramChoiceId('');
    setMessage('');

    setFeedbackMsg("Inquiry registered! Your corporate draft proposal brief is compiled and displayed below.");
    setTimeout(() => setFeedbackMsg(''), 8000);
  };

  const handleDeleteInquiry = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!confirm("Are you sure you want to delete this drafted proposal brief from history?")) return;
    const updated = pastInquiries.filter(i => i.id !== id);
    saveInquiries(updated);
    if (selectedInquiryId === id) {
      setSelectedInquiryId(null);
    }
  };

  const printProposal = () => {
    window.print();
  };

  // Helper to extract JSON specifications from Gemini API raw text
  const parseAutofillSpec = (rawText: string) => {
    const marker = "FORM_AUTOFILL_SPEC";
    const markerIndex = rawText.indexOf(marker);
    if (markerIndex === -1) return null;

    try {
      const afterMarker = rawText.substring(markerIndex + marker.length);
      // Attempt to extract json backtick pattern
      const jsonBlockRegex = /```json\s*(\{[\s\S]*?\})\s*```/;
      const match = afterMarker.match(jsonBlockRegex);
      if (match && match[1]) {
        return JSON.parse(match[1].trim());
      }
      // Fallback: search for braces
      const firstBrace = afterMarker.indexOf('{');
      const lastBrace = afterMarker.lastIndexOf('}');
      if (firstBrace !== -1 && lastBrace !== -1 && lastBrace > firstBrace) {
        const candidateStr = afterMarker.substring(firstBrace, lastBrace + 1);
        return JSON.parse(candidateStr.trim());
      }
    } catch (e) {
      console.warn("Autofill parsing failed:", e);
    }
    return null;
  };

  // Get viewable response clean of JSON meta codes
  const getCleanedResponse = (rawText: string) => {
    const marker = "FORM_AUTOFILL_SPEC";
    const idx = rawText.indexOf(marker);
    if (idx !== -1) {
      return rawText.substring(0, idx).trim();
    }
    return rawText;
  };

  // Submit query callback to server API
  const submitChatQuery = async (queryText: string) => {
    if (!queryText.trim()) return;

    const userMsg: ChatMessage = {
      id: `chat-usr-${Date.now()}`,
      role: 'user',
      content: queryText
    };

    setChatHistory(prev => [...prev, userMsg]);
    setUserInput('');
    setIsChatLoading(true);

    try {
      const chatContext = chatHistory.concat(userMsg).map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: chatContext })
      });

      if (!res.ok) {
        throw new Error('API server returned error code during interactive chat');
      }

      const data = await res.json();
      const replyRaw = data.reply;
      const cleanReply = getCleanedResponse(replyRaw);
      const spec = parseAutofillSpec(replyRaw);

      setChatHistory(prev => [...prev, {
        id: `chat-gem-${Date.now()}`,
        role: 'assistant',
        content: cleanReply
      }]);

      if (spec) {
        setLatestAutofillSpec(spec);
      }
    } catch (error: any) {
      console.error("Chat communication failure:", error);
      setChatHistory(prev => [...prev, {
        id: `chat-err-${Date.now()}`,
        role: 'assistant',
        content: '⚠️ Failed to contact advisory service. Please ensure server environment is running or check your internet link.'
      }]);
    } finally {
      setIsChatLoading(false);
    }
  };

  // Populate suggestion state back online
  const handleApplyAutofill = () => {
    if (!latestAutofillSpec) return;

    if (latestAutofillSpec.clientClassification) {
      setClientType(latestAutofillSpec.clientClassification);
    }
    if (latestAutofillSpec.recommendedProgramId) {
      setProgramChoiceId(latestAutofillSpec.recommendedProgramId);
      // Auto assign matching business division
      if (latestAutofillSpec.recommendedProgramId === 'future-leaders') {
        setPreferredDivisionId('coaching-division');
      } else if (latestAutofillSpec.recommendedProgramId === 'teachers-excellence') {
        setPreferredDivisionId('training-division');
      } else if (latestAutofillSpec.recommendedProgramId === 'graduate-employability' || latestAutofillSpec.recommendedProgramId === 'stem-innovation') {
        setPreferredDivisionId('research-and-sprints');
      }
    }
    if (latestAutofillSpec.draftMessage) {
      setMessage(`[Autofilled via Gemini Specialist Recommendation]\n\n${latestAutofillSpec.draftMessage}`);
    }

    setLatestAutofillSpec(null);
    setActiveMode('form');
    setFeedbackMsg("Success! Gemini recommendation loaded. Review and complete contact information to register.");
    setTimeout(() => setFeedbackMsg(''), 6000);
  };

  // Get active selected inquiry for previewing the business document
  const activePreview = pastInquiries.find(i => i.id === selectedInquiryId) || pastInquiries[0];

  return (
    <div id="inquiry-portal-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
      
      {/* Editorial Header */}
      <div className="text-center max-w-3xl mx-auto mb-10">
        <h2 className="font-display font-extrabold text-3xl text-slate-950 tracking-tight">Institutional Inquiry Corridor & Proposal Desk</h2>
        <div className="w-20 h-1.5 bg-emerald-600 mx-auto mt-3 rounded-full" />
        <p className="text-slate-600 mt-4 leading-relaxed font-sans text-md">
          Formalize cooperation mandates or request localized student intake plans. Register inquiries below using our unified CRM deck. Submitted briefs are automatically saved to your draft portfolio database.
        </p>
      </div>

      {feedbackMsg && (
        <div className="max-w-4xl mx-auto mb-6 bg-emerald-50 border border-emerald-300 text-emerald-950 px-4 py-3.5 rounded-lg text-xs leading-relaxed font-bold flex items-center gap-2 animate-pulse">
          <Sparkles className="w-4 h-4 text-emerald-650" />
          <span>{feedbackMsg}</span>
        </div>
      )}

      {/* Grid container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Proposal desk tabs (Form or Gemini Assistant Chat) */}
        <div className="lg:col-span-12 xl:col-span-7 bg-white border border-slate-200 rounded-xl p-6 md:p-8 shadow-xs">
          
          {/* Internal Tab Selection bar with responsive metrics */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6 gap-3">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-emerald-600" />
              <h3 className="font-display font-extrabold text-sm sm:text-md text-slate-900 tracking-tight">Formulation Corridor</h3>
            </div>

            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-250 shrink-0">
              <button
                type="button"
                onClick={() => setActiveMode('form')}
                className={`px-3 py-1.5 rounded-lg text-[10.5px] font-bold font-mono transition-all cursor-pointer ${
                  activeMode === 'form'
                    ? 'bg-white text-slate-900 shadow-xs border border-slate-200'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                Intake Form
              </button>
              <button
                type="button"
                onClick={() => setActiveMode('chat')}
                className={`px-3 py-1.5 rounded-lg text-[10.5px] font-bold font-mono transition-all flex items-center gap-1 cursor-pointer relative ${
                  activeMode === 'chat'
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                <Sparkle className="w-3 h-3 text-amber-400 animate-spin" />
                <span>AI Refiner</span>
                {latestAutofillSpec && (
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping absolute -top-0.5 -right-0.5" />
                )}
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            {activeMode === 'form' ? (
              <motion.div
                key="form-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
              >
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  
                  {/* Client Classification selection */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-extrabold block">Classification Segment</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                      {[
                        { id: 'student', label: 'Primary/Prep Candidate' },
                        { id: 'educator', label: 'Professional/Teacher' },
                        { id: 'institution', label: 'Academic Sponsor' },
                        { id: 'corporation', label: 'Enterprise/Company' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setClientType(item.id as any)}
                          className={`px-1 py-2 rounded-lg text-[10px] font-bold uppercase tracking-wider text-center border transition-all cursor-pointer ${
                            clientType === item.id
                              ? 'bg-emerald-600/10 border-emerald-600 text-emerald-800 font-extrabold'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {item.label.split('/')[0]}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Inputs grid Name email phone */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-extrabold block">Inquirer Identity Name <span className="text-rose-550">*</span></label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Kolawole Davies / ACME Zenith School"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 focus:border-emerald-600 focus:bg-white rounded-lg py-2.5 px-3 text-xs focus:outline-hidden transition-all text-slate-900 font-medium"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-extrabold block">Directorate Contact Email <span className="text-rose-550">*</span></label>
                      <input
                        type="email"
                        required
                        placeholder="e.g. principal@academicmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 focus:border-emerald-600 focus:bg-white rounded-lg py-2.5 px-3 text-xs focus:outline-hidden transition-all text-slate-900 font-medium"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-extrabold block">Telephone / Callback Line <span className="text-rose-550">*</span></label>
                      <input
                        type="tel"
                        required
                        placeholder="e.g. +234 81 2345 6789"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 focus:border-emerald-600 focus:bg-white rounded-lg py-2.5 px-3 text-xs focus:outline-hidden transition-all text-slate-900 font-medium"
                      />
                    </div>

                    {/* Target division drop-down select */}
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-extrabold block">Target Corporate Unit</label>
                      <select
                        value={preferredDivisionId}
                        onChange={(e) => setPreferredDivisionId(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-250 focus:border-emerald-600 focus:bg-white rounded-lg py-2.5 px-3 text-xs focus:outline-hidden transition-all text-slate-900 font-medium"
                      >
                        {BUSINESS_DIVISIONS.map((div) => (
                          <option key={div.id} value={div.id}>
                            {div.name}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Program association drop-to-select optional */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-bold block">Associated Flagship program (Optional)</label>
                    <select
                      value={programChoiceId}
                      onChange={(e) => setProgramChoiceId(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-250 focus:border-emerald-600 focus:bg-white rounded-lg py-2.5 px-3 text-xs focus:outline-hidden transition-all text-slate-900 font-medium"
                    >
                      <option value="">No associated flagship program — General Inquiry</option>
                      {FLAGSHIP_PROGRAMS.map((prog) => (
                        <option key={prog.id} value={prog.id}>
                          {prog.name} ({prog.id === 'teachers-excellence' ? 'TEP' : prog.id === 'graduate-employability' ? 'GEP' : 'Advisory'})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Deep message particulars area */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-wider uppercase text-slate-500 font-extrabold block">Brief specifications / requested support details <span className="text-rose-550">*</span></label>
                    <textarea
                      rows={5}
                      required
                      placeholder="Describe your student parameters, school licensing goals, monitoring models, research subjects or publish draft formats required from ACME..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-250 focus:border-emerald-600 focus:bg-white rounded-lg py-2.5 px-3 text-xs focus:outline-hidden transition-all text-slate-900 font-medium"
                    />
                  </div>

                  {/* Actions submit */}
                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs tracking-wider uppercase py-3.5 rounded-lg flex items-center justify-center gap-2.5 transition-all shadow-md cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-emerald-200" />
                    <span>Compile And Log Corporate Proposal</span>
                  </button>

                </form>
              </motion.div>
            ) : (
              <motion.div
                key="chat-view"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2 }}
                className="space-y-4"
              >
                {/* AI banner */}
                <div className="p-3 bg-slate-900 text-white rounded-xl flex items-center justify-between gap-3 text-xs border border-slate-800">
                  <div className="flex items-center gap-2">
                    <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg text-white">
                      <Bot className="w-4 h-4 shrink-0" />
                    </div>
                    <div>
                      <span className="font-bold block tracking-tight">Interactive Gemini Refinement Desk</span>
                      <span className="text-[10px] font-mono text-slate-400">Ask advisory, specify desires, and auto-build form.</span>
                    </div>
                  </div>
                  <HelpCircle className="w-4 h-4 text-slate-500 hidden sm:block shrink-0" />
                </div>

                {/* Subtitle Sync/Suggestions Drawer (if extracted spec exists) */}
                <AnimatePresence>
                  {latestAutofillSpec && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="p-4 bg-gradient-to-br from-amber-50 to-emerald-50 border border-emerald-250 rounded-xl space-y-3 shadow-2xs"
                    >
                      <div className="flex items-center gap-1.5 text-emerald-805">
                        <Sparkles className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span className="text-xs font-black uppercase font-mono tracking-wider">Gemini Model Proposal Recommendation Formulated</span>
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-650 font-mono">
                        <div>
                          <span className="text-slate-400 font-extrabold block">RECOMMENDED PROGRAM:</span>
                          <span className="font-bold text-slate-800 block">
                            {latestAutofillSpec.recommendedProgramId ? (
                              FLAGSHIP_PROGRAMS.find(p => p.id === latestAutofillSpec.recommendedProgramId)?.name || latestAutofillSpec.recommendedProgramId
                            ) : 'General Advisory'}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 font-extrabold block">CLIENT SEGMENT:</span>
                          <span className="font-bold text-slate-800 uppercase block">
                            {latestAutofillSpec.clientClassification || 'General'}
                          </span>
                        </div>
                      </div>
                      
                      <div className="p-2.5 bg-white border border-slate-200 rounded-lg text-xs italic text-slate-600 whitespace-pre-line leading-relaxed">
                        {latestAutofillSpec.draftMessage}
                      </div>

                      <button
                        type="button"
                        onClick={handleApplyAutofill}
                        className="w-full py-2 bg-slate-900 text-white font-mono hover:bg-emerald-650 hover:text-white transition-all rounded-lg text-[10.5px] font-extrabold tracking-wider uppercase flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                      >
                        <span>🪄 Populate Selection & Auto-Fill Draft form</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Chatbox messages frame */}
                <div className="border border-slate-200 rounded-xl max-h-[290px] overflow-y-auto p-4 space-y-3 bg-slate-50/50">
                  {chatHistory.map((m) => {
                    const isAsst = m.role === 'assistant';
                    return (
                      <div key={m.id} className={`flex gap-3 max-w-[85%] ${isAsst ? 'self-start mr-auto' : 'self-end ml-auto flex-row-reverse'}`}>
                        <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                          isAsst 
                            ? 'bg-gradient-to-br from-emerald-650 to-teal-700 text-white border border-emerald-600'
                            : 'bg-slate-300 text-slate-700 border border-slate-400/40 font-mono text-[10px] font-extrabold'
                        }`}>
                          {isAsst ? <Bot className="w-4 h-4" /> : 'ME'}
                        </div>
                        <div className={`p-3 rounded-2xl text-[12px] leading-relaxed relative ${
                          isAsst 
                            ? 'bg-white border border-slate-200 text-slate-800 shadow-2xs rounded-tl-none'
                            : 'bg-emerald-600 text-white rounded-tr-none shadow-2xs font-medium'
                        }`}>
                          <p className="whitespace-pre-line">{m.content}</p>
                        </div>
                      </div>
                    );
                  })}

                  {isChatLoading && (
                    <div className="flex gap-2 items-center self-start text-slate-400 font-mono text-[9.5px]">
                      <RefreshCw className="w-3.5 h-3.5 animate-spin text-emerald-650 shrink-0" />
                      <span>Gemini is compiling recommendations, please wait...</span>
                    </div>
                  )}
                  <div ref={chatEndRef} />
                </div>

                {/* Quick Prompts row */}
                <div className="space-y-1">
                  <span className="text-[9.5px] font-mono font-extrabold tracking-wider text-slate-400 uppercase">Quick advisor topics:</span>
                  <div className="flex flex-wrap gap-1.5">
                    {PRESET_PROMPTS.map((pre, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => submitChatQuery(pre.text)}
                        className="px-2.5 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-[10px] text-left rounded-lg transition-all border border-slate-200 cursor-pointer max-w-full font-sans font-medium hover:border-emerald-500/30"
                      >
                        {pre.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Input slot */}
                <div className="flex items-center gap-2 border border-slate-250 hover:border-emerald-600 focus-within:border-emerald-600 focus-within:ring-2 focus-within:ring-emerald-50/50 p-1.5 bg-white rounded-xl transition-all">
                  <input
                    type="text"
                    placeholder="e.g. Which path certifications are best for software developers?"
                    value={userInput}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        submitChatQuery(userInput);
                      }
                    }}
                    onChange={(e) => setUserInput(e.target.value)}
                    className="flex-1 bg-transparent px-2.5 text-xs focus:outline-hidden text-slate-900"
                    disabled={isChatLoading}
                  />
                  <button
                    type="button"
                    onClick={() => submitChatQuery(userInput)}
                    disabled={isChatLoading || !userInput.trim()}
                    className="p-2.5 bg-slate-900 hover:bg-emerald-650 text-white disabled:bg-slate-150 disabled:text-slate-400 rounded-lg cursor-pointer transition-colors"
                    aria-label="Send advice query"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>

              </motion.div>
            )}
          </AnimatePresence>

        </div>

        {/* Right Side: Submitted Brief Documents Portfolio list and active previewer */}
        <div className="lg:col-span-12 xl:col-span-5 space-y-6">
          
          {/* Historical Portfolio Index */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 shadow-xs">
            <h4 className="text-[10px] font-mono tracking-widest text-[#5e6677] uppercase font-bold px-1.5 py-1 mb-2">My Draft Proposals Portfolio</h4>
            
            {pastInquiries.length === 0 ? (
              <div className="text-center py-8 text-slate-500 text-xs">
                <FileText className="w-8 h-8 mx-auto mb-2 opacity-25" />
                <span>No active proposal blueprints drafted. Complete the intake form to register one.</span>
              </div>
            ) : (
              <div className="space-y-1.5 max-h-48 overflow-y-auto">
                {pastInquiries.map((inq) => {
                  const isSelected = selectedInquiryId === inq.id || (!selectedInquiryId && pastInquiries[0].id === inq.id);
                  return (
                    <div
                      key={inq.id}
                      onClick={() => setSelectedInquiryId(inq.id)}
                      className={`p-3 rounded-lg border transition-all cursor-pointer flex justify-between items-center gap-3 ${
                        isSelected
                          ? 'bg-white border-emerald-600 ring-1 ring-emerald-600/10'
                          : 'bg-transparent border-transparent hover:bg-white hover:border-slate-200'
                      }`}
                    >
                      <div className="min-w-0">
                        <span className="text-[9.5px] font-mono font-bold text-slate-500 block truncate">{inq.id}</span>
                        <span className="text-xs font-semibold text-slate-900 block truncate mt-0.5">{inq.clientName}</span>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {inq.isCustomProposal && (
                          <span className="text-[8.5px] uppercase font-bold bg-amber-50 text-amber-850 border border-amber-200 px-1 rounded font-mono">
                            SPEC
                          </span>
                        )}
                        <button
                          onClick={(e) => handleDeleteInquiry(inq.id, e)}
                          className="p-1.5 rounded text-slate-400 hover:text-rose-600 hover:bg-slate-100 transition-colors cursor-pointer"
                          aria-label="Delete draft proposal from index"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Document Preview layout */}
          {activePreview && (
            <div id="corporate-proposal-document" className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 shadow-xl space-y-6 relative block animate-fade-in print:bg-white print:text-black print:p-0 print:border-none print:shadow-none">
              
              {/* Micro printable header styling */}
              <div className="border-b border-slate-800 pb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[8.5px] font-mono tracking-widest text-emerald-400 uppercase font-black">
                    OFFICIAL CORRESPONDENCE BRIEF
                  </span>
                  <h4 className="font-display font-extrabold text-sm text-white mt-1 leading-tight">
                    {activePreview.id}
                  </h4>
                </div>
                <button
                  onClick={printProposal}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-750 border border-slate-700 text-slate-200 hover:text-white rounded-md text-[10.5px] font-bold tracking-wide uppercase flex items-center gap-1.5 self-start transition-all cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print Document</span>
                </button>
              </div>

              {/* Company watermark block */}
              <div className="space-y-4 font-sans">
                <div className="grid grid-cols-2 gap-4 text-[11px] font-mono text-slate-400">
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-[#5e6677] block">SENDER PARTICULARS</span>
                    <span className="font-semibold text-slate-200 mt-1 block truncate">{activePreview.clientName}</span>
                    <span className="block truncate mt-0.5">{activePreview.email}</span>
                    <span className="block truncate">{activePreview.phone}</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-[#5e6677] block">LIAISON AGENCY RECEIPENT</span>
                    <span className="font-semibold text-slate-200 mt-1 block">ACME EduWorld Services HQ</span>
                    <span className="block text-emerald-400">RC No: 1948293</span>
                    <span className="block text-slate-500">Submitted: {activePreview.dateSubmitted}</span>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-4 space-y-1.5">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-[#5e6677] block">TARGET CORPORATE DEPT AREA</span>
                  <span className="font-display font-bold text-xs text-slate-100 flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-450" />
                    <span>{BUSINESS_DIVISIONS.find(d => d.id === activePreview.preferredDivisionId)?.name || activePreview.preferredDivisionId}</span>
                  </span>
                </div>

                {activePreview.programChoiceId && (
                  <div className="bg-slate-850 p-2.5 rounded border border-slate-800 text-[10.5px]">
                    <span className="font-mono text-emerald-400 font-bold block">Affiliated Initiative Node:</span>
                    <span className="font-bold text-slate-200 mt-0.5 block">{FLAGSHIP_PROGRAMS.find(p => p.id === activePreview.programChoiceId)?.name || activePreview.programChoiceId}</span>
                  </div>
                )}

                <div className="border-t border-slate-800 pt-4 space-y-2">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-[#5e6677] block">STATEMENT OF CLIENT CAPACITIES</span>
                  <div className="bg-slate-850 border border-slate-800 p-3.5 rounded-lg text-xs leading-relaxed font-sans text-slate-300 max-h-56 overflow-y-auto whitespace-pre-line">
                    {activePreview.message}
                  </div>
                </div>
              </div>

              {/* Official notice declaration block */}
              <div className="border-t border-slate-800 pt-4 flex items-center justify-between text-[10px] font-mono text-slate-500 bg-slate-900/50 select-none">
                <span>✓ Portfolio System Draft</span>
                <span className="text-emerald-500 font-bold tracking-wide">ACME REGISTERED LIAISON</span>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
