export interface Stat {
  value: string;
  label: string;
  description: string;
  valueClassName: string;
}

export const STATS: Stat[] = [
  {
    value: "33%",
    label: "Calls Go Unanswered",
    description:
      "UK small business calls missed each day immediately bounce to competing local firms.",
    valueClassName: "text-rose-400",
  },
  {
    value: "68%",
    label: "Resolved Autonomously",
    description:
      "Enquiries (pricing, directions, bookings, reschedule) resolved without interrupting staff.",
    valueClassName: "text-cyan-400",
  },
  {
    value: "7.3 hrs",
    label: "Saved Per Week",
    description:
      "Eliminate repetitive phone admin, manual diary management, and follow-up messaging.",
    valueClassName: "text-emerald-400",
  },
];

export interface Industry {
  emoji: string;
  name: string;
  description: string;
}

export const INDUSTRIES: Industry[] = [
  {
    emoji: "🔧",
    name: "Plumbing & Heating",
    description: "Emergency triage, boiler service bookings, postcodes.",
  },
  {
    emoji: "🦷",
    name: "Dental & Clinics",
    description: "Patient intake, cancellations, hygiene appointment calendar.",
  },
  {
    emoji: "🏋️",
    name: "Fitness & Gyms",
    description: "Class reservations, membership inquiries, trial passes.",
  },
  {
    emoji: "📸",
    name: "Photography & Studios",
    description: "Event date availability, deposit collection, package pricing.",
  },
  {
    emoji: "🚗",
    name: "Automotive & Garages",
    description: "DVLA lookup, MOT bookings, repair estimate inquiries.",
  },
  {
    emoji: "🍽️",
    name: "Restaurants & Bars",
    description: "Table covers, allergy questions, private dining inquiries.",
  },
  {
    emoji: "✂️",
    name: "Hair & Aesthetics",
    description: "Slot rescheduling, patch test booking, treatment consults.",
  },
  {
    emoji: "⚖️",
    name: "Professional Services",
    description: "Lead qualification, discovery call sync, CRM logging.",
  },
];

export interface PricingPlan {
  name: string;
  price: string;
  blurb: string;
  allowance: string;
  features: string[];
  ctaLabel: string;
  featured?: boolean;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    name: "Start",
    price: "£30",
    blurb: "Ideal for sole traders and independent practices.",
    allowance: "100 minutes of UK talk time included",
    features: [
      "24/7 Voice AI Receptionist",
      "Google & Outlook Calendar Booking",
      "SMS Appointment Confirmations",
      "Standard Regional Accents",
    ],
    ctaLabel: "Start 14-Day Free Trial",
  },
  {
    name: "Growth",
    price: "£75",
    blurb: "For busy multi-van teams and established clinics.",
    allowance: "500 minutes of UK talk time included",
    features: [
      "Everything in Start plan",
      "WhatsApp Business Integration",
      "Emergency Call Warm Escalation",
      "Priority Turn-Taking Latency (<200ms)",
      "Custom Model Selection & Tuner",
    ],
    ctaLabel: "Get Started with Growth",
    featured: true,
  },
  {
    name: "Scale",
    price: "£120",
    blurb: "High volume call centers, agencies & franchises.",
    allowance: "Unlimited talk time & multi-line queuing",
    features: [
      "Unlimited Inbound & Outbound Minutes",
      "Dedicated Account & Voice Tuning",
      "Custom SIP Trunk & PBX Bridges",
      "White-label Branding Options",
      "99.99% Guaranteed SLA",
    ],
    ctaLabel: "Start Free Trial",
  },
];

export interface FaqItem {
  q: string;
  a: string;
}

export const FAQS: FaqItem[] = [
  {
    q: "How quickly can cavabdeh be hooked up to my existing phone number?",
    a: "In under 5 minutes. You keep your existing landline or mobile number. Simply set up call forwarding (unanswered or 24/7) to your dedicated cavabdeh virtual UK routing number.",
  },
  {
    q: "Does it understand distinct UK accents and postcodes?",
    a: "Yes. cavabdeh is fine-tuned specifically on British regional phonetics (Scouse, Geordie, Scottish, Cockney, Midlands, Welsh) and validates UK postal codes against the Royal Mail Address database in real time.",
  },
  {
    q: "Can callers tell that it is an AI receptionist?",
    a: "You decide. cavabdeh can either state up front that it is an autonomous digital assistant for your firm, or speak naturally as a front-office team member. Turn-taking latency is sub-200ms, eliminating awkward robotic pauses.",
  },
  {
    q: "What happens when an emergency call comes through?",
    a: 'You define strict escalation criteria in the Admin settings. For example, if a plumbing caller mentions "burst pipe" or a clinic caller mentions "acute trauma", cavabdeh dials your on-call mobile instantly, briefs you in 5 seconds, and connects the caller.',
  },
  {
    q: "Can I choose which AI model powers my voice and triage workflows?",
    a: "Yes! Inside the Admin Settings panel, you can choose providers like Groq, Anthropic, OpenRouter, and OpenAI, or connect your own API keys for complete latency and cost control.",
  },
];
