import React, { useState, useEffect } from "react";
import { Phone, ShieldCheck, Menu, X, Flame, FileText, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NavbarProps {
  onOpenQuoteModal: () => void;
  onOpenChat: () => void;
}

// Custom animated path component for the hamburger menu
const Path = (props: any) => (
  <motion.path
    fill="transparent"
    strokeWidth="2.5"
    stroke="currentColor"
    strokeLinecap="round"
    {...props}
  />
);

export default function Navbar({ onOpenQuoteModal, onOpenChat }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      // Scrolled state
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Scroll progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        setScrollProgress((window.scrollY / totalHeight) * 100);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const menuItems = [
    { name: "Services", href: "#services" },
    { name: "Why Ultra", href: "#why-choose-us" },
    { name: "Before & After", href: "#before-after" },
    { name: "Service Areas", href: "#service-areas" },
    { name: "Process", href: "#process" },
    { name: "FAQs", href: "#faqs" },
  ];

  return (
    <>
      {/* Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 h-[3px] bg-gradient-to-r from-ultra-blue via-ultra-cyan to-ultra-gold z-[100] transition-all duration-75" style={{ width: `${scrollProgress}%` }} id="scroll-progress-bar" />

      {/* Floating Header */}
      <header
        id="main-navbar"
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[94%] max-w-7xl z-50 rounded-2xl transition-all duration-300 ${
          scrolled 
            ? "glass-panel shadow-xl py-3 border-slate-200/50" 
            : "bg-transparent py-5 border-transparent"
        }`}
      >
        <div id="navbar-container" className="px-4 md:px-6 xl:px-8 flex items-center justify-between gap-4">
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-2 group flex-shrink-0">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-ultra-blue to-ultra-cyan overflow-hidden shadow-lg shadow-ultra-blue/20">
              <span className="font-display font-extrabold text-white text-xl tracking-tight">U</span>
              <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col flex-shrink-0 text-left">
              <span className="font-display font-black text-base sm:text-lg tracking-tight text-slate-900 group-hover:text-ultra-blue transition-colors leading-none whitespace-nowrap">
                ULTRA
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-ultra-blue font-bold leading-none mt-1 whitespace-nowrap">
                PLUMBING & ROOFING
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-6 flex-shrink-0">
            {menuItems.map((item) => {
              const isSecondary = ["Why Ultra", "Before & After", "Process"].includes(item.name);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  className={`text-xs xl:text-sm font-semibold text-slate-600 hover:text-slate-950 transition-colors relative py-1 group whitespace-nowrap ${
                    isSecondary ? "hidden xl:inline-block" : "inline-block"
                  }`}
                >
                  {item.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-ultra-blue transition-all duration-300 group-hover:w-full" />
                </a>
              );
            })}
          </nav>

          {/* CTA Buttons & Phone */}
          <div className="hidden sm:flex items-center gap-2 xl:gap-4 flex-shrink-0">
            {/* Quick Phone CTA */}
            <a
              href="tel:1300858720"
              className="hidden md:flex items-center gap-1.5 xl:gap-2 px-3 xl:px-4 py-2 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 hover:border-red-300 text-red-600 text-xs xl:text-sm font-bold tracking-wide transition-all duration-300 whitespace-nowrap"
              id="nav-phone-cta"
            >
              <Flame className="w-3.5 h-3.5 xl:w-4 xl:h-4 animate-pulse text-red-500 flex-shrink-0" />
              <span className="hidden xl:inline">EMERGENCY:</span> 1300 858 720
            </a>

            {/* Quote Request CTA */}
            <button
              onClick={() => onOpenQuoteModal()}
              className="relative overflow-hidden group px-3.5 xl:px-5 py-2 xl:py-2.5 rounded-xl bg-gradient-to-r from-ultra-blue to-ultra-cyan hover:from-ultra-cyan hover:to-ultra-blue font-bold text-xs xl:text-sm text-white shadow-lg shadow-ultra-blue/10 hover:shadow-ultra-blue/30 transition-all duration-300 transform hover:-translate-y-0.5 flex items-center gap-1.5 xl:gap-2 whitespace-nowrap"
              id="nav-quote-cta"
            >
              <FileText className="w-3.5 h-3.5 xl:w-4 xl:h-4 flex-shrink-0" />
              <span>Book Inspection</span>
              <ChevronRight className="w-3.5 h-3.5 xl:w-4 xl:h-4 flex-shrink-0 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex xl:hidden items-center gap-2">
            <a
              href="tel:1300858720"
              className="md:hidden p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center transition-colors"
              aria-label="Call Emergency Hotline"
            >
              <Phone className="w-4 h-4" />
            </a>
            
            {/* Animated Hamburger Button with SVG paths */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-slate-950 transition-colors relative z-[60] flex items-center justify-center"
              aria-label="Toggle Navigation Menu"
              id="mobile-menu-toggle"
            >
              <svg width="20" height="20" viewBox="0 0 23 23">
                <Path
                  variants={{
                    closed: { d: "M 2 2.5 L 20 2.5" },
                    open: { d: "M 3 16.5 L 17 2.5" }
                  }}
                  animate={mobileMenuOpen ? "open" : "closed"}
                  transition={{ duration: 0.3 }}
                />
                <Path
                  d="M 2 9.423 L 20 9.423"
                  variants={{
                    closed: { opacity: 1 },
                    open: { opacity: 0 }
                  }}
                  animate={mobileMenuOpen ? "open" : "closed"}
                  transition={{ duration: 0.2 }}
                />
                <Path
                  variants={{
                    closed: { d: "M 2 16.346 L 20 16.346" },
                    open: { d: "M 3 2.5 L 17 16.346" }
                  }}
                  animate={mobileMenuOpen ? "open" : "closed"}
                  transition={{ duration: 0.3 }}
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Full-Screen / Slide-in Overlay Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ x: "100%", opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 200 }}
              className="fixed inset-0 z-50 xl:hidden bg-white/98 backdrop-blur-xl flex flex-col justify-between"
              id="mobile-nav-panel"
            >
              {/* Header inside overlay to keep user context */}
              <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                <a href="#" className="flex items-center gap-2" onClick={() => setMobileMenuOpen(false)}>
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-ultra-blue to-ultra-cyan flex items-center justify-center font-display font-black text-white text-lg">
                    U
                  </div>
                  <div className="flex flex-col text-left">
                    <span className="font-display font-black text-base tracking-tight text-slate-900 leading-none">ULTRA</span>
                    <span className="text-[9px] font-mono tracking-widest text-ultra-blue font-bold leading-none mt-1">PLUMBING & ROOFING</span>
                  </div>
                </a>
                
                {/* Spacer to shift layout alignment */}
                <div className="w-10 h-10" />
              </div>

              {/* Navigation links with staggered slide-in */}
              <div className="p-8 flex-grow flex flex-col justify-center gap-6 text-left">
                {menuItems.map((item, idx) => (
                  <motion.a
                    initial={{ x: 50, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    exit={{ x: 50, opacity: 0 }}
                    transition={{ delay: idx * 0.05, type: "spring", stiffness: 150 }}
                    key={item.name}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-2xl font-display font-extrabold text-slate-800 hover:text-ultra-blue transition-colors flex items-center justify-between group py-2 border-b border-slate-100"
                  >
                    <span>{item.name}</span>
                    <ChevronRight className="w-6 h-6 text-ultra-blue translate-x-2 opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </motion.a>
                ))}
              </div>

              {/* Emergency and Quote button actions at bottom */}
              <div className="p-6 border-t border-slate-100 bg-slate-50 flex flex-col gap-3">
                <a
                  href="tel:1300858720"
                  className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 font-bold text-sm tracking-wide transition-colors"
                >
                  <Flame className="w-4 h-4 animate-pulse text-red-500" />
                  CALL EMERGENCY 24/7: 1300 858 720
                </a>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuoteModal();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-gradient-to-r from-ultra-blue to-ultra-cyan text-white font-bold text-sm shadow-lg shadow-ultra-blue/20"
                >
                  <FileText className="w-4 h-4" />
                  BOOK PRIORITY INSPECTION
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
