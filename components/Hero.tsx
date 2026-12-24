import { STATS } from "@/lib/content";

export default function Hero() {
  return (
    <section className="relative pt-20 pb-24 overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[250px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-cyan-950/60 border border-cyan-800/50 text-cyan-400 font-mono text-xs mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping"></span>
            UK Telephony &amp; Front-Office Intelligence Platform
          </div>
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white mb-6 leading-[1.1]">
            Never lose a customer to an{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 bg-clip-text text-transparent">
              unanswered call.
            </span>
          </h1>
          <p className="text-lg sm:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            <strong className="text-slate-200">cavabdeh</strong> is the 24/7 autonomous
            front office for UK businesses. Picks up every call in 2 rings, understands UK
            regional accents, schedules bookings straight into your calendar, and routes
            emergencies to humans.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
            <a
              href="#pricing"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-base hover:from-cyan-400 hover:to-blue-500 shadow-xl shadow-cyan-500/20 transition-all hover:-translate-y-0.5 text-center"
            >
              Deploy Your AI Receptionist
            </a>
            <a
              href="#simulator"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 font-medium text-base transition-colors text-center flex items-center justify-center gap-2"
            >
              <span>⚡ Listen to Live Demo</span>
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="p-6 rounded-2xl bg-[#0f172a]/60 border border-slate-800 backdrop-blur-sm"
              >
                <div
                  className={`text-3xl font-extrabold ${stat.valueClassName} font-mono mb-2`}
                >
                  {stat.value}
                </div>
                <div className="font-semibold text-white text-base mb-1">{stat.label}</div>
                <p className="text-sm text-slate-400">{stat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
