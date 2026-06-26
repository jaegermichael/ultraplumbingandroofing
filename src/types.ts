export interface ServiceCardData {
  id: string;
  title: string;
  category: "plumbing" | "roofing" | "both";
  shortDesc: string;
  fullDesc: string;
  features: string[];
  iconName: string; // Used to select Lucide icons dynamically
  emergency: boolean;
  priceEstimate?: string;
}

export interface TestimonialData {
  id: string;
  name: string;
  suburb: string;
  rating: number;
  text: string;
  service: string;
  date: string;
  verified: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: "general" | "plumbing" | "roofing" | "pricing";
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  isUrgent?: boolean;
}

export interface LeadSubmission {
  name: string;
  email: string;
  phone: string;
  service: string;
  address?: string;
  message?: string;
  urgency: "Standard" | "High" | "Emergency";
}
