import React, { useState, useEffect } from "react";
import { X, CheckCircle2, Send, Phone, Clock, Award } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { LeadSubmission } from "../types";

interface QuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export default function QuoteModal({ isOpen, onClose, preselectedService = "" }: QuoteModalProps) {
  const [formData, setFormData] = useState<LeadSubmission>({
    name: "",
    email: "",
    phone: "",
    service: "Emergency Plumbing",
    address: "",
    message: "",
    urgency: "Standard"
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null);

  // Set preselected service when modal opens
  useEffect(() => {
    if (preselectedService) {
      setFormData(prev => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService, isOpen]);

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
      setSubmitStatus({ success: false, message: "Please provide your name and phone number." });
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
        // Auto close after 3 seconds on success
        setTimeout(() => {
          onClose();
          setSubmitStatus(null);
        }, 3500);
      } else {
        setSubmitStatus({ success: false, message: data.error || "Form submission failed." });
      }
    } catch (err) {
      console.error(err);
      setSubmitStatus({ success: false, message: "Network connection error. Please call us on 1300 858 720." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/40 backdrop-filter backdrop-blur-md"
          />

          {/* Panel */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-slate-200 z-10 max-h-[94vh] overflow-y-auto"
            id="quote-request-modal"
          >
            <button
              onClick={onClose}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-500 hover:text-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Title */}
            <div className="text-left mb-6">
              <span className="text-[10px] font-mono uppercase tracking-widest text-ultra-blue font-bold">
                PLATINUM MEMBERSHIP ACCESS
              </span>
              <h3 className="text-2xl font-display font-black text-slate-900 mt-1">
                Book Luxury Inspection
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Enter your details to register a priority diagnostic visit.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-left">
              {/* Name */}
              <div>
                <label className="block text-[10px] font-mono tracking-wider text-slate-500 font-bold uppercase mb-1" htmlFor="modal-name">
                  FULL NAME *
                </label>
                <input
                  type="text"
                  id="modal-name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Marcus Brodie"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-ultra-blue text-slate-800 text-xs sm:text-sm outline-none transition-colors"
                />
              </div>

              {/* Phone & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-slate-500 font-bold uppercase mb-1" htmlFor="modal-phone">
                    MOBILE NUMBER *
                  </label>
                  <input
                    type="tel"
                    id="modal-phone"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="e.g. 0412 345 678"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-ultra-blue text-slate-800 text-xs sm:text-sm outline-none transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono tracking-wider text-slate-500 font-bold uppercase mb-1" htmlFor="modal-email">
                    EMAIL ADDRESS
                  </label>
                  <input
                    type="email"
                    id="modal-email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="e.g. marcus@brighton.com.au"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-ultra-blue text-slate-800 text-xs sm:text-sm outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Service selection */}
              <div>
                <label className="block text-[10px] font-mono tracking-wider text-slate-500 font-bold uppercase mb-1" htmlFor="modal-service">
                  SERVICE SECTOR REQUIRED
                </label>
                <select
                  id="modal-service"
                  name="service"
                  value={formData.service}
                  onChange={handleInputChange}
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-ultra-blue text-slate-800 text-xs sm:text-sm outline-none"
                >
                  <option value="Emergency Plumbing">24/7 Emergency Plumbing</option>
                  <option value="Precision Roof Repairs">Precision Roof Repairs</option>
                  <option value="Premium Roof Restoration">Premium Roof Restoration</option>
                  <option value="Smarter Leak Detection">Smarter Leak Detection</option>
                  <option value="Guttering & Leaf Protection">Guttering & Leaf Protection</option>
                  <option value="Commercial Plumbing">Commercial Services</option>
                  <option value="Luxury Hot Water Upgrades">Luxury Hot Water Upgrade</option>
                  <option value="Storm & Structural Repairs">Storm Repairs</option>
                </select>
              </div>

              {/* Suburb/Address */}
              <div>
                <label className="block text-[10px] font-mono tracking-wider text-slate-500 font-bold uppercase mb-1" htmlFor="modal-address">
                  SUBURB & POSTCODE
                </label>
                <input
                  type="text"
                  id="modal-address"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  placeholder="e.g. Brighton, 3186"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-ultra-blue text-slate-800 text-xs sm:text-sm outline-none transition-colors"
                />
              </div>

              {/* Description Message */}
              <div>
                <label className="block text-[10px] font-mono tracking-wider text-slate-500 font-bold uppercase mb-1" htmlFor="modal-message">
                  ADDITIONAL COMMENTS (OPTIONAL)
                </label>
                <textarea
                  id="modal-message"
                  name="message"
                  rows={2}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell us about leaks, pressure problems, or roofing requests..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:border-ultra-blue text-slate-800 text-xs sm:text-sm outline-none resize-none"
                />
              </div>

              {/* Urgency selection */}
              <div>
                <label className="block text-[10px] font-mono tracking-wider text-slate-500 font-bold uppercase mb-1">
                  URGENCY LEVEL
                </label>
                <div className="grid grid-cols-3 gap-2 mt-1">
                  {[
                    { id: "Standard", label: "Standard" },
                    { id: "High", label: "Urgent" },
                    { id: "Emergency", label: "🚨 Emergency" }
                  ].map((urg) => {
                    const isActive = formData.urgency === urg.id;
                    return (
                      <button
                        type="button"
                        key={urg.id}
                        onClick={() => handleUrgencyClick(urg.id as any)}
                        className={`py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                          isActive 
                            ? "bg-slate-900 border-slate-900 text-white font-extrabold" 
                            : "bg-slate-50 border-slate-200 text-slate-650 hover:bg-slate-100"
                        }`}
                      >
                        {urg.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-ultra-blue to-ultra-cyan text-white font-bold text-sm shadow-xl shadow-ultra-blue/20 hover:shadow-ultra-blue/40 transition-all cursor-pointer disabled:opacity-50"
                id="modal-submit-btn"
              >
                {isSubmitting ? "Submitting details..." : "Arrange Priority Booking"}
              </button>
            </form>

            {/* Call Line Helper */}
            <div className="mt-5 p-3.5 rounded-2xl bg-slate-50 border border-slate-200 text-center flex items-center justify-center gap-2">
              <Phone className="w-4 h-4 text-ultra-blue animate-bounce" />
              <span className="text-xs text-slate-500 font-light">Prefer phone booking? Call us:</span>
              <a href="tel:1300858720" className="text-xs text-slate-900 font-extrabold hover:text-ultra-blue transition-colors">1300 858 720</a>
            </div>

            {/* Security Rules */}
            <div className="mt-4 flex items-center justify-center gap-4 text-[10px] text-slate-500 font-mono">
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> 15m Response Time
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> Lifetime Guarantee
              </span>
            </div>

            {/* Status Feedback */}
            <AnimatePresence>
              {submitStatus && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`mt-4 p-4 rounded-xl border text-xs leading-relaxed text-left flex items-start gap-3 ${
                    submitStatus.success 
                      ? "bg-emerald-50 border-emerald-200 text-emerald-800" 
                      : "bg-red-50 border-red-200 text-red-800"
                  }`}
                  id="modal-submit-status"
                >
                  <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{submitStatus.message}</span>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
