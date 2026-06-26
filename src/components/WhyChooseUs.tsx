import { useState } from "react";
import { 
  Check, X, ShieldAlert, Award, Calendar, 
  Layers, Clock, ClipboardCheck, Settings, AwardIcon, Sparkles
} from "lucide-react";
import { motion } from "motion/react";

export default function WhyChooseUs() {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      number: "01",
      title: "Contact Us",
      desc: "Instantly request a quote online or dial our 24/7 hotline. We send an immediate SMS appointment confirmation containing a live technician-tracking link.",
      icon: Clock
    },
    {
      number: "02",
      title: "Free Onsite Inspection",
      desc: "An expert licensed technician arrives on-time in a fully loaded service vehicle. We conduct non-invasive thermal imaging and ultrasonic diagnostics for free.",
      icon: Calendar
    },
    {
      number: "03",
      title: "Detailed Upfront Quote",
      desc: "We deliver a transparent, fully itemized digital quote onsite. You get 3 price options customized for your budget, with zero hidden fees or surprises.",
      icon: ClipboardCheck
    },
    {
      number: "04",
      title: "Elite Professional Service",
      desc: "Our Master Plumbers and Roofers execute your service using premium materials. We treat your property like a palace, maintaining dust barriers and full cleanups.",
      icon: Settings
    },
    {
      number: "05",
      title: "Lifetime Guarantee",
      desc: "Once work is finalized, we register your Lifetime Workmanship Guarantee in our customer portal. We follow up in 48 hours to ensure absolute satisfaction.",
      icon: Award
    }
  ];

  const comparisonItems = [
    {
      metric: "Service Warranty",
      ultra: "Lifetime Workmanship Guarantee",
      competitor: "12 Months or None"
    },
    {
      metric: "Pricing Model",
      ultra: "100% Upfront Fixed Quote Pricing",
      competitor: "Vague hourly rates with surprise fees"
    },
    {
      metric: "Emergency Arrival",
      ultra: "Guaranteed under 30 minutes onsite",
      competitor: "Hours of waiting with no updates"
    },
    {
      metric: "Cleanliness Policy",
      ultra: "Immaculate cleanup or we pay you $150",
      competitor: "Muddy boots and left-behind trade waste"
    },
    {
      metric: "Diagnostic Equipment",
      ultra: "Military-grade thermal & acoustic tools",
      competitor: "Guesswork & breaking walls to find leaks"
    }
  ];

  return (
    <section id="why-choose-us" className="py-24 bg-gradient-to-b from-white via-sky-50/20 to-white border-t border-slate-100 relative">
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] bg-ultra-blue/[0.04] rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-16">
          <span className="text-xs font-mono uppercase tracking-widest text-ultra-blue font-bold">
            THE ULTRA TRADE PRINCIPLES
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-slate-900 mt-2 tracking-tight">
            Setting the Platinum Standard
          </h2>
          <p className="text-slate-600 font-light text-sm max-w-xl mx-auto mt-3">
            Compare our professional metrics against typical industry standards, and walk through our premium service execution pipeline.
          </p>
        </div>

        {/* Part 1: Grid (Comparison Matrix on Left, Authenticity Photo on Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          
          {/* Comparison table */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="text-xl sm:text-2xl font-display font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-6 h-6 text-ultra-blue" />
              How we beat the competition:
            </h3>

            <div className="rounded-2xl border border-slate-200 overflow-hidden glass-panel shadow-md shadow-slate-100/30" id="comparison-matrix">
              {/* Table Header (Sleek Dark Premium Gradient) */}
              <div className="grid grid-cols-12 bg-gradient-to-r from-slate-900 to-ultra-navy border-b border-slate-800 p-4 font-mono text-[11px] font-bold text-white tracking-wider">
                <div className="col-span-4 text-slate-300">PERFORMANCE METRIC</div>
                <div className="col-span-5 text-ultra-cyan flex items-center gap-1">
                  <span>THE ULTRA STANDARD</span>
                  <Sparkles className="w-3 h-3 text-ultra-cyan animate-pulse" />
                </div>
                <div className="col-span-3 text-slate-400">AVERAGE TRADIE</div>
              </div>

              {/* Table Rows */}
              <div className="divide-y divide-slate-100">
                {comparisonItems.map((item, idx) => (
                  <div key={idx} className="grid grid-cols-12 p-4 items-center text-xs sm:text-sm hover:bg-slate-50/50 transition-colors">
                    <div className="col-span-4 font-medium text-slate-600">{item.metric}</div>
                    <div className="col-span-5 font-semibold text-slate-800 flex items-center gap-2">
                      <div className="p-0.5 rounded-full bg-ultra-blue/10 text-ultra-blue">
                        <Check className="w-3.5 h-3.5" />
                      </div>
                      <span>{item.ultra}</span>
                    </div>
                    <div className="col-span-3 text-slate-500 flex items-center gap-2">
                      <div className="p-0.5 rounded-full bg-red-50 text-red-600">
                        <X className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs">{item.competitor}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Authentic image + value list */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-slate-200 aspect-[4/3] group">
              <img 
                src="/src/assets/images/pro_tradesperson_1782433691228.jpg" 
                alt="Elite Australian Trade Specialist at work" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[6s]"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
              
              {/* Floating badge over image */}
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl glass-panel border-slate-200/80">
                <p className="text-xs font-mono text-ultra-blue font-bold uppercase tracking-widest">
                  ON-SITE DISPATCH READY
                </p>
                <p className="text-sm font-semibold text-white mt-1">
                  Vehicles loaded with Dulux AcraTex coatings, Colorbond sheets, and premium copper fittings.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Part 2: Interactive Service Timeline Process */}
        <div className="border-t border-slate-200/80 pt-24" id="process">
          <div className="text-center mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-ultra-blue font-bold">
              OUR SERVICE TIMELINE
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mt-1">
              Your Professional Service Experience
            </h3>
            <p className="text-slate-600 text-sm font-light mt-2 max-w-lg mx-auto">
              We guide you smoothly through a completely digital, worry-free process from the first click to the final workmanship sign-off.
            </p>
          </div>

          {/* Steps Timeline Horizontal Desktop, Vertical Mobile */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {steps.map((step, idx) => {
              const IconComp = step.icon;
              const isSelected = activeStep === idx;
              const isBlueStep = idx % 2 === 1; // Step 2 (idx 1), Step 4 (idx 3) are blue
              
              return (
                <div 
                  key={step.number}
                  className={`p-6 rounded-2xl transition-premium cursor-pointer border flex flex-col justify-between min-h-[220px] transition-all duration-300 ${
                    isBlueStep
                      ? isSelected
                        ? "bg-gradient-to-br from-ultra-blue to-ultra-navy text-white border-ultra-cyan shadow-xl shadow-ultra-blue/30 border-2 scale-[1.01]"
                        : "bg-gradient-to-br from-ultra-blue/95 to-ultra-navy border-transparent text-white hover:brightness-105 shadow-md shadow-ultra-blue/10"
                      : isSelected 
                        ? "border-ultra-blue bg-gradient-to-br from-ultra-blue/[0.04] to-ultra-cyan/[0.04] shadow-lg shadow-ultra-blue/10 border-2" 
                        : "bg-white hover:bg-slate-50 border-slate-100 hover:border-slate-200 shadow-sm"
                  }`}
                  onClick={() => setActiveStep(idx)}
                  id={`process-step-${idx}`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-xs font-mono font-bold tracking-widest ${
                      isBlueStep
                        ? isSelected ? "text-ultra-cyan" : "text-slate-300"
                        : isSelected ? "text-ultra-blue" : "text-slate-500"
                    }`}>
                      STEP {step.number}
                    </span>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-colors ${
                      isBlueStep
                        ? isSelected
                          ? "bg-ultra-cyan/20 border-ultra-cyan/30 text-ultra-cyan"
                          : "bg-white/10 border-white/15 text-slate-200"
                        : isSelected 
                          ? "bg-ultra-blue/10 border-ultra-blue/20 text-ultra-blue" 
                          : "bg-slate-50 border-slate-200/60 text-slate-400"
                    }`}>
                      <IconComp className="w-4 h-4" />
                    </div>
                  </div>

                  <div className="mt-6">
                    <h4 className={`font-display font-bold text-base ${isBlueStep ? "text-white" : "text-slate-800"}`}>
                      {step.title}
                    </h4>
                    <p className={`text-xs font-light mt-2 leading-relaxed line-clamp-4 ${isBlueStep ? "text-slate-200" : "text-slate-600"}`}>
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Active Step Large Detail Readout */}
          {(() => {
            const isActiveStepBlue = activeStep % 2 === 1;
            return (
              <div className={`mt-8 p-6 sm:p-8 rounded-2xl transition-all duration-500 text-left ${
                isActiveStepBlue
                  ? "bg-gradient-to-br from-ultra-dark-blue to-ultra-navy border border-slate-800 shadow-2xl shadow-blue-950/20"
                  : "border border-blue-100/60 bg-gradient-to-br from-blue-50/20 via-white to-white shadow-xl shadow-blue-100/30"
              }`}>
                <div className="flex items-start gap-4">
                  <div className={`text-4xl font-display font-black mt-1 transition-colors duration-500 ${
                    isActiveStepBlue ? "text-ultra-cyan/30" : "text-ultra-blue/20"
                  }`}>
                    {steps[activeStep].number}
                  </div>
                  <div>
                    <h4 className={`text-lg font-display font-bold transition-colors duration-500 ${
                      isActiveStepBlue ? "text-white" : "text-slate-900"
                    }`}>
                      {steps[activeStep].title} – Comprehensive Overview
                    </h4>
                    <p className={`text-sm font-light mt-2 leading-relaxed transition-colors duration-500 ${
                      isActiveStepBlue ? "text-slate-200" : "text-slate-600"
                    }`}>
                      {steps[activeStep].desc} We promise seamless communication, GPS-tracked arrival alerts, upfront digital signoffs, licensing documentation on demand, and full video/photo proof of all structural installations before invoicing.
                    </p>
                  </div>
                </div>
              </div>
            );
          })()}

        </div>

      </div>
    </section>
  );
}
