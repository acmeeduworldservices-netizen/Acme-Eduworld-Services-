import React, { useState } from 'react';
import { 
  motion, 
  AnimatePresence 
} from 'motion/react';
import { 
  Briefcase, 
  GraduationCap, 
  LineChart, 
  User, 
  Award, 
  ShieldCheck, 
  Video, 
  Users, 
  Compass, 
  Sparkles, 
  X, 
  ChevronRight, 
  ChevronLeft, 
  Check 
} from 'lucide-react';

interface LearningPersonaSurveyProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete: (persona: { goal: string; stage: string; format: string }) => void;
}

export default function LearningPersonaSurvey({ isOpen, onClose, onComplete }: LearningPersonaSurveyProps) {
  const [step, setStep] = useState<number>(1);
  const [selectedGoal, setSelectedGoal] = useState<string>('');
  const [selectedStage, setSelectedStage] = useState<string>('');
  const [selectedFormat, setSelectedFormat] = useState<string>('');

  if (!isOpen) return null;

  const handleNext = () => {
    if (step < 3) {
      setStep(prev => prev + 1);
    } else {
      const persona = {
        goal: selectedGoal,
        stage: selectedStage,
        format: selectedFormat
      };
      try {
        localStorage.setItem('acme-learning-persona-completed', 'true');
        localStorage.setItem('acme-learning-persona-result', JSON.stringify(persona));
      } catch (e) {
        console.warn('localStorage is blocked:', e);
      }
      onComplete(persona);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(prev => prev - 1);
    }
  };

  const handleSkip = () => {
    try {
      localStorage.setItem('acme-learning-persona-completed', 'true');
    } catch (e) {
      console.warn('localStorage is blocked:', e);
    }
    onClose();
  };

  const goals = [
    {
      id: 'career',
      title: 'Professional & Career Growth',
      desc: 'Developing skills (digital marketing, graphics, bookkeeping) or climbing corporate ladders.',
      icon: Briefcase,
      color: 'from-blue-500/20 to-emerald-500/20 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'exams',
      title: 'Academic Prep & Standardized Exams',
      desc: 'Succeeding on examinations including WAEC, JAMB, GMAT, GRE, or ACCA.',
      icon: GraduationCap,
      color: 'from-emerald-500/20 to-teal-500/20 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'research',
      title: 'Scientific Research & Methodology',
      desc: 'Advising on postgraduate studies, thesis formulation, or advanced data parameters.',
      icon: LineChart,
      color: 'from-amber-500/20 to-orange-500/20 text-amber-500 border-amber-500/30'
    }
  ];

  const stages = [
    {
      id: 'student',
      title: 'Candidate or Secondary Student',
      desc: 'Ages 7-17, focused on junior/senior school prep or early computer appreciation.',
      icon: User,
      color: 'from-teal-500/20 to-emerald-500/20 text-teal-400 border-teal-500/30'
    },
    {
      id: 'graduate',
      title: 'Recent Graduate or Job Seeker',
      desc: 'Entering regional job hunts, professional bookkeeping fields, or digital agency tracks.',
      icon: Award,
      color: 'from-emerald-500/20 to-amber-500/20 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'professional',
      title: 'Educator or Management Executive',
      desc: 'Primary/secondary teachers, school proprietors, and established industry leaders.',
      icon: ShieldCheck,
      color: 'from-purple-500/20 to-violet-500/20 text-purple-400 border-purple-500/30'
    }
  ];

  const formats = [
    {
      id: 'live',
      title: 'Live Interactive Online Tutoring',
      desc: 'Small-group remote sessions via Zoom for flexible, conversational exam mastery.',
      icon: Video,
      color: 'from-emerald-500/20 to-emerald-600/20 text-emerald-400 border-emerald-500/30'
    },
    {
      id: 'bootcamp',
      title: 'Intensive Practical Bootcamps',
      desc: 'Dynamic milestone tracking with project-focused curriculum tracks.',
      icon: Users,
      color: 'from-rose-500/20 to-orange-500/20 text-rose-400 border-rose-500/30'
    },
    {
      id: 'advocacy',
      title: 'Bespoke Strategic Advising & 1-on-1',
      desc: 'Bespoke diagnostic advisory with veteran academic directors.',
      icon: Compass,
      color: 'from-amber-500/20 to-yellow-500/20 text-amber-400 border-amber-500/30'
    }
  ];

  const isNextDisabled = 
    (step === 1 && !selectedGoal) ||
    (step === 2 && !selectedStage) ||
    (step === 3 && !selectedFormat);

  return (
    <div id="learning-persona-survey-modal" className="fixed inset-0 z-55 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={handleSkip}
        className="fixed inset-0 bg-slate-950/80 backdrop-blur-md cursor-pointer"
      />

      {/* Survey Container Box */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: -20 }}
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-10 p-6 sm:p-8 text-left"
      >
        {/* Decorative Top Accent line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600" />
        
        {/* Header toolbar */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-amber-400" />
            </div>
            <div>
              <span className="font-mono text-[9px] uppercase tracking-widest text-emerald-400 font-bold block">Onboarding Wizard</span>
              <h2 className="text-sm font-display font-black text-white">Determine Your Learning Persona</h2>
            </div>
          </div>
          <button 
            onClick={handleSkip}
            className="p-1 px-2.5 text-xs text-slate-450 hover:text-white hover:bg-slate-800/50 rounded-lg transition-colors font-mono cursor-pointer flex items-center gap-1.5"
            aria-label="Skip survey"
          >
            <span>Skip</span>
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Progress Tracker dots */}
        <div className="flex items-center justify-between gap-2.5 mb-8 text-xs font-mono">
          <div className="flex items-center gap-1.5 text-slate-400">
            <span className="text-emerald-400 font-bold">Step {step} of 3</span>
            <span className="text-slate-600">|</span>
            <span className="text-slate-500">
              {step === 1 ? 'Target Goal' : step === 2 ? 'Academic Stage' : 'Study Intent'}
            </span>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3].map(s => (
              <div 
                key={s}
                className={`w-8 h-1 rounded-full transition-all duration-305 ${
                  s === step ? 'bg-emerald-400 lg:w-12" w-8' : s < step ? 'bg-emerald-600' : 'bg-slate-850'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step Panels */}
        <div className="min-h-[280px]">
          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="font-display font-black text-lg text-slate-100 uppercase tracking-tight"> What is your absolute highest priority goal?</h3>
                  <p className="text-xs text-slate-400">Select the educational or professional milestone you want to claim.</p>
                </div>
                
                <div className="grid grid-cols-1 gap-3.5 pt-1">
                  {goals.map(goal => {
                    const isSelected = selectedGoal === goal.id;
                    const Icon = goal.icon;
                    return (
                      <button
                        key={goal.id}
                        onClick={() => setSelectedGoal(goal.id)}
                        className={`w-full p-4.5 rounded-xl border transition-all duration-200 text-left flex items-start gap-4 cursor-pointer outline-none ${
                          isSelected 
                            ? 'bg-slate-950/80 border-emerald-400 shadow-lg shadow-emerald-950/20 ring-1 ring-emerald-400/25' 
                            : 'bg-slate-950/40 border-slate-800 hover:border-slate-705/80 text-slate-300 hover:bg-slate-950/60'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border bg-gradient-to-br ${goal.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="space-y-0.5">
                          <h4 className="text-xs font-bold text-white flex items-center gap-2">
                            <span>{goal.title}</span>
                            {isSelected && <Check className="w-4.5 h-4.5 text-emerald-400 shrink-0" />}
                          </h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed font-light">{goal.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="font-display font-black text-lg text-slate-100 uppercase tracking-tight">Select your current academic or professional landmark</h3>
                  <p className="text-xs text-slate-400">We tailor curriculum density structures based on your stage.</p>
                </div>

                <div className="grid grid-cols-1 gap-3.5 pt-1">
                  {stages.map(stage => {
                    const isSelected = selectedStage === stage.id;
                    const Icon = stage.icon;
                    return (
                      <button
                        key={stage.id}
                        onClick={() => setSelectedStage(stage.id)}
                        className={`w-full p-4.5 rounded-xl border transition-all duration-200 text-left flex items-start gap-4 cursor-pointer outline-none ${
                          isSelected 
                            ? 'bg-slate-950/80 border-emerald-400 shadow-lg shadow-emerald-950/20 ring-1 ring-emerald-400/25' 
                            : 'bg-slate-950/40 border-slate-800 hover:border-slate-705/80 text-slate-300 hover:bg-slate-950/60'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border bg-gradient-to-br ${stage.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="space-y-0.5">
                          <h4 className="text-xs font-bold text-white flex items-center gap-2">
                            <span>{stage.title}</span>
                            {isSelected && <Check className="w-4.5 h-4.5 text-emerald-400 shrink-0" />}
                          </h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed font-light">{stage.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 15 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -15 }}
                className="space-y-5"
              >
                <div className="space-y-1">
                  <h3 className="font-display font-black text-lg text-slate-100 uppercase tracking-tight">Which interaction style aligns best with your schedule?</h3>
                  <p className="text-xs text-slate-400">Choose how you prefer to digest course syllabi and mentoring schedules.</p>
                </div>

                <div className="grid grid-cols-1 gap-3.5 pt-1">
                  {formats.map(format => {
                    const isSelected = selectedFormat === format.id;
                    const Icon = format.icon;
                    return (
                      <button
                        key={format.id}
                        onClick={() => setSelectedFormat(format.id)}
                        className={`w-full p-4.5 rounded-xl border transition-all duration-200 text-left flex items-start gap-4 cursor-pointer outline-none ${
                          isSelected 
                            ? 'bg-slate-950/80 border-amber-400 shadow-lg shadow-amber-950/20 ring-1 ring-amber-400/25' 
                            : 'bg-slate-950/40 border-slate-800 hover:border-slate-705/80 text-slate-300 hover:bg-slate-950/60'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center shrink-0 border bg-gradient-to-br ${format.color}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div className="space-y-0.5">
                          <h4 className="text-xs font-bold text-white flex items-center gap-2">
                            <span>{format.title}</span>
                            {isSelected && <Check className="w-4.5 h-4.5 text-amber-400 shrink-0" />}
                          </h4>
                          <p className="text-[11px] text-slate-400 leading-relaxed font-light">{format.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between mt-8 pt-4 border-t border-slate-800">
          <button
            onClick={handleBack}
            disabled={step === 1}
            className="flex items-center gap-1.5 px-4 py-2 text-xs font-mono text-slate-400 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          <button
            onClick={handleNext}
            disabled={isNextDisabled}
            className="flex items-center gap-1.5 px-6 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 disabled:from-slate-800 disabled:to-slate-800 disabled:opacity-40 text-white font-extrabold text-xs tracking-wider uppercase rounded-xl border border-teal-500/10 hover:border-teal-400/30 transition-all cursor-pointer shadow-lg shadow-teal-900/10"
          >
            <span>{step === 3 ? 'Finalize & Tailor curriculum' : 'Next Step'}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </motion.div>
    </div>
  );
}
