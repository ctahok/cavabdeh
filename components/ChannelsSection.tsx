const CHANNELS = [
  {
    emoji: "📞",
    title: "Voice AI Call Answering",
    description:
      'Connects to your existing UK business number or SIP trunk in minutes. Understands names, postcodes, and regional accents without frustrating "can you repeat that?" prompts.',
    bullets: [
      "Instant pickup in 2 rings",
      "High-fidelity turn-taking",
      "Zero hold queue",
    ],
    footer: "Engine: Low-latency TTS & STT",
    cardHover: "hover:border-cyan-500/40",
    iconClass: "bg-cyan-950 border-cyan-800/60 text-cyan-400",
    checkClass: "text-cyan-400",
  },
  {
    emoji: "💬",
    title: "WhatsApp Business Auto-Pilot",
    description:
      "Replies to incoming WhatsApp chats, collects job photos (e.g. photos of damaged boilers or dental scans), quotes prices, and schedules consultations.",
    bullets: [
      "Image & document intake",
      "Dynamic calendar links",
      "Instant status updates",
    ],
    footer: "Protocol: Meta Cloud WhatsApp API",
    cardHover: "hover:border-emerald-500/40",
    iconClass: "bg-emerald-950 border-emerald-800/60 text-emerald-400",
    checkClass: "text-emerald-400",
  },
  {
    emoji: "⚡",
    title: "Smart Escalation & SMS",
    description:
      "When a call demands a human (e.g. an emergency burst pipe or high-value enterprise deal), cavabdeh bridges to your on-call phone with a complete 5-second audio briefing.",
    bullets: [
      "Warm transfer with context",
      "Automated SMS booking confirmations",
      "Two-way rescheduling",
    ],
    footer: "Protocol: Twilio / Telnyx SIP Bridge",
    cardHover: "hover:border-amber-500/40",
    iconClass: "bg-amber-950 border-amber-800/60 text-amber-400",
    checkClass: "text-amber-400",
  },
];

export default function ChannelsSection() {
  return (
    <section id="channels" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-cyan-400 font-mono text-xs uppercase tracking-wider">
            Unified Comms Gateway
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            Voice, WhatsApp &amp; SMS: One Single Brain
          </h2>
          <p className="text-slate-400">
            When a caller hangs up, cavabdeh immediately bridges the interaction to text
            messaging. Appointments, address directions, and quote summaries sync without
            manual input.
          </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {CHANNELS.map((channel) => (
            <div
              key={channel.title}
              className={`p-6 rounded-2xl bg-[#0f172a]/40 border border-slate-800 ${channel.cardHover} transition-all flex flex-col justify-between`}
            >
              <div>
                <div
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center text-xl mb-4 ${channel.iconClass}`}
                >
                  {channel.emoji}
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{channel.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {channel.description}
                </p>
                <ul className="space-y-2 text-xs text-slate-300 font-mono">
                  {channel.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2">
                      <span className={channel.checkClass}>✓</span> {bullet}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-slate-800/60 text-xs font-mono text-slate-500">
                {channel.footer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
