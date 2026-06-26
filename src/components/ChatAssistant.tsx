import React, { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Phone, Flame, Bot, CheckCircle, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ChatMessage } from "../types";

interface ChatAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  onOpen: () => void;
}

export default function ChatAssistant({ isOpen, onClose, onOpen }: ChatAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [lastExtractedLead, setLastExtractedLead] = useState<any | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with a welcome message
  useEffect(() => {
    setMessages([
      {
        id: "m0",
        role: "assistant",
        content: "G'day! I'm **UltraBot**, your expert trade assistant at **Ultra Plumbing & Roofing**.\n\nI can answer questions, estimate costs, check if a plumber is near your suburb, or log details for a **Free Onsite Inspection**.\n\nWhat can we help you solve today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
  }, []);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  // Handle Send Message
  const handleSend = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: `msg_${Date.now()}`,
      role: "user",
      content: inputText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    try {
      // Send message history to Express /api/chat
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg].map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await response.json();

      setIsTyping(false);
      
      if (data.success) {
        const botMsg: ChatMessage = {
          id: `msg_bot_${Date.now()}`,
          role: "assistant",
          content: data.message,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isUrgent: data.message.includes("🚨") || data.message.includes("EMERGENCY")
        };
        setMessages(prev => [...prev, botMsg]);

        if (data.extractedLead) {
          setLastExtractedLead(data.extractedLead);
          // Auto clear lead banner after 6 seconds
          setTimeout(() => setLastExtractedLead(null), 7000);
        }
      } else {
        throw new Error(data.error);
      }
    } catch (err) {
      console.error("AI Chat Error:", err);
      setIsTyping(false);
      setMessages(prev => [...prev, {
        id: `msg_err_${Date.now()}`,
        role: "assistant",
        content: "I'm having a small connection hiccup. Don't worry, our trade crew is fully active. Please call us directly on **1300 858 720** for immediate booking!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    }
  };

  // Pre-configured quick prompt questions
  const quickPrompts = [
    "I have a burst water pipe!",
    "Roof restoration price?",
    "Do you service Brighton VIC?"
  ];

  const handleQuickPromptClick = (prompt: string) => {
    setInputText(prompt);
    // Submit immediately on next cycle
    setTimeout(() => {
      setInputText(prompt);
    }, 50);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end" id="floating-ai-chatbot">
      {/* Floating Action Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => {
            onOpen();
            setUnreadCount(0);
          }}
          className="relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-ultra-blue to-ultra-cyan text-white shadow-2xl shadow-ultra-blue/30 hover:shadow-ultra-blue/50 border border-white/10 hover:scale-105 transition-all duration-300 group cursor-pointer"
          aria-label="Launch AI Trades Assistant"
          id="chat-toggle-btn"
        >
          {/* Active Ping Glow */}
          <span className="absolute inset-0 rounded-full bg-ultra-cyan/20 animate-ping group-hover:scale-110 pointer-events-none" />
          
          <MessageSquare className="w-7 h-7 group-hover:rotate-12 transition-transform duration-300" />
          
          {/* Unread Message Notification count */}
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-[10px] font-bold text-white rounded-full flex items-center justify-center animate-bounce border border-white">
              {unreadCount}
            </span>
          )}
        </button>
      )}

      {/* Main Glassmorphism Chat Widget */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="w-[92vw] sm:w-[420px] h-[550px] rounded-3xl glass-panel shadow-2xl border-slate-200 overflow-hidden flex flex-col justify-between glow-blue bg-white/95 backdrop-blur-xl"
            id="chat-panel-container"
          >
            {/* Header */}
            <div className="p-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-xl bg-ultra-blue/15 text-ultra-blue border border-ultra-blue/20 flex items-center justify-center">
                  <Bot className="w-6 h-6 animate-pulse" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border border-white" />
                </div>
                <div className="text-left">
                  <h4 className="font-display font-bold text-slate-900 text-sm">UltraBot</h4>
                  <p className="text-[10px] text-slate-500 font-mono tracking-wide leading-none mt-0.5">ELITE AI TRADE ASSISTANT</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a 
                  href="tel:1300858720"
                  className="p-2 rounded-xl bg-red-50 border border-red-200 text-red-650 hover:bg-red-100"
                  title="Call Emergency 1300 ULTRA-FLOW"
                >
                  <Phone className="w-4 h-4" />
                </a>
                <button
                  onClick={onClose}
                  className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-500 hover:text-slate-850 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Chat Body (Scrollable Messages) */}
            <div className="flex-grow overflow-y-auto p-4 space-y-4 scroll-smooth bg-slate-50/50">
              {messages.map((msg) => {
                const isAssistant = msg.role === "assistant";
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isAssistant ? "justify-start" : "justify-end"} text-left`}
                  >
                    <div
                      className={`max-w-[85%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed relative ${
                        isAssistant
                          ? msg.isUrgent
                            ? "bg-red-50 border border-red-200 text-red-800"
                            : "bg-white border border-slate-200/60 text-slate-800 shadow-sm"
                          : "bg-gradient-to-tr from-ultra-blue to-ultra-cyan text-white font-medium"
                      }`}
                    >
                      {/* Message Content rendered cleanly */}
                      <div className="whitespace-pre-line">
                        {msg.content.split("**").map((chunk, idx) => {
                          if (idx % 2 === 1) {
                            return <strong key={idx} className="font-bold">{chunk}</strong>;
                          }
                          return chunk;
                        })}
                      </div>
                      <span className="block text-[9px] text-slate-500 font-mono text-right mt-2">{msg.timestamp}</span>
                    </div>
                  </div>
                );
              })}

              {/* Typing state loading animation */}
              {isTyping && (
                <div className="flex justify-start text-left">
                  <div className="p-4 rounded-2xl bg-white border border-slate-200/60 text-slate-400">
                    <div className="flex items-center gap-1">
                      <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-2 h-2 rounded-full bg-slate-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                  </div>
                </div>
              )}

              {/* Anchor to scroll */}
              <div ref={messagesEndRef} />
            </div>

            {/* Bottom floating helper action: Lead Captured confirmation banner inside Chat */}
            <AnimatePresence>
              {lastExtractedLead && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="mx-4 mb-2 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 text-left"
                >
                  <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                  <div>
                    <span className="font-semibold block">Booking Request Logged ✓</span>
                    <span className="text-[10px] text-slate-500">Senior manager dispatch alerted for rapid call back.</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Quick Prompt suggestions for high conversion */}
            {messages.length < 3 && !isTyping && (
              <div className="px-4 pb-2 pt-1 flex flex-wrap gap-1.5 justify-start bg-slate-50/50">
                {quickPrompts.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickPromptClick(p)}
                    className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 border border-slate-200 text-[10px] sm:text-xs text-slate-650 shadow-sm transition-colors cursor-pointer"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* Chat Input form */}
            <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-200 flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Ask technical plumbing/roofing question..."
                className="flex-grow px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:border-ultra-blue text-slate-800 text-xs sm:text-sm outline-none transition-colors"
                id="chat-input-field"
              />
              <button
                type="submit"
                className="p-3 rounded-xl bg-ultra-blue hover:bg-ultra-cyan text-white shadow-md shadow-ultra-blue/20 transition-all cursor-pointer"
                aria-label="Send Chat message"
                id="chat-send-btn"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>

          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
