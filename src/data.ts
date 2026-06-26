import { ServiceCardData, TestimonialData, FAQItem } from "./types";

export const SERVICES_DATA: ServiceCardData[] = [
  {
    id: "emergency-plumbing",
    title: "24/7 Emergency Plumbing",
    category: "plumbing",
    shortDesc: "Rapid response for burst pipes, severe blockages, flooding, and gas leaks.",
    fullDesc: "When a plumbing disaster strikes your home or business, every minute counts. Our 24/7 rapid response team is equipped with advanced leak detection, high-powered jetters, and premium replacement components to halt damage instantly and restore safety.",
    features: [
      "Guaranteed 30-minute onsite arrival",
      "Sewer & storm drain clearing",
      "Burst pipe repairs & gas leak detection",
      "No extra after-hours surcharge for priority members"
    ],
    iconName: "Flame", // will map to Lucide Flame/AlertTriangle
    emergency: true,
    priceEstimate: "From $149 (Includes dispatch & first 30 mins)"
  },
  {
    id: "roof-repairs",
    title: "Precision Roof Repairs",
    category: "roofing",
    shortDesc: "Comprehensive leak tracing, tile replacements, and structural waterproofing.",
    fullDesc: "Tracing a roof leak requires deep expertise. We perform microscopic leak detection on tile, slate, and Colorbond roofs. From re-bedding ridge caps to replacing damaged flashing, we seal your home against the toughest Australian weather.",
    features: [
      "Microscopic leak detection testing",
      "Ridge cap re-bedding & pointing",
      "Sarking and flashing restoration",
      "10-Year Waterproofing Warranty"
    ],
    iconName: "Wrench",
    emergency: false,
    priceEstimate: "Free onsite assessment & custom repair quote"
  },
  {
    id: "roof-restoration",
    title: "Premium Roof Restoration",
    category: "roofing",
    shortDesc: "Full high-pressure wash, structural repairs, dual-coat membrane protection.",
    fullDesc: "Increase property value and secure your home with our luxury multi-stage roof restoration. We clean, repair, prime, and coat your tiled or metal roof with premium heat-reflective membranes designed for the harsh Australian sun.",
    features: [
      "Ultra high-pressure clean (4000 PSI)",
      "Anti-fungal & moss-retardant base coat",
      "Dulux AcraTex heat-reflective coating",
      "Extends roof lifespan by up to 15+ years"
    ],
    iconName: "Sparkles",
    emergency: false,
    priceEstimate: "Full restoration packages from $2,950"
  },
  {
    id: "leak-detection",
    title: "Smarter Leak Detection",
    category: "plumbing",
    shortDesc: "Thermal imaging, acoustic profiling, and tracer gas leak location.",
    fullDesc: "Don't tear down walls searching for mystery leaks. We use state-of-the-art non-invasive technology, including thermal imaging cameras and acoustic pipe sensors, to pinpoint underground or in-wall leaks down to the millimeter.",
    features: [
      "Acoustic listening frequency locator",
      "High-definition thermal imaging scans",
      "Tracer gas diagnostics",
      "Saves thousands in unnecessary excavation"
    ],
    iconName: "Search",
    emergency: false,
    priceEstimate: "Acoustic diagnostic check from $195"
  },
  {
    id: "gutter-services",
    title: "Guttering & Leaf Protection",
    category: "roofing",
    shortDesc: "Seamless gutter installations, downpipe replacements, and guard systems.",
    fullDesc: "Keep rainwater flowing safely away from your foundation. We supply and install bespoke seamless gutters in Colorbond color matching, paired with premium medical-grade leaf guard mesh that completely eliminates leaf build-up.",
    features: [
      "Bespoke seamless Colorbond gutter styling",
      "High-capacity downpipe integrations",
      "Premium ember-guard mesh system",
      "Reduces fire risk and water damage"
    ],
    iconName: "ArrowDownToLine",
    emergency: false,
    priceEstimate: "Installations starting from $45/meter"
  },
  {
    id: "commercial-plumbing",
    title: "Commercial Plumbing",
    category: "plumbing",
    shortDesc: "Large-scale drainage, backflow prevention, and routine maintenance.",
    fullDesc: "Keep your operations running seamlessly. We handle complex commercial grease traps, trade waste compliance, backflow prevention testing, and heavy-duty storm water management with minimal disruption to your business.",
    features: [
      "Annual backflow prevention certification",
      "Grease trap installations & servicing",
      "Commercial warm water systems",
      "Detailed asset management reports"
    ],
    iconName: "Building2",
    emergency: false,
    priceEstimate: "Tailored commercial service contracts"
  },
  {
    id: "hot-water-systems",
    title: "Luxury Hot Water Upgrades",
    category: "plumbing",
    shortDesc: "Eco-friendly heat pumps, instantaneous gas, and high-capacity storage.",
    fullDesc: "Never run out of hot water. We install next-generation heat pumps, efficient instantaneous gas systems, and high-capacity electric systems from top brands like Rinnai, Rheem, and Thermann, optimized for maximum energy rebates.",
    features: [
      "Same-day emergency hot water replacements",
      "Government rebate qualification guidance",
      "Energy consumption audit on old units",
      "Temperatures strictly calibrated for safety"
    ],
    iconName: "Droplet",
    emergency: true,
    priceEstimate: "Brand new high-efficiency units from $1,690"
  },
  {
    id: "storm-damage",
    title: "Storm & Structural Repairs",
    category: "both",
    shortDesc: "Emergency tarping, heavy water extraction, and structural waterproofing.",
    fullDesc: "When severe storms impact your roof or plumbing structures, we deliver emergency action. From storm tarping high-pitch roofs to fast water extraction and immediate drainage relief, we protect your family's safety.",
    features: [
      "Instant storm tarping & leak sealing",
      "Sump pump flooding evacuations",
      "Insurance-ready condition reports",
      "Immediate structural integrity checks"
    ],
    iconName: "CloudLightning",
    emergency: true,
    priceEstimate: "Insurance claimable - dispatch within 20 mins"
  }
];

export const TESTIMONIALS_DATA: TestimonialData[] = [
  {
    id: "t1",
    name: "Harrison Vance",
    suburb: "Mosman, NSW",
    rating: 5,
    text: "An absolute masterclass in service. A massive storm hit at 11 PM causing a severe roof leak over our master suite. Ultra Plumbing was at our house in 25 minutes, tarped the roof in heavy rain, and came back the next day to complete a flawless metal flashing replacement. Worth every single cent.",
    service: "Storm Damage Repair",
    date: "14 June 2026",
    verified: true
  },
  {
    id: "t2",
    name: "Clara Kensington",
    suburb: "Toorak, VIC",
    rating: 5,
    text: "We wanted a full roof restoration on our heritage Edwardian home. The detail they put into cleaning, re-pointing, and sealing the terracotta tiles was extraordinary. It looks entirely brand new, and they kept our premium garden perfectly protected the entire time. Highly recommend their craftsmanship.",
    service: "Premium Roof Restoration",
    date: "3 May 2026",
    verified: true
  },
  {
    id: "t3",
    name: "Marcus Brodie",
    suburb: "Brighton, VIC",
    rating: 5,
    text: "Our instant gas hot water system died on a Friday afternoon. They arrived within 2 hours, gave us a clear quote to upgrade to an energy-efficient heat pump system, and had it fully running before dinner. Brilliant communication and extremely neat workmanship.",
    service: "Hot Water Upgrade",
    date: "22 May 2026",
    verified: true
  },
  {
    id: "t4",
    name: "Sonia De Luca",
    suburb: "Double Bay, NSW",
    rating: 5,
    text: "We had a persistent damp smell in our lower-level living room. Two other plumbers failed to locate it. The Ultra team came in with thermal imaging cameras and acoustic tracking, found a tiny pinhole leak behind our tiled masonry within 15 minutes, and repaired it with surgical precision.",
    service: "Smarter Leak Detection",
    date: "10 April 2026",
    verified: true
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: "faq1",
    question: "Do you offer emergency plumbing and roofing services on weekends or holidays?",
    answer: "Absolutely. We operate a true 24/7/365 emergency trade service. We maintain a dedicated team of fully licensed plumbers and roofers on active standby across Sydney and Melbourne metropolitan areas, even on Christmas and Easter, guaranteeing rapid arrival.",
    category: "plumbing"
  },
  {
    id: "faq2",
    question: "How does the Dulux AcraTex roof restoration coating work?",
    answer: "Dulux AcraTex is a premium, high-build roof membrane designed to protect your home from harsh UV and thermal shock. It features solar-reflection properties that can reduce indoor ceiling temperatures by up to 10°C, lowering your cooling bills while providing a beautiful, durable high-gloss finish backed by a 10-year warranty.",
    category: "roofing"
  },
  {
    id: "faq3",
    question: "Are your trade services covered by insurance and workmanship guarantees?",
    answer: "Yes, fully. We carry a $20 Million Public Liability Insurance and all our staff are fully licensed, insured, and white-card certified. Every single service we perform—from a simple tap washer replacement to a full custom Colorbond roof restoration—is backed by our industry-leading Lifetime Workmanship Guarantee.",
    category: "general"
  },
  {
    id: "faq4",
    question: "Can I get assistance with government rebates for energy-efficient hot water upgrades?",
    answer: "Yes, definitely. Under federal and state energy efficiency schemes (like VEU in Victoria or ESS in NSW), upgrading old electric or gas water heaters to high-efficiency heat pumps can qualify for significant rebates, sometimes covering up to 60-80% of the cost. Our team handles all the paperwork, certification, and rebate processing directly so you only pay the discounted net rate.",
    category: "pricing"
  },
  {
    id: "faq5",
    question: "What is your typical response time for non-emergency bookings?",
    answer: "For standard non-emergency consultations, inspections, or maintenance, we typically book you in for a exact 2-hour window on the same or next day. You will receive an SMS when your technician is 30 minutes away, containing a real-time GPS tracking link so you never have to waste your day waiting around.",
    category: "general"
  }
];

export const CERTIFICATIONS = [
  { name: "Master Plumbers Association", label: "Licensed Member" },
  { name: "HIA Member", label: "Housing Industry Association" },
  { name: "Dulux AcraTex", label: "Certified Premium Applicator" },
  { name: "Colorbond Steel", label: "Authorized Elite Installer" },
  { name: "ISO 9001", label: "Quality Management Certified" }
];
