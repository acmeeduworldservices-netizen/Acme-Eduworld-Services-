/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, CheckCircle2, Sparkles, AlertCircle, Loader2 } from 'lucide-react';

export default function FooterSubscriptionForm() {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const validateEmail = (val: string) => {
    if (!val) {
      return "Email address is required";
    }
    if (!/\S+@\S+\.\S+/.test(val)) {
      return "Please enter a valid email address";
    }
    return null;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateEmail(email.trim());
    if (validationError) {
      setError(validationError);
      return;
    }

    setError(null);
    setIsSubmitting(true);

    // Simulate reliable API / corporate validation transmission latency
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  return (
    <div className="space-y-4" id="footer-subscription-section">
      <AnimatePresence mode="wait">
        {!isSuccess ? (
          <motion.div
            key="subscription-form"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-3"
          >
            <div className="space-y-1">
              <span className="block text-xs font-semibold text-slate-100 uppercase tracking-wider font-mono">
                Get Latest Updates
              </span>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Receive academic and career development insights directly in your email inbox.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="name@example.com"
                  className={`w-full bg-slate-950/40 border ${
                    error ? 'border-rose-500/50 focus:ring-rose-500/10' : 'border-slate-800 focus:border-emerald-500/60 focus:ring-emerald-500/10'
                  } text-slate-200 text-xs placeholder-slate-500 rounded-lg pl-3 pr-10 py-2.5 outline-none focus:ring-4 transition-all duration-200`}
                  disabled={isSubmitting}
                />
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="absolute right-1.5 p-1.5 text-slate-400 hover:text-emerald-400 hover:bg-slate-800/40 disabled:opacity-50 disabled:pointer-events-none rounded-md transition-all duration-200"
                  title="Subscribe"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-400" />
                  ) : (
                    <Send className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  )}
                </button>
              </div>

              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-1.5 text-rose-400 text-[10px] font-mono"
                >
                  <AlertCircle className="w-3 h-3 shrink-0" />
                  <span>{error}</span>
                </motion.div>
              )}
            </form>

            <div className="flex items-center gap-1.5 text-[9px] font-mono text-slate-500">
              <span className="w-1 h-1 rounded-full bg-emerald-500/40 animate-pulse"></span>
              <span>Join 5,000+ active subscribers</span>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="subscription-success"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25 }}
            className="bg-emerald-500/5 border border-emerald-500/20 p-4 rounded-xl space-y-3"
          >
            <div className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h5 className="text-[11px] font-mono font-bold uppercase text-slate-100 tracking-wider">
                  Successfully Enrolled!
                </h5>
                <p className="text-[10px] text-slate-350 leading-relaxed font-sans">
                  We have registered your inbox:
                </p>
                <span className="block text-[10px] font-mono text-emerald-300 font-semibold truncate bg-slate-950/30 px-1.5 py-0.5 rounded border border-emerald-500/10">
                  {email}
                </span>
              </div>
            </div>

            <div className="pt-2 border-t border-emerald-500/10 flex items-center justify-between">
              <div className="flex items-center gap-1 text-[9px] font-mono text-amber-400">
                <Sparkles className="w-3 h-3 fill-amber-500/10" />
                <span>Mentorship & Career Insights</span>
              </div>
              <button
                onClick={() => {
                  setEmail('');
                  setIsSuccess(false);
                }}
                className="text-[9px] font-mono text-slate-400 hover:text-white underline transition-colors"
              >
                Reset
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
