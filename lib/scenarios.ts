export type Speaker = "ai" | "caller";

export interface ScenarioStep {
  speaker: Speaker;
  time: string;
  text: string;
  /** Backend action surfaced under the turn, when the agent executes one. */
  action?: string;
}

export interface Scenario {
  title: string;
  industry: string;
  badge: string;
  audioDuration: string;
  summary: string;
  steps: ScenarioStep[];
}

export const DEFAULT_SCENARIO_ID = "emergency-plumbing";

export const SCENARIOS: Record<string, Scenario> = {
  "emergency-plumbing": {
    title: "Emergency Burst Pipe Callout",
    industry: "Trades & Home Services",
    badge: "High Priority Escalation",
    audioDuration: "0:38",
    summary:
      "Caller reports urgent water leak in Hitchin. AI collects full address, assesses severity, locks on-call plumber schedule, and dispatches SMS notification.",
    steps: [
      {
        speaker: "ai",
        time: "0:01",
        text: "Thank you for calling Apex Plumbing Services. Are you dealing with an emergency or scheduling routine maintenance?",
      },
      {
        speaker: "caller",
        time: "0:05",
        text: "It's an emergency! My kitchen pipe just burst, water is spraying under the sink.",
      },
      {
        speaker: "ai",
        time: "0:11",
        text: "Understood, let's get an engineer out straight away. Please tell me your street address and UK postcode.",
        action: "Triggering Emergency Triage",
      },
      { speaker: "caller", time: "0:18", text: "14 Marlsford Lane, Hitchin, SG5 2VC." },
      {
        speaker: "ai",
        time: "0:24",
        text: "Got that. Turn off the main stopcock if safe to do so. Our on-call technician Dave is dispatched for 2:15 PM. You will receive an SMS tracking link in 10 seconds.",
        action: "Calendar Slot Locked • SMS Dispatched • CRM Ticket #8491 Created",
      },
    ],
  },
  "dental-booking": {
    title: "Appointment Reschedule & Intake",
    industry: "Dental & Healthcare",
    badge: "Calendar Synchronization",
    audioDuration: "0:29",
    summary:
      "Patient needs to move a dental hygiene checkup due to work conflict. cavabdeh reconciles practice management calendar in real time.",
    steps: [
      {
        speaker: "ai",
        time: "0:01",
        text: "Good afternoon, St. Peters Dental Clinic. How may I assist you today?",
      },
      {
        speaker: "caller",
        time: "0:04",
        text: "Hi, I need to push my Friday cleaning with Dr. Harris to next Tuesday morning if possible.",
      },
      {
        speaker: "ai",
        time: "0:10",
        text: "Checking Dr. Harris’s schedule for Tuesday... We have 9:30 AM or 11:15 AM available. Which suits you best?",
        action: "Live Calendar Read API",
      },
      { speaker: "caller", time: "0:17", text: "11:15 AM would be perfect." },
      {
        speaker: "ai",
        time: "0:22",
        text: "All sorted! Friday cancelled and Tuesday at 11:15 AM confirmed. A WhatsApp reminder is already on its way to your mobile.",
        action: "Calendar Slot Rescheduled • WhatsApp Notification Sent",
      },
    ],
  },
  "restaurant-table": {
    title: "Group Booking & Dietary Inquiry",
    industry: "Hospitality & Dining",
    badge: "Multi-party Booking",
    audioDuration: "0:34",
    summary:
      "Inquiry for 8 guests on Saturday evening with gluten-free requirements. Handles table availability, notes allergies, and reserves deposit.",
    steps: [
      { speaker: "ai", time: "0:01", text: "The Olive Branch Bistro, how can I help you today?" },
      {
        speaker: "caller",
        time: "0:04",
        text: "Hi, do you have a table for 8 this Saturday around 7:30 PM? One guest has coeliac disease.",
      },
      {
        speaker: "ai",
        time: "0:12",
        text: "Saturday at 7:30 PM for 8 guests is available in our garden terrace. We offer a dedicated gluten-free menu prepared in a segregated station.",
        action: "Cover Table Check (8 seats)",
      },
      { speaker: "caller", time: "0:21", text: "Brilliant, please book that under Marcus Cole." },
      {
        speaker: "ai",
        time: "0:27",
        text: "Reserved for Marcus Cole, 8 guests this Saturday at 7:30 PM. I’ve sent a quick deposit payment link via SMS to complete the reservation.",
        action: "Deposit Link Dispatched via Stripe",
      },
    ],
  },
  "auto-repair": {
    title: "MOT & Annual Service Quote",
    industry: "Automotive & Garages",
    badge: "Quote & DVLA Lookup",
    audioDuration: "0:31",
    summary:
      "Customer requests brake inspection and MOT. AI validates vehicle registration against DVLA database and estimates pricing.",
    steps: [
      {
        speaker: "ai",
        time: "0:01",
        text: "Borough Garage reception. Are you booking an MOT, service, or diagnostic?",
      },
      {
        speaker: "caller",
        time: "0:05",
        text: "My brake pads are squeaking on my Ford Focus, registration EA18 XZT.",
      },
      {
        speaker: "ai",
        time: "0:12",
        text: "Verified 2018 Ford Focus 1.0 EcoBoost. Front brake pad replacement is £125 inc. VAT. We can do Thursday 8:30 AM.",
        action: "DVLA Database Matched • Parts Price Computed",
      },
      { speaker: "caller", time: "0:20", text: "Yes, book me in for Thursday morning." },
      {
        speaker: "ai",
        time: "0:25",
        text: "Booked. Drop keys before 8:45 AM. You will receive an SMS reminder 24 hours prior.",
        action: "Garage Bay 2 Reserved",
      },
    ],
  },
};
