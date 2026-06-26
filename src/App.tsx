import { useState, useEffect } from "react";
import { 
  Phone, ArrowUp, Flame, Calendar, MapPin, 
  Clock, ShieldAlert, Award, ShieldCheck, Mail, MessageSquare, Activity
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TrustedBy from "./components/TrustedBy";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import BeforeAfter from "./components/BeforeAfter";
import ServiceAreas from "./components/ServiceAreas";
import FaqSection from "./components/FaqSection";
import ChatAssistant from "./components/ChatAssistant";
import QuoteModal from "./components/QuoteModal";
import AdminPanel from "./components/AdminPanel";

export default function App() {
  const [quoteModalOpen, setQuoteModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState("");
  const [chatOpen, setChatOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  const [servicesTracked, setServicesTracked] = useState(false);

  // Monitor scroll height to show Back-To-Top trigger
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  // Track page view landmark
  useEffect(() => {
    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "landed" })
    }).catch(err => console.error("Tracking error:", err));
  }, []);

  // Track service section scroll view
  useEffect(() => {
    const handleScrollTracking = () => {
      const servicesEl = document.getElementById("services");
      if (servicesEl && !servicesTracked) {
        const rect = servicesEl.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          setServicesTracked(true);
          fetch("/api/analytics/track", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ event: "viewed_services" })
          }).catch(err => console.error("Tracking error:", err));
        }
      }
    };
    window.addEventListener("scroll", handleScrollTracking);
    return () => window.removeEventListener("scroll", handleScrollTracking);
  }, [servicesTracked]);

  const handleOpenQuoteModal = (serviceName: string = "") => {
    setPreselectedService(serviceName);
    setQuoteModalOpen(true);
    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "initiated_form" })
    }).catch(err => console.error("Tracking error:", err));
  };

  const handleOpenChat = () => {
    setChatOpen(true);
    fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ event: "initiated_form" })
    }).catch(err => console.error("Tracking error:", err));
  };

  const handleOpenChatWithQuestion = (initialQuestion: string = "") => {
    handleOpenChat();
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="relative min-h-screen bg-[#fafbfc] text-slate-800 overflow-x-hidden bg-grid-pattern selection:bg-ultra-blue selection:text-white" id="main-application-layout">
      
      {/* Dynamic Ambient Background Radial Glows */}
      <div className="fixed top-0 left-1/4 w-[500px] h-[500px] bg-ultra-blue/[0.03] rounded-full blur-[150px] pointer-events-none z-0" />
      <div className="fixed bottom-0 right-1/4 w-[400px] h-[400px] bg-ultra-cyan/[0.03] rounded-full blur-[130px] pointer-events-none z-0" />

      {/* Floating Sticky Navigation Bar */}
      <Navbar 
        onOpenQuoteModal={() => handleOpenQuoteModal("")} 
        onOpenChat={handleOpenChat} 
      />

      {/* Main Sections Hierarchy */}
      <main className="relative z-10">
        {/* 1. Full-Screen Parallax Hero Section */}
        <Hero 
          onOpenQuoteModal={() => handleOpenQuoteModal("")} 
          onOpenChat={() => setChatOpen(true)} 
        />

        {/* 2. Accredited Seals & Social Proof section */}
        <TrustedBy />

        {/* 3. Fully Filterable Services grid cards */}
        <Services 
          onOpenQuoteModal={handleOpenQuoteModal} 
        />

        {/* 4. Comparison Metric Board & Interactive Pipeline Timeline */}
        <WhyChooseUs />

        {/* 5. Drag-To-Reveal Before & After Restorations */}
        <BeforeAfter />

        {/* 6. Active Coverage zones & Quote Lead captures */}
        <ServiceAreas 
          preselectedService={preselectedService} 
        />

        {/* 7. Interactive Accordion FAQ Section */}
        <FaqSection />
      </main>

      {/* Premium Informative Trade Footer */}
      <footer className="relative z-10 bg-slate-950 border-t border-slate-800 pt-20 pb-10" id="main-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 text-left mb-16">
            
            {/* Col 1: Brand Info */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-ultra-blue to-ultra-cyan flex items-center justify-center font-display font-black text-white text-lg">
                  U
                </div>
                <div className="flex flex-col">
                  <span className="font-display font-black text-lg tracking-tight text-white leading-none">ULTRA</span>
                  <span className="text-[9px] font-mono tracking-widest text-ultra-cyan font-bold leading-none mt-1">PLUMBING & ROOFING</span>
                </div>
              </div>
              <p className="text-xs text-slate-400 font-light leading-relaxed">
                Australia's premier high-end residential and commercial emergency trade services. Combining certified Master Plumber engineering with Colorbond Elite installations and Dulux protective membrane restorations.
              </p>
              <div className="text-xs text-slate-500 font-mono space-y-1">
                <p>ABN: 74 185 296 403</p>
                <p>Plumbing Licence: NSW 295483C | VIC 109532</p>
                <p>Roofing Licence: NSW 304859C | VIC 108429</p>
              </div>
            </div>

            {/* Col 2: Services Quick Links */}
            <div className="space-y-4">
              <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider">OUR SERVICES</h4>
              <ul className="space-y-2.5 text-xs text-slate-400 font-light">
                <li><a href="#services" className="hover:text-ultra-blue transition-colors">24/7 Emergency Plumber</a></li>
                <li><a href="#services" className="hover:text-ultra-blue transition-colors">Thermal Leak Detection</a></li>
                <li><a href="#services" className="hover:text-ultra-blue transition-colors">Colorbond Roof Restoration</a></li>
                <li><a href="#services" className="hover:text-ultra-blue transition-colors">Seamless Gutter Systems</a></li>
                <li><a href="#services" className="hover:text-ultra-blue transition-colors">Commercial Main Drainage</a></li>
                <li><a href="#services" className="hover:text-ultra-blue transition-colors">Eco Heat Pump Hot Water</a></li>
              </ul>
            </div>

            {/* Col 3: Coverage Hubs */}
            <div className="space-y-4">
              <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider">METRO COVERAGE HUBS</h4>
              <div className="space-y-4 text-xs font-light text-slate-400">
                <div className="flex gap-2 items-start">
                  <MapPin className="w-4 h-4 text-ultra-blue flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Sydney HQ</span>
                    <span>Suite 12, 100 Arthur St, North Sydney NSW 2060</span>
                  </div>
                </div>
                <div className="flex gap-2 items-start">
                  <MapPin className="w-4 h-4 text-ultra-blue flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-semibold text-white block">Melbourne HQ</span>
                    <span>Level 4, 600 Chapel St, South Yarra VIC 3141</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Col 4: Rapid Contact */}
            <div className="space-y-4">
              <h4 className="text-sm font-display font-bold text-white uppercase tracking-wider">DIRECT DISPATCH</h4>
              <div className="space-y-3">
                <a
                  href="tel:1300858720"
                  className="flex items-center gap-3 p-3.5 rounded-xl bg-red-950/40 hover:bg-red-950/60 border border-red-500/20 text-red-400 transition-colors group"
                >
                  <Flame className="w-5 h-5 text-red-500 animate-pulse" />
                  <div className="text-left">
                    <span className="text-[9px] font-mono tracking-wider block font-bold text-red-400/80">EMERGENCY 24/7 HOTLINE</span>
                    <span className="text-sm font-bold">1300 858 720</span>
                  </div>
                </a>
                <div className="flex items-center gap-3 p-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300">
                  <Mail className="w-5 h-5 text-ultra-blue" />
                  <div className="text-left">
                    <span className="text-[9px] font-mono tracking-wider block font-bold text-slate-400">EMAIL ENQUIRIES</span>
                    <span className="text-xs font-medium">bookings@ultra.com.au</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Bottom copyright and compliance logos */}
          <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 font-mono">
            <p>© {new Date().getFullYear()} Ultra Plumbing & Roofing Pty Ltd. All Rights Reserved.</p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">Terms of Trade</a>
              <span>•</span>
              <span className="text-emerald-500 flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" /> Active Licences Logged
              </span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Bottom Emergency Calling Banner (Only visible on scroll) */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 50, opacity: 0 }}
            className="fixed bottom-6 left-6 z-40 hidden md:flex items-center gap-4 p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xl"
            id="sticky-call-banner"
          >
            <div className="flex items-center gap-2 text-left">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              <span className="text-xs text-slate-800 font-bold font-mono">24/7 Dispatch Ready</span>
            </div>
            <a
              href="tel:1300858720"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs shadow-lg transition-colors"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call 1300 858 720</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Floating AI Chatbot Site-wide Widget */}
      <ChatAssistant 
        isOpen={chatOpen} 
        onClose={() => setChatOpen(false)} 
        onOpen={handleOpenChat} 
      />

      {/* Booking Consultation Modal Overlay Popup */}
      <QuoteModal 
        isOpen={quoteModalOpen} 
        onClose={() => setQuoteModalOpen(false)} 
        preselectedService={preselectedService} 
      />

      {/* Floating CRM Admin Control Trigger */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2.5 items-end text-left">
        <button
          onClick={() => setAdminOpen(true)}
          className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-900 hover:bg-slate-850 text-white font-extrabold text-xs shadow-2xl transition-all hover:scale-105 border border-white/10 group cursor-pointer"
          id="crm-dashboard-floating-btn"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <Activity className="w-4 h-4 text-ultra-cyan animate-pulse group-hover:rotate-12 transition-transform" />
          <span>Live Revenue CRM</span>
        </button>
      </div>

      {/* Booking CRM Admin Panel Component Overlay */}
      <AdminPanel 
        isOpen={adminOpen} 
        onClose={() => setAdminOpen(false)} 
      />

      {/* Back to top animated trigger button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-24 right-6 p-3.5 rounded-full bg-white hover:bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900 z-40 transition-all cursor-pointer shadow-xl backdrop-blur-md"
            aria-label="Back to top"
            id="back-to-top-btn"
          >
            <ArrowUp className="w-4 h-4" />
          </motion.button>
        )}
      </AnimatePresence>

    </div>
  );
}
