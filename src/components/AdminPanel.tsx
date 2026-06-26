import React, { useState, useEffect } from "react";
import { 
  X, DollarSign, TrendingUp, Users, Percent, Activity, Sparkles, 
  RefreshCw, Trash2, Search, UserPlus, FileSpreadsheet, Layers, 
  Clock, Phone, ShieldAlert, CheckCircle, Mail, MapPin, BadgePercent, ChevronRight, AlertCircle
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  address: string;
  message: string;
  urgency: string;
  status: "New" | "Contacted" | "Inspection Booked" | "Completed" | "Archived";
  value: number;
  timestamp: string;
}

interface Analytics {
  pageViews: number;
  viewedServices: number;
  initiatedForm: number;
  completedQuote: number;
  activityLogs: Array<{ id: string; text: string; type: string; timestamp: string }>;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("All");
  const [isLoading, setIsLoading] = useState(true);
  const [showSimNotification, setShowSimNotification] = useState(false);
  const [simMessage, setSimMessage] = useState("");
  const [isUpdatingId, setIsUpdatingId] = useState<string | null>(null);

  // Form State for Manual Lead Entry
  const [manualForm, setManualForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "Emergency Plumbing",
    address: "",
    message: "",
    urgency: "Standard",
    value: 380
  });
  const [showManualForm, setShowManualForm] = useState(false);

  // Fetch data
  const fetchData = async () => {
    try {
      const response = await fetch("/api/analytics/stats");
      const data = await response.json();
      if (data.success) {
        setLeads(data.leads);
        setAnalytics(data.analytics);
      }
    } catch (error) {
      console.error("Error fetching CRM analytics:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      setIsLoading(true);
      fetchData();
      // Poll analytics every 5 seconds for live simulation updates
      const interval = setInterval(fetchData, 5000);
      return () => clearInterval(interval);
    }
  }, [isOpen]);

  // Update Lead Status
  const handleUpdateStatus = async (leadId: string, status: string, customValue?: number) => {
    setIsUpdatingId(leadId);
    try {
      const response = await fetch("/api/leads/update-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadId, status, value: customValue })
      });
      const data = await response.json();
      if (data.success) {
        setLeads(data.leads);
        fetchData();
      }
    } catch (error) {
      console.error("Error updating status:", error);
    } finally {
      setIsUpdatingId(null);
    }
  };

  // Trigger simulated active user signup
  const handleTriggerSimulation = async () => {
    try {
      const response = await fetch("/api/leads/simulate", { method: "POST" });
      const data = await response.json();
      if (data.success) {
        setSimMessage(`🔥 New Revenue Lead Simulated: ${data.lead.name} signed up for ${data.lead.service}!`);
        setShowSimNotification(true);
        fetchData();
        setTimeout(() => setShowSimNotification(false), 5000);
      }
    } catch (error) {
      console.error("Simulation trigger failed:", error);
    }
  };

  // Reset Session data
  const handleResetAnalytics = async () => {
    if (confirm("Are you sure you want to reset and re-seed the CRM analytics session? This will restore baseline mock metrics.")) {
      try {
        const response = await fetch("/api/analytics/reset", { method: "POST" });
        const data = await response.json();
        if (data.success) {
          setLeads(data.leads);
          setAnalytics(data.analytics);
        }
      } catch (error) {
        console.error("Reset failed:", error);
      }
    }
  };

  // Manual Lead Creation Submission
  const handleManualSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualForm.name || !manualForm.phone) {
      alert("Name and phone number are required!");
      return;
    }
    try {
      const response = await fetch("/api/quote-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(manualForm)
      });
      const data = await response.json();
      if (data.success) {
        setSimMessage(`✅ Lead Created Manually: ${manualForm.name}`);
        setShowSimNotification(true);
        setShowManualForm(false);
        setManualForm({
          name: "",
          phone: "",
          email: "",
          service: "Emergency Plumbing",
          address: "",
          message: "",
          urgency: "Standard",
          value: 380
        });
        fetchData();
        setTimeout(() => setShowSimNotification(false), 4000);
      }
    } catch (error) {
      console.error("Manual lead submission failed:", error);
    }
  };

  // Calculate high level revenue totals
  const totalRealizedRevenue = leads
    .filter(l => l.status === "Completed")
    .reduce((acc, l) => acc + (Number(l.value) || 0), 0);

  const totalPipelineRevenue = leads
    .filter(l => ["New", "Contacted", "Inspection Booked"].includes(l.status))
    .reduce((acc, l) => acc + (Number(l.value) || 0), 0);

  const totalLeadsCount = leads.length;

  // Filter leads
  const filteredLeads = leads.filter(l => {
    const matchesSearch = 
      l.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.service.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.address.toLowerCase().includes(searchQuery.toLowerCase()) ||
      l.phone.includes(searchQuery);
    
    if (filterStatus === "All") return matchesSearch;
    return l.status === filterStatus && matchesSearch;
  });

  const pageViews = analytics?.pageViews || 1;
  const viewedServices = analytics?.viewedServices || 0;
  const initiatedForm = analytics?.initiatedForm || 0;
  const completedQuote = analytics?.completedQuote || 0;

  // Conversion rate percentage
  const conversionRate = ((completedQuote / pageViews) * 100).toFixed(1);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-hidden" id="crm-admin-modal">
      <motion.div 
        initial={{ opacity: 0, scale: 0.98, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.98, y: 15 }}
        className="bg-white border border-slate-200 shadow-2xl rounded-3xl w-full max-w-7xl h-[92vh] flex flex-col overflow-hidden relative"
      >
        {/* Banner Alert Toast */}
        <AnimatePresence>
          {showSimNotification && (
            <motion.div 
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-5 py-3 rounded-full text-xs sm:text-sm font-semibold flex items-center gap-2.5 shadow-xl z-[60] border border-white/10"
            >
              <Sparkles className="w-4 h-4 text-ultra-cyan animate-pulse" />
              <span>{simMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Admin Header */}
        <div className="p-6 bg-slate-50 border-b border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-slate-900 to-slate-800 flex items-center justify-center text-white shadow-lg shadow-slate-900/20">
              <Activity className="w-6 h-6 animate-pulse text-ultra-cyan" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono tracking-widest bg-slate-200 text-slate-800 font-bold px-2 py-0.5 rounded-full">
                  REVENUE ENGINE
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] text-emerald-600 font-mono font-extrabold">LIVE</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-display font-black text-slate-900 mt-1">
                CRM Admin Console
              </h2>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleTriggerSimulation}
              className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-850 text-white font-bold text-xs flex items-center gap-2 shadow-lg transition-all cursor-pointer"
              title="Simulate a real-time hot plumbing or roofing customer lead form signup"
            >
              <Sparkles className="w-4 h-4 text-ultra-cyan" />
              <span>Simulate User Signup</span>
            </button>
            <button
              onClick={() => setShowManualForm(!showManualForm)}
              className="px-4 py-2.5 rounded-xl bg-ultra-blue hover:bg-ultra-blue-dark text-white font-bold text-xs flex items-center gap-2 transition-colors cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Add Manual Lead</span>
            </button>
            <button
              onClick={handleResetAnalytics}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
              title="Reset metrics to initial session values"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Dashboard Grid Content */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50/50">
          
          {/* Manual Lead Modal/Form Expansion */}
          <AnimatePresence>
            {showManualForm && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm text-left overflow-hidden"
              >
                <h4 className="text-sm font-bold text-slate-900 mb-3 flex items-center gap-2">
                  <UserPlus className="w-4 h-4 text-ultra-blue" />
                  Create Manual Lead Record (CRM Direct Entry)
                </h4>
                <form onSubmit={handleManualSubmit} className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 font-bold mb-1">CLIENT NAME</label>
                    <input 
                      type="text" 
                      required
                      value={manualForm.name} 
                      onChange={e => setManualForm({...manualForm, name: e.target.value})} 
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm outline-none"
                      placeholder="Marcus Aurelius"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 font-bold mb-1">PHONE NUMBER</label>
                    <input 
                      type="text" 
                      required
                      value={manualForm.phone} 
                      onChange={e => setManualForm({...manualForm, phone: e.target.value})} 
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm outline-none"
                      placeholder="0412 345 678"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 font-bold mb-1">EMAIL ADDRESS</label>
                    <input 
                      type="email" 
                      value={manualForm.email} 
                      onChange={e => setManualForm({...manualForm, email: e.target.value})} 
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm outline-none"
                      placeholder="marcus@empire.com"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 font-bold mb-1">SERVICE TYPE</label>
                    <select
                      value={manualForm.service}
                      onChange={e => {
                        const s = e.target.value;
                        let val = 380;
                        if (s === "Precision Roof Repairs") val = 1200;
                        if (s === "Colorbond Roof Restoration") val = 8500;
                        if (s === "Seamless Gutter Systems") val = 1800;
                        if (s === "Eco Heat Pump Hot Water") val = 4500;
                        setManualForm({...manualForm, service: s, value: val});
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm outline-none"
                    >
                      <option value="Emergency Plumbing">24/7 Emergency Plumbing</option>
                      <option value="Precision Roof Repairs">Precision Roof Repairs</option>
                      <option value="Colorbond Roof Restoration">Colorbond Roof Restoration</option>
                      <option value="Seamless Gutter Systems">Seamless Gutter Systems</option>
                      <option value="Eco Heat Pump Hot Water">Eco Heat Pump Hot Water</option>
                    </select>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-mono text-slate-500 font-bold mb-1">ADDRESS & SUBURB</label>
                    <input 
                      type="text" 
                      value={manualForm.address} 
                      onChange={e => setManualForm({...manualForm, address: e.target.value})} 
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm outline-none"
                      placeholder="Cammeray, NSW 2062"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 font-bold mb-1">ESTIMATED VALUE ($)</label>
                    <input 
                      type="number" 
                      value={manualForm.value} 
                      onChange={e => setManualForm({...manualForm, value: Number(e.target.value)})} 
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm outline-none font-semibold text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-slate-500 font-bold mb-1">URGENCY</label>
                    <select
                      value={manualForm.urgency}
                      onChange={e => setManualForm({...manualForm, urgency: e.target.value})}
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm outline-none"
                    >
                      <option value="Standard">Standard</option>
                      <option value="High">High</option>
                      <option value="Emergency">Emergency 24/7</option>
                    </select>
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-[10px] font-mono text-slate-500 font-bold mb-1">JOB DETAILS / CONCERN</label>
                    <input 
                      type="text" 
                      value={manualForm.message} 
                      onChange={e => setManualForm({...manualForm, message: e.target.value})} 
                      className="w-full px-3 py-2 rounded-lg bg-slate-50 border border-slate-200 text-xs sm:text-sm outline-none"
                      placeholder="Dripping copper valve, pressure is low."
                    />
                  </div>
                  <div className="flex items-end">
                    <button
                      type="submit"
                      className="w-full py-2 bg-ultra-blue text-white text-xs sm:text-sm font-bold rounded-lg transition-colors hover:bg-ultra-blue-dark cursor-pointer"
                    >
                      Save to Database
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Top Level Metric Dashboard cards (Revenue Machine stats) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Metric 1: Realized Sales */}
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between shadow-sm relative overflow-hidden group">
              <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-[0.03] text-slate-900 group-hover:scale-110 transition-transform duration-500">
                <DollarSign className="w-32 h-32" />
              </div>
              <div className="text-left space-y-1.5 relative z-10">
                <span className="text-[10px] font-mono text-emerald-600 font-extrabold flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5" /> RECOGNIZED REVENUE
                </span>
                <h3 className="text-2xl font-display font-black text-slate-900">
                  ${totalRealizedRevenue.toLocaleString()}
                </h3>
                <p className="text-[10px] text-slate-500">From finalized completed invoices</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-100 flex items-center justify-center">
                <DollarSign className="w-6 h-6" />
              </div>
            </div>

            {/* Metric 2: Open Pipeline Revenue */}
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between shadow-sm relative overflow-hidden group">
              <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-[0.03] text-slate-900 group-hover:scale-110 transition-transform duration-500">
                <TrendingUp className="w-32 h-32" />
              </div>
              <div className="text-left space-y-1.5 relative z-10">
                <span className="text-[10px] font-mono text-ultra-blue font-extrabold flex items-center gap-1">
                  <TrendingUp className="w-3.5 h-3.5" /> SALES PIPELINE VALUE
                </span>
                <h3 className="text-2xl font-display font-black text-slate-900">
                  ${totalPipelineRevenue.toLocaleString()}
                </h3>
                <p className="text-[10px] text-slate-500">Quotes pending on-site diagnosis</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-ultra-blue/10 text-ultra-blue border border-ultra-blue/20 flex items-center justify-center">
                <TrendingUp className="w-6 h-6" />
              </div>
            </div>

            {/* Metric 3: Signups / Leads */}
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between shadow-sm relative overflow-hidden group">
              <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-[0.03] text-slate-900 group-hover:scale-110 transition-transform duration-500">
                <Users className="w-32 h-32" />
              </div>
              <div className="text-left space-y-1.5 relative z-10">
                <span className="text-[10px] font-mono text-slate-600 font-extrabold flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" /> TOTAL SIGN-UPS
                </span>
                <h3 className="text-2xl font-display font-black text-slate-900">
                  {totalLeadsCount}
                </h3>
                <p className="text-[10px] text-slate-500">Directly captured sales profiles</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-slate-50 text-slate-700 border border-slate-200 flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
            </div>

            {/* Metric 4: Conversion Rate */}
            <div className="bg-white border border-slate-200 p-5 rounded-2xl flex items-center justify-between shadow-sm relative overflow-hidden group">
              <div className="absolute right-0 bottom-0 translate-x-3 translate-y-3 opacity-[0.03] text-slate-900 group-hover:scale-110 transition-transform duration-500">
                <Percent className="w-32 h-32" />
              </div>
              <div className="text-left space-y-1.5 relative z-10">
                <span className="text-[10px] font-mono text-purple-600 font-extrabold flex items-center gap-1">
                  <BadgePercent className="w-3.5 h-3.5" /> CONVERSION CONTEXT
                </span>
                <h3 className="text-2xl font-display font-black text-slate-900">
                  {conversionRate}%
                </h3>
                <p className="text-[10px] text-slate-500">{pageViews} Views / {completedQuote} Conversions</p>
              </div>
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 border border-purple-100 flex items-center justify-center">
                <Percent className="w-6 h-6" />
              </div>
            </div>

          </div>

          {/* Funnel Visualizer + Live Activity logs in 2 Columns */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Sales Conversion Funnel */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm lg:col-span-2 text-left">
              <h3 className="text-sm font-display font-bold text-slate-900 uppercase tracking-wider mb-5 flex items-center gap-2">
                <Layers className="w-4.5 h-4.5 text-slate-700" />
                Live Revenue Sales Funnel (Customer Conversion Pipeline)
              </h3>
              
              {/* Funnel visualization blocks */}
              <div className="space-y-4">
                
                {/* Step 1: Landed */}
                <div className="space-y-1">
                  <div className="flex justify-between items-end text-xs font-semibold">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-md bg-slate-100 text-[10px] font-black font-mono flex items-center justify-center text-slate-600">1</span>
                      Website Traffic (Page Views)
                    </span>
                    <span className="text-slate-800 font-bold">{pageViews} Unique Visitors <span className="text-[10px] text-slate-400 font-normal ml-1">100%</span></span>
                  </div>
                  <div className="h-6 w-full rounded-xl bg-slate-100 overflow-hidden relative">
                    <div className="absolute top-0 left-0 h-full bg-gradient-to-r from-slate-700 to-slate-900" style={{ width: "100%" }} />
                    <span className="absolute inset-y-0 left-3 flex items-center text-[10px] text-white font-bold tracking-wide">TOP OF FUNNEL (ORGANIC SEED INBOUND)</span>
                  </div>
                </div>

                {/* Step 2: Viewed Services */}
                <div className="space-y-1">
                  <div className="flex justify-between items-end text-xs font-semibold">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-md bg-ultra-blue/10 text-[10px] font-black font-mono flex items-center justify-center text-ultra-blue">2</span>
                      High-Intent Enquirers (Engaged Service Grid)
                    </span>
                    <span className="text-slate-800 font-bold">{viewedServices} Engagements <span className="text-[10px] text-slate-500 font-normal ml-1">{pageViews > 0 ? ((viewedServices / pageViews) * 100).toFixed(0) : 0}%</span></span>
                  </div>
                  <div className="h-6 w-full rounded-xl bg-slate-100 overflow-hidden relative">
                    <div 
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-ultra-blue to-ultra-cyan transition-all duration-700" 
                      style={{ width: `${pageViews > 0 ? (viewedServices / pageViews) * 100 : 0}%` }} 
                    />
                    <span className="absolute inset-y-0 left-3 flex items-center text-[10px] text-white font-bold tracking-wide">MIDDLE OF FUNNEL (INTERACTIVE EDUCATION VIEW)</span>
                  </div>
                </div>

                {/* Step 3: Opened Contact */}
                <div className="space-y-1">
                  <div className="flex justify-between items-end text-xs font-semibold">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-md bg-purple-50 text-[10px] font-black font-mono flex items-center justify-center text-purple-600">3</span>
                      Form Actions (Opened Quote/Chat Started)
                    </span>
                    <span className="text-slate-800 font-bold">{initiatedForm} Initiations <span className="text-[10px] text-slate-500 font-normal ml-1">{pageViews > 0 ? ((initiatedForm / pageViews) * 100).toFixed(0) : 0}%</span></span>
                  </div>
                  <div className="h-6 w-full rounded-xl bg-slate-100 overflow-hidden relative">
                    <div 
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-purple-600 to-indigo-600 transition-all duration-700" 
                      style={{ width: `${pageViews > 0 ? (initiatedForm / pageViews) * 100 : 0}%` }} 
                    />
                    <span className="absolute inset-y-0 left-3 flex items-center text-[10px] text-white font-bold tracking-wide font-sans">HIGH INTENT DESIRE</span>
                  </div>
                </div>

                {/* Step 4: Converted Lead */}
                <div className="space-y-1">
                  <div className="flex justify-between items-end text-xs font-semibold">
                    <span className="text-slate-500 flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-md bg-emerald-50 text-[10px] font-black font-mono flex items-center justify-center text-emerald-600">4</span>
                      Registered Invoices (Leads Signed Up)
                    </span>
                    <span className="text-slate-800 font-bold">{completedQuote} Conversions <span className="text-[10px] text-emerald-600 font-extrabold ml-1">{conversionRate}% Conversion Rate</span></span>
                  </div>
                  <div className="h-6 w-full rounded-xl bg-slate-100 overflow-hidden relative">
                    <div 
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-emerald-500 to-teal-500 transition-all duration-700" 
                      style={{ width: `${pageViews > 0 ? (completedQuote / pageViews) * 100 : 0}%` }} 
                    />
                    <span className="absolute inset-y-0 left-3 flex items-center text-[10px] text-white font-bold tracking-wide">LEAD RECOGNITION (REVENUE RECOGNIZED)</span>
                  </div>
                </div>

              </div>

              {/* Tips */}
              <div className="mt-5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-500 flex items-start gap-2">
                <AlertCircle className="w-4.5 h-4.5 text-ultra-blue flex-shrink-0 mt-0.5" />
                <p>
                  <strong>Revenue Optimization Blueprint:</strong> Increase your bottom-of-funnel conversion by keeping <strong>UltraBot</strong> chat floating active. Our AI agent actively harvests user phone numbers and suburbs, generating warm conversions from raw web traffic automatically.
                </p>
              </div>

            </div>

            {/* Live Traffic / Lead Activity logs */}
            <div className="bg-white border border-slate-200 p-6 rounded-2xl shadow-sm flex flex-col text-left">
              <h3 className="text-sm font-display font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Activity className="w-4.5 h-4.5 text-ultra-blue" />
                Real-Time Traffic Audit Audit logs
              </h3>
              
              <div className="flex-grow overflow-y-auto space-y-3 max-h-[195px] pr-1">
                {analytics?.activityLogs && analytics.activityLogs.length > 0 ? (
                  analytics.activityLogs.map((log) => {
                    const isConversion = log.type === "conversion";
                    const isIntent = log.type === "intent";
                    return (
                      <div key={log.id} className="text-left py-2 px-3 rounded-xl bg-slate-50 border border-slate-100 text-[11px] leading-relaxed relative flex flex-col gap-0.5">
                        <div className="flex items-center justify-between gap-1.5">
                          <span className={`font-semibold capitalize text-[9px] px-1.5 py-0.2 rounded ${
                            isConversion 
                              ? "bg-emerald-100 text-emerald-850" 
                              : isIntent 
                                ? "bg-purple-100 text-purple-850" 
                                : "bg-slate-200 text-slate-700"
                          }`}>
                            {log.type}
                          </span>
                          <span className="text-[9px] text-slate-400 font-mono flex items-center gap-1">
                            <Clock className="w-2.5 h-2.5" /> {log.timestamp}
                          </span>
                        </div>
                        <p className="text-slate-700 font-medium mt-1">{log.text}</p>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-xs text-slate-400 text-center py-8">Waiting for live visitors...</p>
                )}
              </div>

              <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-[10px] text-slate-400 font-mono">
                <span>System status: REST API online</span>
                <span className="flex items-center gap-1"><span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> 0ms latency</span>
              </div>
            </div>

          </div>

          {/* Leads Board CRM Table Section */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm text-left">
            <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-2">
                <FileSpreadsheet className="w-5 h-5 text-slate-700" />
                <h3 className="font-display font-black text-slate-900 text-lg">
                  Registered CRM Signups ({filteredLeads.length})
                </h3>
              </div>

              {/* Filtering / Search */}
              <div className="flex flex-wrap items-center gap-2.5">
                {/* Search Bar */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:border-ultra-blue outline-none w-44 focus:w-60 transition-all"
                    placeholder="Search name, phone, suburb..."
                  />
                </div>
                
                {/* Status Filter */}
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 outline-none cursor-pointer"
                >
                  <option value="All">All Statuses</option>
                  <option value="New">New</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Inspection Booked">Inspection Booked</option>
                  <option value="Completed">Completed</option>
                  <option value="Archived">Archived</option>
                </select>
              </div>
            </div>

            {/* CRM Lead Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-slate-700">
                <thead className="bg-slate-50 text-[10px] font-mono tracking-wider text-slate-500 uppercase border-b border-slate-100 text-left">
                  <tr>
                    <th className="px-5 py-3">Client Details</th>
                    <th className="px-5 py-3">Service & Postcode</th>
                    <th className="px-5 py-3">User Description / Logs</th>
                    <th className="px-5 py-3">Pipeline Value ($)</th>
                    <th className="px-5 py-3">Urgency</th>
                    <th className="px-5 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-150">
                  {filteredLeads.length > 0 ? (
                    filteredLeads.map((lead) => {
                      const isEmergency = lead.urgency === "Emergency";
                      const isHigh = lead.urgency === "High";
                      
                      return (
                        <tr 
                          key={lead.id} 
                          className={`hover:bg-slate-50/70 transition-colors ${
                            isEmergency ? "bg-red-50/15" : ""
                          }`}
                        >
                          {/* Client Details */}
                          <td className="px-5 py-4">
                            <div className="font-semibold text-slate-950 flex items-center gap-1.5">
                              {lead.name}
                              {isEmergency && (
                                <span className="bg-red-500 text-white font-mono text-[8px] font-extrabold px-1.5 py-0.2 rounded animate-pulse">
                                  CRITICAL
                                </span>
                              )}
                            </div>
                            <div className="text-slate-500 font-light text-[11px] space-y-0.5 mt-1">
                              <p className="flex items-center gap-1"><Phone className="w-3 h-3 text-slate-400" /> {lead.phone}</p>
                              {lead.email && <p className="flex items-center gap-1"><Mail className="w-3 h-3 text-slate-400" /> {lead.email}</p>}
                            </div>
                          </td>

                          {/* Service Type */}
                          <td className="px-5 py-4">
                            <span className="font-semibold text-slate-900 block">{lead.service}</span>
                            <span className="text-[11px] text-slate-500 font-light flex items-center gap-1 mt-1">
                              <MapPin className="w-3 h-3 text-slate-400" /> {lead.address}
                            </span>
                          </td>

                          {/* Message/Notes */}
                          <td className="px-5 py-4 max-w-sm">
                            <p className="text-slate-650 font-light leading-relaxed line-clamp-2" title={lead.message}>
                              {lead.message}
                            </p>
                            <span className="text-[9px] text-slate-400 font-mono block mt-1.5">
                              Registered: {new Date(lead.timestamp).toLocaleDateString()} at {new Date(lead.timestamp).toLocaleTimeString()}
                            </span>
                          </td>

                          {/* Estimated Value */}
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono">$</span>
                              <input
                                type="number"
                                value={lead.value || 0}
                                onChange={(e) => handleUpdateStatus(lead.id, lead.status, Number(e.target.value))}
                                className="w-20 px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 focus:bg-white border border-transparent focus:border-ultra-blue text-left outline-none font-bold font-mono text-slate-800"
                                title="Click to custom price this lead"
                              />
                            </div>
                          </td>

                          {/* Urgency */}
                          <td className="px-5 py-4">
                            <span className={`px-2 py-1 rounded-full font-bold text-[10px] flex items-center gap-1 w-max ${
                              isEmergency 
                                ? "bg-red-50 border border-red-200 text-red-700 font-extrabold animate-pulse" 
                                : isHigh 
                                  ? "bg-amber-50 border border-amber-200 text-amber-700" 
                                  : "bg-slate-100 border border-slate-200 text-slate-600"
                            }`}>
                              {isEmergency && <ShieldAlert className="w-3 h-3 text-red-500 animate-bounce" />}
                              {lead.urgency}
                            </span>
                          </td>

                          {/* Interactive Status Selector */}
                          <td className="px-5 py-4">
                            <select
                              value={lead.status}
                              disabled={isUpdatingId === lead.id}
                              onChange={(e) => handleUpdateStatus(lead.id, e.target.value as any)}
                              className={`px-3 py-1.5 rounded-xl border font-bold text-[11px] outline-none cursor-pointer ${
                                lead.status === "New" 
                                  ? "bg-amber-50 border-amber-200 text-amber-800"
                                  : lead.status === "Contacted"
                                    ? "bg-blue-50 border-blue-200 text-blue-800"
                                    : lead.status === "Inspection Booked"
                                      ? "bg-purple-50 border-purple-200 text-purple-850"
                                      : lead.status === "Completed"
                                        ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                                        : "bg-slate-100 border-slate-200 text-slate-600"
                              }`}
                            >
                              <option value="New">🟡 New Lead</option>
                              <option value="Contacted">🔵 Contacted</option>
                              <option value="Inspection Booked">🟣 Insp. Booked</option>
                              <option value="Completed">🟢 Completed</option>
                              <option value="Archived">⚪ Archived</option>
                            </select>
                          </td>
                        </tr>
                      );
                    })
                  ) : (
                    <tr>
                      <td colSpan={6} className="text-center py-12 text-slate-400 font-light">
                        No lead sign-ups found matching your current filter filters.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination / Total count stats */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500 font-mono">
              <p>Active CRM session tracking is stored in Express memory context</p>
              <p>Filtered Records: {filteredLeads.length} of {leads.length}</p>
            </div>

          </div>

        </div>

      </motion.div>
    </div>
  );
}
