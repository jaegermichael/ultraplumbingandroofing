import React, { useState } from "react";
import { Eye, Check, RefreshCw, ZoomIn, Grid } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import roofRestorationDetail from "../assets/images/roof_restoration_detail_1782433705997.jpg";

export default function BeforeAfter() {
  const [sliderPos, setSliderPos] = useState(50);
  const [filter, setFilter] = useState<"all" | "roof" | "plumb" | "gutters">("all");

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPos(Number(e.target.value));
  };

  const galleryItems = [
    {
      id: "g1",
      title: "Full Terracotta Roof Restoration",
      category: "roof",
      location: "Toorak, VIC",
      beforeUrl: "/images/before.jfif",
      afterUrl: "/images/after.jfif",
      details: "Pressure wash, re-tile, re-point, Dulux AcraTex application"
    },
    {
      id: "g2",
      title: "Roofing Installation Project",
      category: "roof",
      location: "Sydney CBD, NSW",
      beforeUrl: "/images/before.jfif",
      afterUrl: "/images/Roofing Installation.jfif",
      details: "Professional roofing installation with premium materials"
    },
    {
      id: "g3",
      title: "Standing Seam Roof System",
      category: "roof",
      location: "Mosman, NSW",
      beforeUrl: "/images/R panel roofing vs_ standing seam - Roof Experts.jfif",
      afterUrl: "/images/roofing.jfif",
      details: "Modern standing seam roofing system installation"
    },
    {
      id: "g4",
      title: "Hidden Costs Roof Replacement",
      category: "roof",
      location: "Ann Arbor, MI",
      beforeUrl: "/images/4 Factors to Consider Before Starting Your Roofing___.jfif",
      afterUrl: "/images/Avoid hidden costs during your roof replacement in Ann Arbor, Michigan.jfif",
      details: "Comprehensive roof replacement avoiding hidden costs"
    }
  ];

  const filteredItems = galleryItems.filter((item) => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  return (
    <section id="before-after" className="py-24 bg-gradient-to-b from-blue-50/20 via-sky-50/40 to-slate-50 relative">
      <div className="absolute top-1/2 right-1/4 w-[300px] h-[300px] bg-ultra-cyan/[0.08] rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-ultra-blue font-bold">
            PROVEN WORKMANSHIP
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-900 mt-2 tracking-tight">
            Before & After Gallery
          </h2>
          <p className="text-slate-600 font-light text-sm max-w-xl mx-auto mt-3">
            Slide or filter to examine our premium trade projects. We deliver elite-quality results that structurally protect your asset.
          </p>
        </div>

        {/* Part 1: Interactive Comparison Wipe Slider */}
        <div className="mb-20 max-w-4xl mx-auto">
          <h3 className="text-lg font-display font-bold text-slate-850 mb-6 flex items-center gap-2 justify-center">
            <RefreshCw className="w-4 h-4 text-ultra-blue animate-spin" style={{ animationDuration: '8s' }} />
            Interactive Roof Restoration Slide
          </h3>

          <div className="relative w-full aspect-[16/9] rounded-3xl overflow-hidden shadow-2xl border-2 border-ultra-cyan/30 shadow-ultra-blue/5 select-none">
            {/* Before Image (Left/Base) */}
            <img 
              src="/images/before.jfif" 
              alt="Before roof restoration (Dirty tiles)" 
              className="absolute inset-0 w-full h-full object-cover filter grayscale sepia brightness-75"
              referrerPolicy="no-referrer"
            />
            <div className="absolute top-4 left-4 z-20 px-3 py-1.5 rounded-lg bg-slate-950/85 backdrop-blur-md border border-slate-700/50 text-[11px] font-mono font-bold text-red-450">
              BEFORE RESTORATION (WEATHERED & LEAKING)
            </div>

            {/* After Image (Right/Top with horizontal clip) */}
            <div 
              className="absolute inset-0 w-full h-full object-cover"
              style={{ clipPath: `polygon(0 0, ${sliderPos}% 0, ${sliderPos}% 100%, 0 100%)` }}
            >
              <img 
                src={roofRestorationDetail} 
                alt="After roof restoration (Dulux AcraTex finish)" 
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-4 right-4 z-20 px-3 py-1.5 rounded-lg bg-ultra-blue/95 backdrop-blur-md border border-ultra-blue/20 text-[11px] font-mono font-bold text-white">
                AFTER ULTRA RESTORATION (DULUX ACRATEX COATED)
              </div>
            </div>

            {/* Drag Handle Bar overlay */}
            <div 
              className="absolute top-0 bottom-0 w-[4px] bg-gradient-to-b from-ultra-cyan via-white to-ultra-blue z-30"
              style={{ left: `${sliderPos}%`, transform: 'translateX(-50%)' }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white text-ultra-blue flex items-center justify-center shadow-2xl border-2 border-ultra-cyan cursor-ew-resize">
                <Eye className="w-5 h-5" />
              </div>
            </div>

            {/* Invisible Input Range Slider covering image */}
            <input 
              type="range" 
              min="0" 
              max="100" 
              value={sliderPos} 
              onChange={handleSliderChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
              aria-label="Drag slider to compare before and after roof restoration"
              id="before-after-slider-input"
            />
          </div>
          <p className="text-center text-xs text-slate-500 mt-4">
            ← Drag the slider handle horizontally to compare before and after conditions →
          </p>
        </div>

        {/* Part 2: Masonry Project Portfolios with filter */}
        <div className="border-t border-slate-200/80 pt-16">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mb-10">
            <h3 className="text-xl font-display font-bold text-slate-900 flex items-center gap-2">
              <Grid className="w-5 h-5 text-ultra-blue" />
              Completed Trade Portfolios
            </h3>

            {/* Mini Portfolio Filter tabs */}
            <div className="flex flex-wrap gap-2 p-1 rounded-xl bg-slate-100 border border-slate-200">
              {[
                { label: "All Works", id: "all" },
                { label: "Roofing", id: "roof" },
                { label: "Plumbing", id: "plumb" },
                { label: "Guttering", id: "gutters" }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setFilter(tab.id as any)}
                  className={`px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    filter === tab.id
                      ? "bg-ultra-blue text-white shadow-md shadow-ultra-blue/10"
                      : "text-slate-500 hover:text-slate-900"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="portfolio-masonry-grid">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4 }}
                  key={item.id}
                  className="group relative rounded-2xl overflow-hidden border border-slate-200/60 bg-white hover:shadow-2xl shadow-xl transition-premium flex flex-col justify-between"
                  id={`portfolio-item-${item.id}`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img 
                      src={item.afterUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    
                    {/* Hover Detail Expansion icon */}
                    <div className="absolute top-4 right-4 p-2.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center gap-1.5 text-xs font-semibold text-white">
                      <ZoomIn className="w-3.5 h-3.5" />
                      View High-Res
                    </div>
                  </div>

                  <div className="p-5 text-left">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-ultra-blue font-bold">
                        {item.location}
                      </span>
                      <span className="flex items-center gap-1 text-[11px] text-slate-500">
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        Compliant
                      </span>
                    </div>

                    <h4 className="text-lg font-display font-bold text-slate-900 group-hover:text-ultra-blue transition-colors">
                      {item.title}
                    </h4>

                    <p className="text-xs text-slate-600 font-light mt-1.5">
                      {item.details}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

      </div>
    </section>
  );
}
