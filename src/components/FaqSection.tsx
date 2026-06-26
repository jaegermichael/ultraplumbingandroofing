import { useState } from "react";
import { HelpCircle, ChevronDown, ChevronUp, Star, Phone } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { FAQS_DATA } from "../data";

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>("faq1");
  const [filter, setFilter] = useState<"all" | "plumbing" | "roofing" | "pricing">("all");

  const filteredFaqs = FAQS_DATA.filter(faq => {
    if (filter === "all") return true;
    return faq.category === filter;
  });

  const toggleAccordion = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section id="faqs" className="py-24 bg-slate-50 relative border-t border-slate-100">
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-ultra-gold/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-ultra-blue font-bold">
            HAVE QUESTIONS?
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-slate-900 mt-2 tracking-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-650 font-light text-sm mt-3">
            Read expert-vetted answers regarding pricing, waterproofing warranties, emergency dispatches, and solar heat pumps.
          </p>
        </div>

        {/* Categories Tab selector */}
        <div className="flex flex-wrap justify-center gap-2 mb-10 p-1 rounded-xl bg-slate-100 border border-slate-200 max-w-md mx-auto">
          {[
            { label: "All Questions", id: "all" },
            { label: "Plumbing", id: "plumbing" },
            { label: "Roofing", id: "roofing" },
            { label: "Pricing & Rebates", id: "pricing" }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setFilter(tab.id as any);
                setOpenId(null); // Close active accordion on tab change
              }}
              className={`flex-1 px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                filter === tab.id
                  ? "bg-ultra-blue text-white shadow-md shadow-ultra-blue/10"
                  : "text-slate-500 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Accordion List */}
        <div className="space-y-4" id="faq-accordions">
          <AnimatePresence mode="popLayout">
            {filteredFaqs.map((faq) => {
              const isOpen = openId === faq.id;
              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  key={faq.id}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isOpen 
                      ? "glass-panel border-slate-200 bg-white shadow-md shadow-slate-150/30" 
                      : "bg-white hover:bg-slate-50 border-slate-200/65 shadow-sm"
                  }`}
                  id={`faq-item-${faq.id}`}
                >
                  {/* Question header trigger */}
                  <button
                    onClick={() => toggleAccordion(faq.id)}
                    className="w-full p-6 text-left flex items-start justify-between gap-4 cursor-pointer"
                  >
                    <div className="flex items-start gap-3">
                      <HelpCircle className={`w-5 h-5 mt-0.5 flex-shrink-0 ${isOpen ? "text-ultra-blue" : "text-slate-500"}`} />
                      <span className="font-display font-bold text-slate-800 text-sm sm:text-base pr-4 leading-snug">
                        {faq.question}
                      </span>
                    </div>
                    <div className="mt-0.5">
                      {isOpen ? (
                        <ChevronUp className="w-5 h-5 text-ultra-blue" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-slate-500" />
                      )}
                    </div>
                  </button>

                  {/* Expandable answer panel */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                      >
                        <div className="px-6 pb-6 pt-1 border-t border-slate-100 text-slate-650 font-light text-xs sm:text-sm leading-relaxed text-left">
                          {faq.answer}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Dynamic CTA Footer for FAQs */}
        <div className="mt-12 p-6 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-slate-650 font-light">
            Have a different or highly technical question about your property?
          </p>
          <a
            href="tel:1300858720"
            className="px-6 py-2.5 rounded-xl bg-ultra-blue hover:bg-ultra-cyan text-white text-xs font-bold transition-all flex items-center gap-2"
          >
            <Phone className="w-4 h-4 animate-pulse" />
            Call Master Installer
          </a>
        </div>

      </div>
    </section>
  );
}
