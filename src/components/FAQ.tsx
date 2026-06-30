/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronDown, ChevronUp, Search, Sparkles, MessageSquare } from 'lucide-react';

interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const faqs: FAQItem[] = [
    {
      question: "What is ACME EduWorld Services?",
      answer: "ACME EduWorld Services is an educational and human capital development organization providing academic support, professional training, educational consulting, research services, digital skills training, and leadership development programs.",
      category: "About us"
    },
    {
      question: "Who can enroll in your programs?",
      answer: "Our programs are open to Primary and secondary school students, University students, Teachers and school administrators, Graduates and job seekers, Working professionals, and Organizations and institutions.",
      category: "Admissions"
    },
    {
      question: "Do you offer online classes?",
      answer: "Yes. We provide both online and physical learning options to accommodate learners from different locations.",
      category: "Programs"
    },
    {
      question: "What examination preparation services do you offer?",
      answer: "We offer preparation classes and coaching for: WAEC, NECO, JAMB, GCE, IELTS, SAT, and other professional certification examinations.",
      category: "Programs"
    },
    {
      question: "Do you provide teacher training programs?",
      answer: "Yes. Through our Teacher Excellence Program, we organize workshops, seminars, and professional development courses for teachers and school leaders.",
      category: "Programs"
    },
    {
      question: "Can schools hire ACME EduWorld Services for consultancy?",
      answer: "Absolutely. We provide school registration support, curriculum development, staff recruitment, school audits, accreditation assistance, and management consulting services.",
      category: "Consultancy"
    },
    {
      question: "Do you issue certificates after training?",
      answer: "Yes. Participants receive certificates of completion for eligible training and professional development programs.",
      category: "Admissions"
    },
    {
      question: "How can I register for a course or training program?",
      answer: "You can register through our website, contact our admissions team, send an email, or visit our office.",
      category: "Admissions"
    },
    {
      question: "Do you offer corporate training services?",
      answer: "Yes. We design customized training programs for organizations, businesses, government agencies, and non-profit institutions.",
      category: "Consultancy"
    },
    {
      question: "How can I stay informed about upcoming programs and events?",
      answer: "Subscribe to our newsletter and follow our social media platforms for regular updates on training, workshops, scholarships, and educational opportunities.",
      category: "About us"
    },
    {
      question: "How do I contact ACME EduWorld Services?",
      answer: "You can reach us through Email, Phone, WhatsApp, Social Media Platforms, or the Contact Form on our Website.",
      category: "Consultancy"
    },
    {
      question: "Why choose ACME EduWorld Services?",
      answer: "Because we are committed to excellence, innovation, practical learning, professional development, and empowering individuals to achieve academic and career success.",
      category: "About us"
    }
  ];

  // Inject dynamic FAQPage structured data on load
  useEffect(() => {
    let ldScript = document.getElementById('acme-faq-jsonld') as HTMLScriptElement | null;
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'acme-faq-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }

    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    };

    ldScript.textContent = JSON.stringify(faqSchema);

    // Clean up key tags on component unmount
    return () => {
      const scriptToRemove = document.getElementById('acme-faq-jsonld');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, []);

  const categories = ["All", "About us", "Programs", "Admissions", "Consultancy"];

  const filteredFaqs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleAccordion = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <section className="py-16 bg-white border-b border-slate-200/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-[10px] font-mono tracking-widest text-[#10b981] uppercase font-bold bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-100">
            Frequently Asked Questions
          </span>
          <h2 className="font-display font-black text-2.5xl sm:text-3xl text-slate-950 mt-3 tracking-tight">
            Have Questions? We Have Answers
          </h2>
          <p className="text-slate-500 text-xs sm:text-sm mt-2 leading-relaxed">
            Find immediate answers regarding our academic schedules, professional training cohorts, administrative licensing support, and certification pipelines.
          </p>
          <div className="w-12 h-1 bg-emerald-600 mx-auto mt-4 rounded-full" />
        </div>

        {/* Search & Category Filter bar */}
        <div className="space-y-4 mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search frequently asked questions..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenIndex(null); // Close accordion to handle view change safely
              }}
              className="w-full bg-slate-55 border border-slate-200/90 rounded-2xl pl-11 pr-4 py-3 text-xs sm:text-sm text-slate-800 placeholder-slate-400 focus:outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-600/10 transition-all font-medium"
            />
          </div>

          {/* Quick Category Bubbles */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveCategory(cat);
                  setOpenIndex(null);
                }}
                className={`px-3 py-1.5 rounded-full text-[11px] font-semibold tracking-wide transition-all ${
                  activeCategory === cat
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* FAQs Accordion Grid */}
        <div className="space-y-3.5">
          <AnimatePresence initial={false}>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq, idx) => {
                const originalIndex = faqs.findIndex(f => f.question === faq.question);
                const isOpen = openIndex === originalIndex;

                return (
                  <div
                    key={originalIndex}
                    className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50/50 hover:bg-white hover:border-emerald-600/30 hover:shadow-2xs transition-all duration-300"
                  >
                    <button
                      onClick={() => toggleAccordion(originalIndex)}
                      className="w-full text-left px-5 py-4 sm:py-4.5 flex items-start justify-between gap-4 cursor-pointer focus:outline-none"
                    >
                      <div className="flex gap-3">
                        <HelpCircle className="w-4.5 h-4.5 text-emerald-650 shrink-0 mt-0.5" />
                        <span className="font-display font-bold text-[13px] sm:text-[14.5px] text-slate-900 leading-snug">
                          {faq.question}
                        </span>
                      </div>
                      <span className="text-slate-400 shrink-0 mt-0.5">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4 text-emerald-650" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                        >
                          <div className="px-5 pb-5 pt-1 border-t border-slate-150/40 ml-7.5">
                            <p className="text-xs sm:text-[12.5px] text-slate-600 leading-relaxed font-medium">
                              {faq.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })
            ) : (
              <div className="text-center py-10 bg-slate-50 border border-dashed border-slate-200 rounded-2xl">
                <p className="text-slate-400 text-xs font-medium font-mono">No matching questions located. Reset your filter terms.</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('All');
                  }}
                  className="mt-3 text-xs text-emerald-655 underline font-bold"
                >
                  Reset all filters
                </button>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Help/Contact Alert Card */}
        <div className="mt-10 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950 text-white rounded-2xl p-5 sm:p-6 border border-slate-800 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500 rounded-full blur-3xl opacity-10 pointer-events-none" />
          <div className="flex items-start gap-3 sm:items-center relative z-10">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/15 flex items-center justify-center shrink-0">
              <MessageSquare className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-slate-100">Still have questions unclear?</p>
              <p className="text-[11px] text-slate-400 leading-normal mt-0.5">Prepare custom tenders or queries directly inside our inquiry center.</p>
            </div>
          </div>
          <button
            onClick={() => {
              const navBtn = document.getElementById('nav-item-inquiries');
              if (navBtn) navBtn.click();
            }}
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10.5px] font-extrabold tracking-wider uppercase px-4 py-2.5 rounded-lg shadow-sm transition-all focus:outline-none shrink-0 cursor-pointer text-center relative z-10"
          >
            Launch Inquiry Panel
          </button>
        </div>

      </div>
    </section>
  );
}
