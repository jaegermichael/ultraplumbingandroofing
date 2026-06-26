import { useState } from "react";
import { Star, ShieldCheck, ArrowLeft, ArrowRight, Quote, MessageSquare } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { TESTIMONIALS_DATA, CERTIFICATIONS } from "../data";

export default function TrustedBy() {
  const [activeIdx, setActiveIdx] = useState(0);

  const nextTestimonial = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const prevTestimonial = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  const active = TESTIMONIALS_DATA[activeIdx];

  return (
    <section id="why-ultra" className="py-24 bg-white border-y border-slate-100 relative overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute top-1/2 left-0 w-[400px] h-[400px] bg-ultra-blue/[0.02] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-[300px] h-[300px] bg-ultra-gold/[0.02] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Accreditation Logos Rail */}
        <div className="text-center mb-16">
          <p className="text-xs font-mono uppercase tracking-widest text-ultra-blue font-bold mb-6">
            LICENSED & COMPLIANT NATIONWIDE
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 opacity-95 hover:opacity-100 transition-opacity duration-300">
            {CERTIFICATIONS.map((cert) => (
              <div 
                key={cert.name}
                className="flex flex-col items-center justify-center p-4 rounded-xl bg-gradient-to-br from-blue-50/80 to-sky-50/50 border border-blue-100 hover:border-blue-300 hover:bg-sky-100/50 hover:shadow-md hover:shadow-sky-100/50 transition-all duration-300 group min-w-[150px]"
              >
                <span className="text-sm font-display font-extrabold text-blue-900 tracking-tight group-hover:text-ultra-blue transition-colors">
                  {cert.name}
                </span>
                <span className="text-[10px] text-blue-600/80 font-mono tracking-wide mt-1 font-semibold">
                  {cert.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Review Aggregates (Left column) */}
          <div className="lg:col-span-4 flex flex-col items-start gap-4">
            <span className="text-xs font-mono uppercase tracking-widest text-ultra-gold font-bold">
              CUSTOMER TESTIMONIALS
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 tracking-tight leading-tight">
              Trusted by Homeowners <br />
              Across Australia
            </h2>
            <p className="text-slate-600 font-light text-sm">
              We hold ourselves to an elite level of workmanship and professional service. Discover why we are voted Australia’s most reliable plumbing and roofing specialists.
            </p>

            {/* Micro rating stats panel */}
            <div className="mt-4 p-5 rounded-2xl bg-blue-50/40 border border-blue-100/60 w-full">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-ultra-gold/10 text-ultra-gold">
                  <Star className="w-6 h-6 fill-ultra-gold" />
                </div>
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span className="text-2xl font-bold text-slate-900">4.9</span>
                    <span className="text-xs text-slate-500">out of 5</span>
                  </div>
                  <p className="text-xs text-slate-700 font-semibold">1,850+ Google Trade Reviews</p>
                </div>
              </div>
            </div>
          </div>

          {/* Testimonials Interactive Carousel (Right columns) */}
          <div className="lg:col-span-8">
            <div className="relative p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-ultra-dark-blue to-ultra-navy border border-slate-800 shadow-2xl shadow-blue-950/20 overflow-hidden min-h-[380px] flex flex-col justify-between">
              
              {/* Massive stylized Quote mark background */}
              <Quote className="absolute top-6 right-8 w-24 h-24 text-white/[0.03] transform pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-6 flex-grow flex flex-col justify-between"
                >
                  {/* Rating Stars */}
                  <div>
                    <div className="flex text-ultra-gold gap-1">
                      {[...Array(active.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-ultra-gold text-ultra-gold" />
                      ))}
                    </div>
                    <span className="text-xs font-mono text-ultra-cyan font-extrabold uppercase tracking-widest mt-2 inline-block">
                      Service: {active.service}
                    </span>
                  </div>

                  {/* Review Quote Body */}
                  <p className="text-base sm:text-lg text-slate-100 font-light leading-relaxed italic">
                    "{active.text}"
                  </p>

                  {/* Reviewer Details */}
                  <div className="flex items-center justify-between pt-6 border-t border-slate-800">
                    <div>
                      <h4 className="font-display font-bold text-white text-base">
                        {active.name}
                      </h4>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {active.suburb} • Verified Trade Client
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      Verified Review
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Slider Action Controls */}
              <div className="flex items-center justify-end gap-3 mt-8">
                <button
                  onClick={prevTestimonial}
                  className="p-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
                  aria-label="Previous Testimonial"
                  id="testimonial-prev-btn"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-slate-400">
                  {activeIdx + 1} / {TESTIMONIALS_DATA.length}
                </span>
                <button
                  onClick={nextTestimonial}
                  className="p-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-300 hover:text-white transition-all cursor-pointer"
                  aria-label="Next Testimonial"
                  id="testimonial-next-btn"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
