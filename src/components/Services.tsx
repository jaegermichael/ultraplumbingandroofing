import { useState } from "react";
import { 
  Flame, Wrench, Sparkles, Search, ArrowDownToLine, 
  Building2, Droplet, CloudLightning, ShieldCheck, 
  Check, ArrowRight, X, Phone
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { SERVICES_DATA } from "../data";
import { ServiceCardData } from "../types";

// Helper component to render specific Lucide icons dynamically
function ServiceIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case "Flame":
      return <Flame className={className} />;
    case "Wrench":
      return <Wrench className={className} />;
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Search":
      return <Search className={className} />;
    case "ArrowDownToLine":
      return <ArrowDownToLine className={className} />;
    case "Building2":
      return <Building2 className={className} />;
    case "Droplet":
      return <Droplet className={className} />;
    case "CloudLightning":
      return <CloudLightning className={className} />;
    default:
      return <Wrench className={className} />;
  }
}

interface ServicesProps {
  onOpenQuoteModal: (preselectedService?: string) => void;
}

export default function Services({ onOpenQuoteModal }: ServicesProps) {
  const [filter, setFilter] = useState<"all" | "plumbing" | "roofing">("all");
  const [selectedService, setSelectedService] = useState<ServiceCardData | null>(null);

  const filteredServices = SERVICES_DATA.filter((service) => {
    if (filter === "all") return true;
    if (filter === "plumbing") return service.category === "plumbing" || service.category === "both";
    if (filter === "roofing") return service.category === "roofing" || service.category === "both";
    return true;
  });

  return (
    <section id="services" className="py-24 bg-gradient-to-b from-slate-50 via-sky-50/50 to-blue-50/30 relative">
      {/* Visual Details */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-ultra-cyan/[0.04] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-ultra-blue/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="text-left">
            <span className="text-xs font-mono uppercase tracking-widest text-ultra-blue font-bold">
              PLATINUM TRADE CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-900 tracking-tight mt-2">
              Our Premium Services
            </h2>
            <p className="text-slate-600 font-light text-sm max-w-xl mt-3">
              We deliver fully licensed, compliance-certified plumbing and roofing repairs, restorations, and installations with guaranteed Elite quality craftsmanship.
            </p>
          </div>

          {/* Filtering Tabs */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-white shadow-sm border border-slate-200 self-start md:self-auto">
            <button
              onClick={() => setFilter("all")}
              className={`px-5 py-2 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
                filter === "all"
                  ? "bg-gradient-to-r from-ultra-blue to-ultra-cyan text-white shadow-md shadow-ultra-blue/15"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              All Services
            </button>
            <button
              onClick={() => setFilter("plumbing")}
              className={`px-5 py-2 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
                filter === "plumbing"
                  ? "bg-gradient-to-r from-ultra-blue to-ultra-cyan text-white shadow-md shadow-ultra-blue/15"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              Plumbing
            </button>
            <button
              onClick={() => setFilter("roofing")}
              className={`px-5 py-2 rounded-xl text-xs font-bold tracking-wide transition-all cursor-pointer ${
                filter === "roofing"
                  ? "bg-gradient-to-r from-ultra-blue to-ultra-cyan text-white shadow-md shadow-ultra-blue/15"
                  : "text-slate-500 hover:text-slate-900 hover:bg-slate-100"
              }`}
            >
              Roofing
            </button>
          </div>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" id="services-grid">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => {
              // Determine card top border color based on category
              const borderAccentClass = 
                service.category === "plumbing" 
                  ? "border-t-4 border-t-ultra-blue" 
                  : service.category === "roofing" 
                    ? "border-t-4 border-t-ultra-gold" 
                    : "border-t-4 border-t-ultra-cyan";

              return (
                <motion.div
                  layout
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  key={service.id}
                  className={`group relative rounded-2xl p-6 bg-gradient-to-b from-blue-50/40 via-white to-white border border-blue-100/70 hover:from-blue-50/80 hover:to-white hover:border-blue-300 hover:shadow-xl hover:shadow-blue-100/40 transition-premium shadow-md flex flex-col justify-between h-[360px] cursor-pointer ${borderAccentClass}`}
                  onClick={() => setSelectedService(service)}
                  id={`service-card-${service.id}`}
                >
                {/* Glowing Background Glow on Card Hover */}
                <div className="absolute inset-0 bg-gradient-to-b from-ultra-blue/[0.04] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />

                <div>
                  {/* Card Header (Icon & Tag) */}
                  <div className="flex items-center justify-between mb-6">
                    <div className="w-12 h-12 rounded-xl bg-blue-50 group-hover:bg-ultra-blue/10 border border-blue-100 group-hover:border-ultra-blue/20 flex items-center justify-center text-ultra-blue transition-colors">
                      <ServiceIcon name={service.iconName} className="w-6 h-6 group-hover:scale-110 transition-transform" />
                    </div>

                    {service.emergency && (
                      <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-red-50 border border-red-200 text-red-600 font-mono text-[9px] font-bold tracking-wider uppercase">
                        <Flame className="w-3 h-3 text-red-500 animate-pulse" />
                        24/7 Priority
                      </span>
                    )}
                  </div>

                  {/* Card Title */}
                  <h3 className="text-xl font-display font-bold text-slate-900 mb-2 leading-tight group-hover:text-ultra-blue transition-colors">
                    {service.title}
                  </h3>

                  {/* Card Short Description */}
                  <p className="text-slate-600 font-light text-sm line-clamp-3 leading-relaxed mb-4">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Learn More Trigger footer */}
                <div className="flex items-center justify-between pt-4 border-t border-blue-100/50 relative z-10">
                  <span className="text-xs font-semibold text-slate-500 group-hover:text-slate-800 transition-colors">
                    Explore Details
                  </span>
                  <div className="w-8 h-8 rounded-full bg-blue-50/50 group-hover:bg-ultra-blue text-slate-400 group-hover:text-white flex items-center justify-center transition-all duration-300 transform group-hover:translate-x-1 border border-blue-100/40">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
          </AnimatePresence>
        </div>

        {/* Emergency Banner */}
        <div className="mt-16 p-8 rounded-3xl bg-gradient-to-r from-red-50 to-red-100/50 border border-red-200 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-grid-pattern opacity-10" />
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-5">
            <div className="w-14 h-14 rounded-2xl bg-red-100 text-red-600 border border-red-200 flex items-center justify-center animate-pulse">
              <Flame className="w-8 h-8" />
            </div>
            <div>
              <h4 className="text-xl font-display font-black text-red-900">Need Urgent Trade Assistance?</h4>
              <p className="text-sm text-red-700/85 font-light mt-1">Sewer overflowing, flooding, gas leaks or active storm damage? Our on-call crew is already packed.</p>
            </div>
          </div>
          <a
            href="tel:1300858720"
            className="relative z-10 flex items-center gap-3 px-8 py-4 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-base shadow-xl shadow-red-600/20 hover:shadow-red-500/30 transition-all duration-300"
          >
            <Phone className="w-5 h-5" />
            Dispatch On-Call Technician: 1300 858 720
          </a>
        </div>

      </div>

      {/* Service Detail Full-Screen Overlay Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Modal Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-filter backdrop-blur-md"
            />

            {/* Modal Panel */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200 z-10 overflow-hidden"
              id="service-detail-modal"
            >
              <button
                onClick={() => setSelectedService(null)}
                className="absolute top-6 right-6 p-2 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Icon & Category Category */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-ultra-blue/10 text-ultra-blue flex items-center justify-center">
                  <ServiceIcon name={selectedService.iconName} className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-ultra-blue block">
                    {selectedService.category === "both" ? "Plumbing & Roofing" : selectedService.category}
                  </span>
                  {selectedService.emergency && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono text-red-600 uppercase font-bold mt-0.5">
                      🚨 On-Call Emergency Service
                    </span>
                  )}
                </div>
              </div>

              {/* Title & Long Desc */}
              <h3 className="text-2xl sm:text-3xl font-display font-black text-slate-900 mb-4">
                {selectedService.title}
              </h3>
              <p className="text-slate-600 font-light text-sm sm:text-base leading-relaxed mb-6">
                {selectedService.fullDesc}
              </p>

              {/* Core Features list */}
              <div className="space-y-3 mb-8">
                <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 font-bold">
                  WHAT IS INCLUDED:
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedService.features.map((feature, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-slate-600">
                      <div className="p-0.5 rounded-full bg-ultra-blue/10 text-ultra-blue mt-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Price estimate block & CTA */}
              <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/60 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-slate-500 block">
                    PRICE RANGE INDICATOR
                  </span>
                  <span className="text-sm font-semibold text-amber-800 mt-1 inline-block">
                    {selectedService.priceEstimate || "Competitive Custom Quotes"}
                  </span>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      setSelectedService(null);
                      onOpenQuoteModal(selectedService.title);
                    }}
                    className="flex-grow sm:flex-none px-6 py-3 rounded-xl bg-gradient-to-r from-ultra-blue to-ultra-cyan hover:from-ultra-cyan hover:to-ultra-blue text-white font-bold text-sm shadow-lg shadow-ultra-blue/20 transition-all"
                  >
                    Arrange Visit
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
}
