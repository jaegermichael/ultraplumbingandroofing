import { useEffect, useState } from "react";
import { Phone, Star, Shield, BadgeCheck, ArrowRight, Activity, Flame } from "lucide-react";
import { motion } from "motion/react";
import heroBg from "../assets/images/hero_house_bg_1782433677831.jpg";
import proTradesperson from "../assets/images/pro_tradesperson_1782433691228.jpg";

interface HeroProps {
  onOpenQuoteModal: () => void;
  onOpenChat: () => void;
}

// Custom Counter Hook or Component for Slick Animated Statistics
function CountingNumber({ target, suffix = "", duration = 2000, className = "text-slate-900" }: { target: number; suffix?: string; duration?: number; className?: string }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    if (start === end) return;

    const totalMiliseconds = duration;
    const incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / (totalMiliseconds / incrementTime));
      if (start >= end) {
        clearInterval(timer);
        setCount(end);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target, duration]);

  return (
    <span className={`font-display font-extrabold text-4xl lg:text-5xl tracking-tight ${className}`}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Hero({ onOpenQuoteModal, onOpenChat }: HeroProps) {
  const bgImgPath = heroBg;

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-slate-50"
    >
      {/* Visual Background with Parallax Overlay */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-[10s] ease-out scale-105"
          style={{ 
            backgroundImage: `url('${bgImgPath}')`,
          }} 
          aria-hidden="true"
        />
        {/* Dynamic Dark Gradient Overlays for optimal readability and luxury mood */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#f0f7ff]/98 via-[#f3f8fc]/85 to-transparent md:bg-gradient-to-r" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#f0f7ff] via-transparent to-[#f3f8fc]/30" />
        {/* Abstract glowing aura in the background */}
        <div className="absolute top-1/4 left-1/4 w-[30vw] h-[30vw] rounded-full bg-ultra-blue/[0.08] blur-[120px]" />
        <div className="absolute bottom-1/3 right-1/4 w-[25vw] h-[25vw] rounded-full bg-ultra-cyan/[0.08] blur-[100px]" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Hero Copy (Left 7 Columns) */}
          <div className="lg:col-span-7 flex flex-col items-start gap-6 text-left">
            
            {/* On-Call Emergency Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-600 font-mono text-[11px] font-bold tracking-widest uppercase shadow-sm"
            >
              <Activity className="w-3.5 h-3.5 text-red-500 animate-pulse" />
              <span>🚨 24/7 Priority Emergency Dispatch On-Call</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold tracking-tight text-slate-900 leading-[1.1]"
            >
              Ultra-Reliable <br />
              <span className="text-gradient-cyan">Plumbing & Roofing</span> <br />
              Engineered for Australia.
            </motion.h1>

            {/* Supporting Value Prop */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-lg text-slate-600 max-w-xl leading-relaxed font-light"
            >
              Experience the platinum standard in high-end trade services. From severe storm damage and leak detection to full architectural roof restorations. Backed by a <strong>Lifetime Workmanship Guarantee</strong>.
            </motion.p>

            {/* Dynamic Local Rating Badges */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="flex flex-wrap items-center gap-5 mt-2"
            >
              <div className="flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                <div className="flex text-ultra-gold">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-ultra-gold text-ultra-gold" />
                  ))}
                </div>
                <span className="text-sm font-bold text-slate-800">4.9/5 Rating</span>
                <span className="text-xs text-slate-500">(1,850+ local reviews)</span>
              </div>

              <div className="flex items-center gap-1.5 text-xs font-mono text-ultra-blue">
                <Shield className="w-4 h-4" />
                <span>Licensed Master Builders & Plumbers</span>
              </div>
            </motion.div>

            {/* Lead-Generating CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mt-4"
            >
              {/* Emergency Call Button */}
              <a
                href="tel:1300858720"
                className="group px-8 py-4 rounded-xl bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 font-bold text-white shadow-xl shadow-red-600/25 hover:shadow-red-600/40 text-center flex items-center justify-center gap-3 transform hover:-translate-y-0.5 transition-all duration-300"
                id="hero-emergency-call"
              >
                <Phone className="w-5 h-5 text-white group-hover:rotate-12 transition-transform duration-300" />
                <div className="flex flex-col items-start leading-none text-left">
                  <span className="text-[10px] text-red-200 tracking-wider uppercase font-semibold">URGENT HOTLINE</span>
                  <span className="text-base font-extrabold mt-0.5">1300 858 720</span>
                </div>
              </a>

              {/* Online Quote Button */}
              <button
                onClick={onOpenQuoteModal}
                className="group px-8 py-4 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 hover:border-slate-300 text-slate-800 font-bold text-center flex items-center justify-center gap-2 transform hover:-translate-y-0.5 transition-all duration-300"
                id="hero-request-quote"
              >
                <span>Book Free Inspection</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </motion.div>
          </div>

          {/* Premium Floating Interactive Trust Panel (Right 5 Columns) */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
            
            {/* Floating Trust Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative w-full max-w-md p-6 sm:p-8 rounded-3xl bg-gradient-to-br from-ultra-dark-blue to-ultra-navy border border-slate-800 shadow-2xl overflow-hidden glow-blue"
              id="hero-trust-panel"
            >
              {/* Card accent sheen */}
              <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-tr from-white/5 to-transparent blur-2xl transform rotate-45 pointer-events-none" />

              <h3 className="text-lg font-display font-bold text-white mb-4 flex items-center gap-2">
                <BadgeCheck className="w-5 h-5 text-ultra-cyan" />
                The Ultra Trade Guarantee
              </h3>

              <div className="mb-5 overflow-hidden rounded-2xl border border-white/10">
                <img
                  src={proTradesperson}
                  alt="Ultra tradesperson completing a roof restoration"
                  className="h-48 w-full object-cover"
                />
              </div>

              <div className="space-y-4 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 rounded bg-ultra-blue/20 text-ultra-cyan font-bold leading-none">✓</div>
                  <p><strong className="text-white">Lifetime Workmanship Warranty:</strong> If any repair we perform fails due to craftsmanship, we fix it 100% free.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 rounded bg-ultra-blue/20 text-ultra-cyan font-bold leading-none">✓</div>
                  <p><strong className="text-white">Clean Trade Guarantee:</strong> We leave your property immaculate or we deduct $150 from your service invoice.</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="mt-1 p-1 rounded bg-ultra-blue/20 text-ultra-cyan font-bold leading-none">✓</div>
                  <p><strong className="text-white">100% Fixed Quote Pricing:</strong> No surprise fees, no hidden hourly charges, and clear upfront digital breakdowns.</p>
                </div>
              </div>

              {/* Quick AI Trigger Banner inside Trust Card */}
              <div className="mt-6 p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-between">
                <div className="flex flex-col text-left">
                  <span className="text-[11px] font-mono tracking-widest text-ultra-cyan font-bold uppercase">NEED AN ANSWER?</span>
                  <span className="text-xs text-slate-200 mt-0.5">Ask our intelligent Trade Assistant</span>
                </div>
                <button
                  onClick={onOpenChat}
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-ultra-blue to-ultra-cyan hover:from-ultra-cyan hover:to-ultra-blue text-xs font-bold text-white transition-all shadow-md shadow-ultra-blue/15 cursor-pointer"
                  id="hero-ai-chat-trigger"
                >
                  Chat Now
                </button>
              </div>
            </motion.div>

            {/* Micro Floating Badges */}
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 hidden xl:flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-panel shadow-lg border-slate-200/80"
            >
              <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-bold text-slate-800">Technicians Active</span>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
              className="absolute -bottom-6 -right-6 hidden xl:flex items-center gap-2 px-4 py-2.5 rounded-2xl glass-panel shadow-lg border-slate-200/80"
            >
              <span className="text-xs font-bold text-ultra-gold">★ Top Rated Tradie 2026</span>
            </motion.div>
          </div>

        </div>

        {/* Dynamic Roll-Up Counters Section */}
        <div className="mt-20 pt-10 border-t border-slate-200/80">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 text-center md:text-left">
            
            {/* Stat 1 */}
            <div className="flex flex-col items-center md:items-start gap-1.5 p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-ultra-navy border border-slate-800 shadow-xl shadow-blue-950/10 hover:border-ultra-cyan/30 transition-all hover:scale-[1.02] duration-300">
              <div className="flex items-baseline gap-1">
                <CountingNumber target={18} suffix="+" className="text-white" />
                <span className="text-ultra-cyan text-lg font-bold font-mono">yrs</span>
              </div>
              <span className="text-sm font-bold text-white mt-1">Senior Australian Trade Experience</span>
              <span className="text-xs text-slate-300">Fully licensed & insured builders</span>
            </div>

            {/* Stat 2 */}
            <div className="flex flex-col items-center md:items-start gap-1.5 p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-ultra-navy border border-slate-800 shadow-xl shadow-blue-950/10 hover:border-ultra-cyan/30 transition-all hover:scale-[1.02] duration-300">
              <div className="flex items-baseline gap-1">
                <CountingNumber target={25} suffix="k+" className="text-white" />
                <span className="text-ultra-cyan text-lg font-bold font-mono">jobs</span>
              </div>
              <span className="text-sm font-bold text-white mt-1">Successful Projects Completed</span>
              <span className="text-xs text-slate-300">Across domestic, commercial & industrial sectors</span>
            </div>

            {/* Stat 3 */}
            <div className="flex flex-col items-center md:items-start gap-1.5 p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-ultra-navy border border-slate-800 shadow-xl shadow-blue-950/10 hover:border-ultra-cyan/30 transition-all hover:scale-[1.02] duration-300">
              <div className="flex items-baseline gap-1">
                <CountingNumber target={99} suffix="%" className="text-white" />
                <span className="text-ultra-gold text-lg font-bold font-mono">rate</span>
              </div>
              <span className="text-sm font-bold text-white mt-1">5-Star Customer Satisfaction Rating</span>
              <span className="text-xs text-slate-300">Industry-leading referral and return rate</span>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
