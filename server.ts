import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client if API key is provided
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey && apiKey !== "MY_GEMINI_API_KEY") {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {}
    });
    console.log("Gemini AI client successfully initialized server-side.");
  } catch (error) {
    console.error("Error initializing Gemini AI client:", error);
  }
} else {
  console.warn("GEMINI_API_KEY not found or using placeholder. AI Chat Assistant will run in professional fallback mode.");
}

// Service valuation mapping for CRM analytics
function getServiceValue(service: string): number {
  switch (service) {
    case "Emergency Plumbing": return 380;
    case "Precision Roof Repairs": return 1200;
    case "Colorbond Roof Restoration": return 8500;
    case "Seamless Gutter Systems": return 1800;
    case "Eco Heat Pump Hot Water": return 4500;
    default: return 500;
  }
}

// Initial pre-populated leads to simulate an active, high-revenue pipeline
const leads: Array<any> = [
  {
    id: "lead_seeded_1",
    name: "Thomas Sterling",
    email: "t.sterling@sterlingholdings.com.au",
    phone: "0411 987 654",
    service: "Colorbond Roof Restoration",
    address: "Camberwell, VIC 3124",
    message: "Seeded complete roof restoration, requested slate gray Colorbond, pressure clean, two coats of AcraTex membrane.",
    urgency: "Standard",
    status: "Completed",
    value: 8500,
    timestamp: new Date(Date.now() - 4 * 24 * 3600 * 1000).toISOString() // 4 days ago
  },
  {
    id: "lead_seeded_2",
    name: "Marcus Brodie",
    email: "marcus@brighton.com.au",
    phone: "0412 345 678",
    service: "Eco Heat Pump Hot Water",
    address: "Brighton, VIC 3186",
    message: "Interested in Victorian energy rebate hot water upgrade. Wants dual-compressor Sanden hot water model.",
    urgency: "Standard",
    status: "Contacted",
    value: 4500,
    timestamp: new Date(Date.now() - 2 * 24 * 3600 * 1000).toISOString() // 2 days ago
  },
  {
    id: "lead_seeded_3",
    name: "Eleanor Rigby",
    email: "erigby@northsydney.net",
    phone: "0422 112 334",
    service: "Precision Roof Repairs",
    address: "North Sydney, NSW 2060",
    message: "Severe tile leak during storm. Needs professional re-bedding, pointing, and flashing inspection.",
    urgency: "High",
    status: "Inspection Booked",
    value: 1800,
    timestamp: new Date(Date.now() - 1 * 24 * 3600 * 1000).toISOString() // 1 day ago
  },
  {
    id: "lead_seeded_4",
    name: "Harrison Vance",
    email: "harrison@vance.com.au",
    phone: "0491 570 156",
    service: "Emergency Plumbing",
    address: "Brighton, VIC 3186",
    message: "Sub-floor copper water line has ruptured. Major water pooling, pressure dropped to zero. Needs emergency plumber.",
    urgency: "Emergency",
    status: "New",
    value: 450,
    timestamp: new Date(Date.now() - 2 * 3600 * 1000).toISOString() // 2 hours ago
  }
];

// Interactive server-side Analytics engine
const analytics = {
  pageViews: 142,
  viewedServices: 97,
  initiatedForm: 48,
  completedQuote: 4,
  activityLogs: [
    { id: "log_1", text: "Organic search visitor landed from Brighton, VIC", type: "traffic", timestamp: new Date(Date.now() - 4 * 3600 * 1000).toLocaleTimeString() },
    { id: "log_2", text: "Visitor checked Colorbond Roof Restoration options", type: "intent", timestamp: new Date(Date.now() - 3.5 * 3600 * 1000).toLocaleTimeString() },
    { id: "log_3", text: "Emergency Quote Form initiated for sub-floor rupture", type: "intent", timestamp: new Date(Date.now() - 2.1 * 3600 * 1000).toLocaleTimeString() },
    { id: "log_4", text: "🚨 EMERGENCY LEAD RECEIVED: Harrison Vance ($450)", type: "conversion", timestamp: new Date(Date.now() - 2 * 3600 * 1000).toLocaleTimeString() },
    { id: "log_5", text: "AI Bot chat consultation started for premium metal roofing", type: "traffic", timestamp: new Date(Date.now() - 30 * 60 * 1000).toLocaleTimeString() }
  ]
};

// API: Submit a standard contact/quote request
app.post("/api/quote-request", (req, res) => {
  const { name, email, phone, service, address, message, urgency } = req.body;
  if (!name || !phone || !service) {
    return res.status(400).json({ success: false, error: "Name, phone, and service are required." });
  }
  
  const val = getServiceValue(service);
  const newLead = {
    id: `lead_${Date.now()}`,
    name,
    email,
    phone,
    service,
    address: address || "Not specified",
    message: message || "Requested via quote form",
    urgency: urgency || "Standard",
    status: "New",
    value: val,
    timestamp: new Date().toISOString()
  };
  
  leads.push(newLead);
  analytics.completedQuote += 1;
  
  // Add activity log
  const logMsg = `${urgency === 'Emergency' ? '🚨 EMERGENCY ' : ''}Lead received: ${name} (${service} - $${val})`;
  analytics.activityLogs.unshift({
    id: `log_${Date.now()}`,
    text: logMsg,
    type: "conversion",
    timestamp: new Date().toLocaleTimeString()
  });
  
  console.log("New quote request received:", newLead);
  
  return res.json({ 
    success: true, 
    message: "Your request has been received. Our professional team will contact you shortly.",
    leadId: newLead.id
  });
});

// API: Track page views and custom conversion events
app.post("/api/analytics/track", (req, res) => {
  const { event } = req.body;
  if (!event) return res.status(400).json({ success: false, error: "Event type is required." });
  
  let actionText = "";
  let logType = "traffic";
  
  if (event === "landed") {
    analytics.pageViews += 1;
    actionText = "New visitor landed on homepage";
  } else if (event === "viewed_services") {
    analytics.viewedServices += 1;
    actionText = "Visitor engaged with Services section";
    logType = "intent";
  } else if (event === "initiated_form") {
    analytics.initiatedForm += 1;
    actionText = "Visitor opened Quote form / initiated Chat";
    logType = "intent";
  } else if (event === "completed_quote") {
    actionText = "Visitor successfully submitted lead details";
    logType = "conversion";
  }
  
  if (actionText) {
    analytics.activityLogs.unshift({
      id: `log_${Date.now()}`,
      text: actionText,
      type: logType,
      timestamp: new Date().toLocaleTimeString()
    });
    // Cap log list to 50 items
    if (analytics.activityLogs.length > 50) {
      analytics.activityLogs.pop();
    }
  }
  
  res.json({ success: true, analytics });
});

// API: Get complete analytics and CRM stats
app.get("/api/analytics/stats", (req, res) => {
  res.json({ success: true, analytics, leads });
});

// API: Update Lead status
app.post("/api/leads/update-status", (req, res) => {
  const { leadId, status, value } = req.body;
  if (!leadId || !status) {
    return res.status(400).json({ success: false, error: "leadId and status are required." });
  }
  
  const leadIndex = leads.findIndex(l => l.id === leadId);
  if (leadIndex === -1) {
    return res.status(404).json({ success: false, error: "Lead not found." });
  }
  
  const oldStatus = leads[leadIndex].status;
  leads[leadIndex].status = status;
  if (value !== undefined) {
    leads[leadIndex].value = Number(value);
  }
  
  analytics.activityLogs.unshift({
    id: `log_${Date.now()}`,
    text: `Lead "${leads[leadIndex].name}" status updated: ${oldStatus} ➔ ${status}`,
    type: "intent",
    timestamp: new Date().toLocaleTimeString()
  });
  
  res.json({ success: true, lead: leads[leadIndex], leads });
});

// API: Simulate a high-converting sign up lead in real-time
app.post("/api/leads/simulate", (req, res) => {
  const names = ["Oliver Henderson", "Charlotte Vance", "Liam Fletcher", "Amelia Thorne", "Jack Kensington", "Grace Montgomery"];
  const suburbs = ["Brighton, VIC 3186", "Chatswood, NSW 2067", "Toorak, VIC 3142", "Mosman, NSW 2088", "Camberwell, VIC 3124", "St Kilda, VIC 3182"];
  const services = ["Emergency Plumbing", "Precision Roof Repairs", "Colorbond Roof Restoration", "Seamless Gutter Systems", "Eco Heat Pump Hot Water"];
  const concerns = [
    "Hot water system leaking heavily from pressure valve.",
    "Storm gutters overflowing back into the eaves.",
    "Interested in slate grey metal roofing quotation.",
    "Blockage in main sewer lines causing sink backup.",
    "Water stain appeared in lounge room ceiling after rain."
  ];
  
  const randomName = names[Math.floor(Math.random() * names.length)];
  const randomSuburb = suburbs[Math.floor(Math.random() * suburbs.length)];
  const randomService = services[Math.floor(Math.random() * services.length)];
  const randomConcern = concerns[Math.floor(Math.random() * concerns.length)];
  const randomUrgency = Math.random() > 0.6 ? (Math.random() > 0.5 ? "Emergency" : "High") : "Standard";
  
  const value = getServiceValue(randomService);
  const simLead = {
    id: `lead_sim_${Date.now()}`,
    name: randomName,
    email: `${randomName.toLowerCase().replace(" ", ".")}@example.com.au`,
    phone: `04${Math.floor(10000000 + Math.random() * 90000000)}`,
    service: randomService,
    address: randomSuburb,
    message: randomConcern,
    urgency: randomUrgency,
    status: "New",
    value: value,
    timestamp: new Date().toISOString()
  };
  
  leads.push(simLead);
  analytics.completedQuote += 1;
  
  analytics.activityLogs.unshift({
    id: `log_${Date.now()}`,
    text: `🔥 Dynamic Simulated Signup: ${randomName} (${randomService} - $${value})`,
    type: "conversion",
    timestamp: new Date().toLocaleTimeString()
  });
  
  res.json({ success: true, lead: simLead, leads });
});

// API: Reset analytics state
app.post("/api/analytics/reset", (req, res) => {
  leads.length = 0; // Clear leads
  // Re-seed a baseline
  leads.push({
    id: "lead_seeded_baseline",
    name: "Thomas Sterling",
    email: "t.sterling@sterlingholdings.com.au",
    phone: "0411 987 654",
    service: "Colorbond Roof Restoration",
    address: "Camberwell, VIC 3124",
    message: "Complete roof restoration with AcraTex.",
    urgency: "Standard",
    status: "Completed",
    value: 8500,
    timestamp: new Date().toISOString()
  });
  
  analytics.pageViews = 50;
  analytics.viewedServices = 35;
  analytics.initiatedForm = 12;
  analytics.completedQuote = 1;
  analytics.activityLogs = [
    { id: `log_${Date.now()}`, text: "CRM Analytics session reset & re-seeded.", type: "traffic", timestamp: new Date().toLocaleTimeString() }
  ];
  
  res.json({ success: true, analytics, leads });
});

// API: Get recent leads (for showcase or interactive simulation in the app)
app.get("/api/leads", (req, res) => {
  res.json({ success: true, leads });
});

// API: AI Chat Assistant with lead extraction and plumbing expertise
app.post("/api/chat", async (req, res) => {
  const { messages, userProfile } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ success: false, error: "Invalid messages payload." });
  }

  // Format the conversation for Gemini
  const userMessage = messages[messages.length - 1]?.content || "";
  
  const systemInstruction = `
    You are "UltraBot", the premium AI trade expert for Ultra Plumbing & Roofing, a high-end Australian trade-service business.
    
    ABOUT ULTRA PLUMBING & ROOFING:
    - We offer premium-grade plumbing, metal roofing, guttering, and leak detection.
    - High-end workmanship guarantee, fully licensed and insured across Australia.
    - Premium materials (Colorbond steel, top-grade brass fittings, premium copper piping).
    - Emergency Hotline: 1300 858 720 (1300 ULTRA-FLOW) for immediate 24/7 service.
    
    YOUR OBJECTIVES:
    1. Provide premium, accurate, and extremely helpful answers to plumbing, roofing, drainage, or guttering questions. Mention Australian contexts (e.g. Colorbond steel, rainwater tank compliance, Sydney/Melbourne rain patterns, solar hot water, storm damage repairs) when natural.
    2. Gracefully collect client details so we can book an expert onsite inspection. The details we need:
       - Customer Name
       - Phone Number
       - Best Email
       - Suburb/Postcode
       - Brief description of the issue
    3. Detect if their situation is an URGENT emergency (e.g., active roof flooding, burst pipe pouring water, major sewer backup). If urgent, immediately output a high-visibility warning in your response: "🚨 EMERGENCY ALERT: Please call 1300 858 720 immediately for 24/7 priority response!" and prioritize gathering their phone number so we can have our dispatch team call them right back.
    4. Keep your tone sophisticated, expert, clean, reassuring, and premium. Avoid sounding casual or unprofessional.
    
    STRUCTURE OF BOOKING:
    - Be proactive. Offer to book a free expert quote/inspection.
    - If the user provides details, confirm them and let them know the system has logged their interest.
  `;

  // Check if we should use actual Gemini AI or fallback
  if (ai) {
    try {
      // We will map messages array to the format expected by generateContent or use simpler prompt
      // Let's create a combined history prompt to make it super simple and reliable for chat
      const historyContext = messages.map(m => `${m.role === 'user' ? 'Client' : 'UltraBot'}: ${m.content}`).join("\n");
      const finalPrompt = `${historyContext}\n\nClient: ${userMessage}\nUltraBot:`;
      
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: finalPrompt,
        config: {
          systemInstruction,
          temperature: 0.7,
        }
      });
      
      const botText = response.text || "I apologize, I am experiencing a brief communication hiccup. Please reach our emergency line at 1300 858 720.";
      
      // Basic heuristic to extract lead information in the background
      let extractedLead = null;
      if (userMessage.length > 5) {
        // Simple regex/heuristics to see if user has provided info
        const phoneMatch = userMessage.match(/(\+?61|0)[2-478]\d{8}|04\d{8}/) || userMessage.match(/\b\d{4}\s?\d{3}\s?\d{3}\b/);
        const emailMatch = userMessage.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
        
        if (phoneMatch || emailMatch) {
          extractedLead = {
            id: `ai_${Date.now()}`,
            name: "AI Extracted Client",
            phone: phoneMatch ? phoneMatch[0] : "Provided in chat",
            email: emailMatch ? emailMatch[0] : "Provided in chat",
            service: "AI Chat Consultation",
            message: `Chat Transcript: ${userMessage}`,
            urgency: userMessage.toLowerCase().includes("urgent") || userMessage.toLowerCase().includes("burst") || userMessage.toLowerCase().includes("leak") ? "High" : "Standard",
            status: "New",
            value: 380,
            timestamp: new Date().toISOString()
          };
          leads.push(extractedLead);
          analytics.completedQuote += 1;
          analytics.activityLogs.unshift({
            id: `log_${Date.now()}`,
            text: `🤖 AI Lead Captured: ${phoneMatch ? phoneMatch[0] : 'Consultation'} ($380)`,
            type: "conversion",
            timestamp: new Date().toLocaleTimeString()
          });
          console.log("Logged lead from AI Chat extract:", extractedLead);
        }
      }

      return res.json({ 
        success: true, 
        message: botText,
        extractedLead
      });
    } catch (error) {
      console.error("Gemini API error, falling back:", error);
      // Fallback inside error block
    }
  }

  // Fallback Mode (Professional Trade Simulator Rules if API key is not yet set)
  let fallbackMessage = "Thank you for reaching out to Ultra Plumbing & Roofing. I am our dedicated assistant.";
  const msgLower = userMessage.toLowerCase();
  
  if (msgLower.includes("burst") || msgLower.includes("leak") || msgLower.includes("emergency") || msgLower.includes("flood")) {
    fallbackMessage = `🚨 **EMERGENCY ALERT:** A leak or burst pipe requires immediate attention to prevent structural damage to your Australian home! \n\n**Please call our 24/7 urgent hotline at 1300 858 720 immediately.** \n\nAlternatively, please provide your **Name** and **Phone Number** right here, and I will instantly escalate this to our closest on-call Sydney/Melbourne technician!`;
  } else if (msgLower.includes("price") || msgLower.includes("cost") || msgLower.includes("quote") || msgLower.includes("free")) {
    fallbackMessage = `We would be delighted to provide you with a **100% Free, Fully Itemized Digital Quote** with zero obligations. Our premium services come with a Lifetime Workmanship Guarantee. \n\nTo arrange a convenient time for an expert inspection, could you please share: \n1. Your **Name** \n2. Your **Phone Number** \n3. Your **Suburb/Postcode** \n\nWhat plumbing or roofing issue can we help you solve?`;
  } else if (msgLower.includes("roof") || msgLower.includes("gutter") || msgLower.includes("leak")) {
    fallbackMessage = `Our roofing team specializes in professional **leak detection, roof restoration, tile-to-Colorbond conversions, and gutter guard installations** tailored to harsh Australian storm conditions. \n\nTo get a technician to inspect your roof, could you please provide your **Name**, **Phone Number**, and **Suburb**? I will arrange a quick priority call.`;
  } else if (msgLower.match(/(\+?61|0)[2-478]\d{8}|04\d{8}/) || msgLower.match(/\b\d{4}\s?\d{3}\s?\d{3}\b/) || msgLower.includes("@")) {
    fallbackMessage = `Excellent, thank you! I have securely recorded your contact details. Our senior booking manager will contact you within the next 15 minutes to confirm your priority consultation. \n\nIs there anything else our Master Plumbers and Roofing experts should prepare before heading out?`;
    
    // Log the simulated lead
    const phoneMatch = userMessage.match(/(\+?61|0)[2-478]\d{8}|04\d{8}/) || userMessage.match(/\b\d{4}\s?\d{3}\s?\d{3}\b/);
    const emailMatch = userMessage.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    
    const simLead = {
      id: `ai_sim_${Date.now()}`,
      name: "AI Assistant Chat Lead",
      phone: phoneMatch ? phoneMatch[0] : "Captured in text",
      email: emailMatch ? emailMatch[0] : "Captured in text",
      service: "AI Assistant Booking",
      message: `User Chat message: "${userMessage}"`,
      urgency: msgLower.includes("urgent") ? "High" : "Standard",
      status: "New",
      value: 380,
      timestamp: new Date().toISOString()
    };
    leads.push(simLead);
    analytics.completedQuote += 1;
    analytics.activityLogs.unshift({
      id: `log_${Date.now()}`,
      text: `🤖 AI Lead Captured in Chat: ${phoneMatch ? phoneMatch[0] : 'Consultation'} ($380)`,
      type: "conversion",
      timestamp: new Date().toLocaleTimeString()
    });
  } else {
    fallbackMessage = `Welcome to **Ultra Plumbing & Roofing**! I can help answer questions about our premium services (roof restoration, leak detection, copper pipe installations, hot water upgrades) or book a **Free Inspection**.\n\nCould you please describe what you need assistance with, and tell me your **Name** and **Phone Number** to see if we have technicians available in your suburb today?`;
  }

  return res.json({ 
    success: true, 
    message: fallbackMessage 
  });
});

// Serve frontend with Vite integration
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    // Development mode
    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR !== "true",
        watch: process.env.DISABLE_HMR === "true" ? null : {}
      },
      appType: "spa",
    });
    
    app.use(vite.middlewares);
    console.log("Vite development server middleware loaded.");
  } else {
    // Production mode
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
    console.log("Production static files server configured.");
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running at http://localhost:${PORT}`);
  });
}

startServer();
