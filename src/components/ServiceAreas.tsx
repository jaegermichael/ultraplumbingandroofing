import React, { useState } from "react";
import { 
  MapPin, CheckCircle2, ShieldAlert, Phone, 
  Send, Compass, Sparkles, Building2, ChevronDown, ChevronUp
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LeadSubmission } from "../types";

interface ServiceAreasProps {
  preselectedService?: string;
}

export default function ServiceAreas({ preselectedService = "" }: ServiceAreasProps) {
  // Form state
  const [formData, setFormData] = useState<LeadSubmission>({
    name: "",
    email: "",
    phone: "",
    service: preselectedService || "Emergency Plumbing",
    address: "",
    message: "",
    urgency: "Standard"
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null);
  const [activeRegion, setActiveRegion] = useState<"sydney" | "melbourne">("sydney");

  const sydneySuburbs = [
    "Mosman & North Shore",
    "Double Bay & Eastern Suburbs",
    "Balmain & Inner West",
    "Manly & Northern Beaches",
    "Cronulla & Sutherland Shire",
    "Parramatta & Greater West"
  ];

  const melbourneSuburbs = [
    "Toorak & Stonnington",
    "Brighton & Bayside",
    "Kew & Hawthorn (Boroondara)",
    "South Yarra & Port Phillip",
    "Doncaster & Manningham",
    "Essendon & Moonee Valley"
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUrgencyClick = (urgency: "Standard" | "High" | "Emergency") => {
    setFormData(prev => ({ ...prev, urgency }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setSubmitStatus({ success: false, message: "Please enter your name and contact phone number." });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/quote-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await response.json();
      
      if (data.success) {
        setSubmitStatus({ success: true, message: data.message });
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "Emergency Plumbing",
          address: "",
          message: "",
          urgency: "Standard"
        });
      } else {
        setSubmitStatus({ success: false, message: data.error || "Something went wrong. Please try again." });
      }
    } catch (err) {
      console.error("Failed to submit request:", err);
      setSubmitStatus({ success: false, message: "Network connection error. Please call us directly on 1300 858 720." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="service-areas" className="py-24 bg-gradient-to-b from-ultra-dark-blue to-ultra-navy relative border-t border-slate-800">
      {/* Immersive Background Glows */}
      <div className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-black/20 to-transparent pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-ultra-cyan/[0.08] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-ultra-blue/[0.08] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Columns (6): Service Areas Suburb Hubs & Dynamic Visual Coverage map */}
          <div className="lg:col-span-6 text-left space-y-8">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-ultra-cyan font-bold">
                NATIONWIDE COVERAGE HUB
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight mt-2">
                Active Service Regions
              </h2>
              <p className="text-slate-300 font-light text-sm mt-3 leading-relaxed">
                Our fleet of specialized service vans operates full coverage zones across NSW and VIC. Select your region below to view available dispatch technician slots.
              </p>
            </div>

            {/* Region Selectors tab - colored dark */}
            <div className="flex gap-3 p-1 rounded-2xl bg-white/[0.06] border border-white/10 max-w-sm">
              <button
                onClick={() => setActiveRegion("sydney")}
                className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all ${
                  activeRegion === "sydney"
                    ? "bg-ultra-blue text-white shadow-lg shadow-ultra-blue/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Sydney Metro (NSW)
              </button>
              <button
                onClick={() => setActiveRegion("melbourne")}
                className={`flex-1 py-2.5 rounded-lg text-xs font-bold transition-all ${
                  activeRegion === "melbourne"
                    ? "bg-ultra-blue text-white shadow-lg shadow-ultra-blue/20"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Melbourne Metro (VIC)
              </button>
            </div>

            {/* Active Suburbs list with glowing ping indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3" id="coverage-suburbs">
              {activeRegion === "sydney" ? (
                sydneySuburbs.map((suburb, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-ultra-cyan/30 hover:bg-white/[0.06] transition-all">
                    <div className="relative flex items-center justify-center w-6 h-6">
                      <div className="absolute w-2.5 h-2.5 rounded-full bg-ultra-cyan animate-ping" />
                      <div className="w-2.5 h-2.5 rounded-full bg-ultra-cyan" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-white">{suburb}</span>
                  </div>
                ))
              ) : (
                melbourneSuburbs.map((suburb, i) => (
                  <div key={i} className="flex items-center gap-3 p-4 rounded-xl bg-white/[0.03] border border-white/10 hover:border-ultra-blue/30 hover:bg-white/[0.06] transition-all">
                    <div className="relative flex items-center justify-center w-6 h-6">
                      <div className="absolute w-2.5 h-2.5 rounded-full bg-ultra-blue animate-ping" />
                      <div className="w-2.5 h-2.5 rounded-full bg-ultra-blue" />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-white">{suburb}</span>
                  </div>
                ))
              )}
            </div>

            {/* Interactive graphical representation map mockup (dark) */}
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 relative overflow-hidden h-[200px] flex items-center justify-center">
              <Compass className="absolute top-4 right-4 w-12 h-12 text-white/[0.02]" />
              <div className="text-center space-y-3 z-10">
                <div className="flex justify-center gap-3 text-ultra-cyan">
                  <MapPin className="w-5 h-5 animate-bounce" />
                  <span className="font-mono text-[10px] tracking-widest uppercase font-bold text-slate-400 mt-1">REAL-TIME GPS DISPATCH DISCOVERY</span>
                </div>
                <h4 className="font-display font-bold text-white text-base">GPS-Tracked Client System</h4>
                <p className="text-xs text-slate-300 font-light max-w-sm leading-relaxed">
                  Every Ultra truck is equipped with full cellular GPS telemetry. We send a live tracking link to your phone with exact estimated arrival times as your technician departs.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column (6): Dynamic Quote Lead Form (Styled as a gorgeous glowing dark panel) */}
          <div className="lg:col-span-6 w-full">
            <div className="p-8 rounded-3xl bg-slate-900/60 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/40 relative overflow-hidden" id="quote-capture-panel">
              <div className="absolute top-0 left-0 w-2.5 h-full bg-gradient-to-b from-ultra-blue to-ultra-cyan" />

              <h3 className="text-xl sm:text-2xl font-display font-black text-white text-left mb-2 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-ultra-cyan animate-pulse" />
                Arrange a Free Quote & Inspection
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm font-light text-left mb-6">
                Complete our secure digital application. Our senior estimator will call you back within 15 minutes to confirm details.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                {/* Name */}
                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-slate-400 font-bold uppercase mb-1.5" htmlFor="form-name">
                    YOUR FULL NAME *
                  </label>
                  <input
                    type="text"
                    id="form-name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g. Harrison Vance"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/60 hover:bg-slate-950/80 focus:bg-slate-950 border border-white/15 focus:border-ultra-cyan text-white text-sm transition-colors outline-none placeholder-slate-500"
                  />
                </div>

                {/* Email & Phone grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono tracking-wider text-slate-400 font-bold uppercase mb-1.5" htmlFor="form-phone">
                      MOBILE NUMBER *
                    </label>
                    <input
                      type="tel"
                      id="form-phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="e.g. 0412 345 678"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/60 hover:bg-slate-950/80 focus:bg-slate-950 border border-white/15 focus:border-ultra-cyan text-white text-sm transition-colors outline-none placeholder-slate-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono tracking-wider text-slate-400 font-bold uppercase mb-1.5" htmlFor="form-email">
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      id="form-email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. harrison@vance.com.au"
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/60 hover:bg-slate-950/80 focus:bg-slate-950 border border-white/15 focus:border-ultra-cyan text-white text-sm transition-colors outline-none placeholder-slate-500"
                    />
                  </div>
                </div>

                {/* Service type selection */}
                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-slate-400 font-bold uppercase mb-1.5" htmlFor="form-service">
                    SERVICE CAPABILITY REQUIRED
                  </label>
                  <div className="relative">
                    <select
                      id="form-service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-950/60 border border-white/15 focus:border-ultra-cyan text-white text-sm transition-colors outline-none appearance-none cursor-pointer"
                    >
                      <option value="Emergency Plumbing" className="bg-slate-950 text-white">24/7 Emergency Plumbing</option>
                      <option value="Precision Roof Repairs" className="bg-slate-950 text-white">Precision Roof Repairs</option>
                      <option value="Premium Roof Restoration" className="bg-slate-950 text-white">Premium Roof Restoration</option>
                      <option value="Smarter Leak Detection" className="bg-slate-950 text-white">Smarter Leak Detection</option>
                      <option value="Guttering & Leaf Protection" className="bg-slate-950 text-white">Guttering & Leaf Protection</option>
                      <option value="Commercial Plumbing" className="bg-slate-950 text-white">Commercial Services</option>
                      <option value="Luxury Hot Water Upgrades" className="bg-slate-950 text-white">Luxury Hot Water Upgrade</option>
                      <option value="Storm & Structural Repairs" className="bg-slate-950 text-white">Storm Repairs</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-slate-400">
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </div>
                </div>

                {/* Suburb/Address */}
                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-slate-400 font-bold uppercase mb-1.5" htmlFor="form-address">
                    SUBURB & POSTCODE
                  </label>
                  <input
                    type="text"
                    id="form-address"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="e.g. Brighton, 3186"
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/60 hover:bg-slate-950/80 focus:bg-slate-950 border border-white/15 focus:border-ultra-cyan text-white text-sm transition-colors outline-none placeholder-slate-500"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-slate-400 font-bold uppercase mb-1.5" htmlFor="form-message">
                    BRIEF PROJECT DESCRIPTION
                  </label>
                  <textarea
                    id="form-message"
                    name="message"
                    rows={2}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe your plumbing or roofing issue..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-950/60 hover:bg-slate-950/80 focus:bg-slate-950 border border-white/15 focus:border-ultra-cyan text-white text-sm transition-colors outline-none resize-none placeholder-slate-500"
                  />
                </div>

                {/* Urgency selection grid buttons */}
                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-slate-400 font-bold uppercase mb-1.5">
                    URGENCY LEVEL
                  </label>
                  <div className="grid grid-cols-3 gap-2 mt-1">
                    {[
                      { id: "Standard", label: "Standard", style: "bg-white/[0.03] border-white/10 hover:border-white/30 text-slate-300" },
                      { id: "High", label: "Urgent", style: "bg-white/[0.03] border-white/10 hover:border-amber-500/50 text-amber-300" },
                      { id: "Emergency", label: "🚨 Emergency", style: "bg-white/[0.03] border-white/10 hover:border-red-500/50 text-red-300" }
                    ].map((urg) => {
                      const isActive = formData.urgency === urg.id;
                      return (
                        <button
                          type="button"
                          key={urg.id}
                          onClick={() => handleUrgencyClick(urg.id as any)}
                          className={`py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                            isActive 
                              ? "bg-white border-white text-slate-950 font-extrabold shadow-lg" 
                              : `${urg.style}`
                          }`}
                        >
                          {urg.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-ultra-blue via-ultra-cyan to-ultra-blue text-white font-bold text-base shadow-xl shadow-ultra-blue/20 hover:shadow-ultra-blue/40 hover:scale-[1.01] transition-all transform mt-2 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  id="quote-submit-btn"
                >
                  {isSubmitting ? (
                    <span>Registering details...</span>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-white" />
                      <span>Request Free Consult Now</span>
                    </>
                  )}
                </button>
              </form>

              {/* Status Message Display */}
              <AnimatePresence>
                {submitStatus && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className={`mt-4 p-4 rounded-xl border text-xs leading-relaxed text-left flex items-start gap-3 ${
                      submitStatus.success 
                        ? "bg-emerald-950/50 border-emerald-500/30 text-emerald-300" 
                        : "bg-red-950/50 border-red-500/30 text-red-300"
                    }`}
                    id="submit-status-message"
                  >
                    <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>{submitStatus.message}</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
