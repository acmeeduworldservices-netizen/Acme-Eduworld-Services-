/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, CheckCircle, Bell, ArrowRight, Sparkles, ShieldCheck, Asterisk, User, Phone } from 'lucide-react';

export default function Newsletter() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    agreed: false
  });
  
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const benefits = [
    "Educational tips and resources",
    "Updates on training and certification programs",
    "Scholarship and study opportunities",
    "Teaching and learning innovations",
    "Upcoming events and workshops",
    "Career and professional development insights"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear field-specific error
    if (errors[name]) {
      setErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full Name is required";
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    if (!formData.agreed) {
      newErrors.agreed = "You must agree to receive newsletters to subscribe";
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API storage / server-side logging cleanly
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubscribed(true);
    }, 1200);
  };

  return (
    <section className="bg-slate-50 py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200/50">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-xl grid grid-cols-1 lg:grid-cols-12">
          
          {/* Left panel: Info & Benefits (Dark Slate/Emerald) */}
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 p-6 sm:p-10 text-white flex flex-col justify-between relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500 rounded-full blur-3xl opacity-15 pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-amber-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
            
            <div className="space-y-6 relative z-10">
              <div className="inline-flex items-center gap-1.5 bg-emerald-500/10 text-emerald-300 text-[10px] uppercase font-bold tracking-wider px-3 py-1 rounded-full border border-emerald-500/20">
                <Bell className="w-3.5 h-3.5" />
                <span>Stay Connected</span>
              </div>
              
              <div>
                <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                  Subscribe to Our Newsletter
                </h3>
                <p className="text-slate-300 text-xs sm:text-sm mt-3 leading-relaxed">
                  Get the latest updates on educational programs, training opportunities, workshops, scholarships, career development resources, and exclusive learning content delivered directly to your inbox.
                </p>
              </div>

              {/* Benefits Checklist */}
              <div className="space-y-3.5 pt-4">
                <h4 className="text-[10px] font-mono tracking-widest uppercase text-slate-400 font-bold">
                  Benefits of Joining Our Newsletter:
                </h4>
                <ul className="space-y-2.5">
                  {benefits.map((benefit, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-xs text-slate-200 font-medium">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Shield disclaimer */}
            <div className="mt-8 lg:mt-0 pt-6 border-t border-slate-800 flex items-center gap-2 text-slate-400 text-[11px] font-mono">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Secure & Spam-free policy</span>
            </div>
          </div>

          {/* Right panel: Live interactive Form / Success screen */}
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center bg-white relative">
            <AnimatePresence mode="wait">
              {!isSubscribed ? (
                <motion.div
                  key="subscription-form"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  <div className="border-b border-slate-100 pb-4">
                    <span className="text-[10px] font-mono tracking-widest text-emerald-800 uppercase font-bold bg-emerald-55 px-2 py-0.5 rounded-md">
                      CTA Portal
                    </span>
                    <h4 className="font-display font-extrabold text-xl text-slate-900 mt-2">
                      Subscribe Today!
                    </h4>
                    <p className="text-slate-400 text-xs mt-1">
                      Enter your details below to become a member of our global educational network:
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Full Name Input */}
                    <div className="space-y-1.5">
                      <label htmlFor="fullName" className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                        <span>Full Name</span>
                        <Asterisk className="w-2.5 h-2.5 text-rose-500" />
                      </label>
                      <div className="relative">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          id="fullName"
                          type="text"
                          name="fullName"
                          value={formData.fullName}
                          onChange={handleInputChange}
                          className={`w-full bg-slate-50 border ${
                            errors.fullName ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20' : 'border-slate-200 focus:border-emerald-600 focus:ring-emerald-600/20'
                          } rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:ring-4 transition-all`}
                          placeholder="e.g. Adeola Akinyemi"
                        />
                      </div>
                      {errors.fullName && (
                        <p className="text-[11px] text-rose-500 font-medium">{errors.fullName}</p>
                      )}
                    </div>

                    {/* Email Input */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-slate-700 flex items-center gap-1">
                        <span>Email Address</span>
                        <Asterisk className="w-2.5 h-2.5 text-rose-500" />
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          id="email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className={`w-full bg-slate-50 border ${
                            errors.email ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20' : 'border-slate-200 focus:border-emerald-600 focus:ring-emerald-600/20'
                          } rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:ring-4 transition-all`}
                          placeholder="e.g. contact@domain.com"
                        />
                      </div>
                      {errors.email && (
                        <p className="text-[11px] text-rose-500 font-medium">{errors.email}</p>
                      )}
                    </div>

                    {/* Phone Input (Optional) */}
                    <div className="space-y-1.5">
                      <label htmlFor="phone" className="text-xs font-semibold text-slate-700 block">
                        Phone Number (Optional)
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          id="phone"
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full bg-slate-50 border border-slate-200 focus:border-emerald-600 focus:ring-emerald-600/20 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-800 font-medium placeholder-slate-400 focus:outline-none focus:ring-4 transition-all"
                          placeholder="e.g. +234 802 235 8009"
                        />
                      </div>
                    </div>

                    {/* Agreement Checkbox */}
                    <div className="space-y-1.5 pt-2">
                      <label className="flex items-start gap-2.5 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          name="agreed"
                          checked={formData.agreed}
                          onChange={handleInputChange}
                          className="mt-0.5 w-4 h-4 text-emerald-600 border-slate-300 rounded focus:ring-emerald-500/30"
                        />
                        <span className="text-[11px] text-slate-500 font-medium leading-relaxed">
                          I agree to receive newsletters and updates from ACME EduWorld Services.
                        </span>
                      </label>
                      {errors.agreed && (
                        <p className="text-[11px] text-rose-500 font-medium">{errors.agreed}</p>
                      )}
                    </div>

                    {/* Subscribe Button */}
                    <div className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs tracking-wider uppercase py-3 px-6 rounded-xl shadow-md transition-all cursor-pointer flex items-center justify-center gap-2 relative overflow-hidden"
                      >
                        {isSubmitting ? (
                          <div className="flex items-center gap-2">
                            <span className="w-4 h-4 border-2 border-white/35 border-t-white rounded-full animate-spin" />
                            <span>Processing Submission...</span>
                          </div>
                        ) : (
                          <>
                            <span>SUBSCRIBE NOW</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="subscription-success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', damping: 20 }}
                  className="text-center py-8 space-y-6"
                >
                  <div className="w-16 h-16 bg-emerald-50 border-2 border-emerald-500/30 rounded-full flex items-center justify-center mx-auto text-emerald-600 shadow-sm relative">
                    <CheckCircle className="w-9 h-9" />
                    <motion.div 
                      className="absolute -inset-1 border border-emerald-400 rounded-full opacity-35"
                      animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0, 0.35] }}
                      transition={{ repeat: Infinity, duration: 2.5 }}
                    />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-display font-extrabold text-2xl text-slate-900 tracking-tight">
                      Welcome to the Inner Circle!
                    </h4>
                    <p className="text-slate-500 text-xs sm:text-sm max-w-md mx-auto leading-relaxed">
                      Thank you for subscribing, <span className="font-bold text-slate-950">{formData.fullName}</span>. 
                      A validation and confirmation notice has been transmitted to your mail system at <span className="font-bold text-slate-950 font-mono text-[11px] bg-slate-50 border border-slate-100 px-1.5 py-0.5 rounded">{formData.email}</span>.
                    </p>
                  </div>

                  <div className="inline-flex items-center gap-1.5 bg-amber-50 text-amber-850 text-[10px] font-mono px-3.5 py-1.5 rounded-full border border-amber-200">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                    <span>Empowering Minds, Transforming Futures.</span>
                  </div>

                  <div className="pt-4">
                    <button
                      onClick={() => {
                        setFormData({ fullName: '', email: '', phone: '', agreed: false });
                        setIsSubscribed(false);
                      }}
                      className="text-xs text-slate-500 hover:text-emerald-700 font-bold underline transition-colors cursor-pointer"
                    >
                      Subscribe another contact details
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Big centered tagline/motto below the card */}
        <div className="text-center mt-12 bg-white/40 border border-slate-200/40 rounded-full py-4 px-6 max-w-sm mx-auto shadow-2xs">
          <p className="font-display font-black text-xs uppercase tracking-widest text-emerald-950 flex items-center justify-center gap-2">
            <span>Empowering Minds, Transforming Futures.</span>
          </p>
        </div>

      </div>
    </section>
  );
}
