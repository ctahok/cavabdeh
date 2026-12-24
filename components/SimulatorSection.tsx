"use client";

import { SCENARIOS, type ScenarioStep } from "@/lib/scenarios";

interface SimulatorSectionProps {
  activeId: string;
  onSelect: (id: string) => void;
  model: string;
  onOpenAdmin: () => void;
}

function TranscriptTurn({ step }: { step: ScenarioStep }) {
  const isAi = step.speaker === "ai";
  return (
    <div className="space-y-2">
      <div className={`flex gap-3 items-start ${isAi ? "pl-2" : ""}`}>
        <div
          className={`w-8 h-8 rounded-lg flex-shrink-0 flex items-center justify-center font-mono text-xs font-bold ${
            isAi ? "bg-cyan-600 text-white" : "bg-slate-800 text-slate-300"
          }`}
        >
          {isAi ? "AI" : "YOU"}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-slate-300">
              {isAi ? "cavabdeh Voice Operator" : "Inbound UK Caller"}
            </span>
            <span className="text-[11px] font-mono text-slate-500">{step.time}</span>
          </div>
          <p
            className={`text-sm leading-relaxed p-3.5 rounded-xl border ${
              isAi
                ? "bg-cyan-950/30 text-cyan-50 border-cyan-800/30"
                : "bg-slate-900 text-slate-200 border-slate-800"
            }`}
          >
            {step.text}
          </p>
        </div>
      </div>
      {step.action && (
        <div className="ml-11 flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/40 px-3 py-1.5 rounded-lg">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          <span>Action Executed: {step.action}</span>
        </div>
      )}
    </div>
  );
}

export default function SimulatorSection({
  activeId,
  onSelect,
  model,
  onOpenAdmin,
}: SimulatorSectionProps) {
  const scenario = SCENARIOS[activeId];

  return (
    <section id="simulator" className="py-20 bg-[#0a101d] border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-cyan-400 font-mono text-xs uppercase tracking-wider">
            Audio Telemetry &amp; Reasoning
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            Real-World Call Handling in Real Time
          </h2>
          <p className="text-slate-400">
            Listen to how cavabdeh handles unpredictable callers, extracts postcodes and
            dates, and executes backend actions automatically.
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {Object.keys(SCENARIOS).map((id) => (
            <button
              key={id}
              onClick={() => onSelect(id)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeId === id
                  ? "bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm shadow-cyan-500/20"
                  : "bg-slate-900/80 text-slate-400 border border-slate-800 hover:border-slate-700 hover:text-slate-200"
              }`}
            >
              {SCENARIOS[id].title}
            </button>
          ))}
        </div>
        <div className="max-w-4xl mx-auto bg-[#0d1526] border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="px-6 py-4 bg-[#0a1120] border-b border-slate-800 flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="inline-block px-2.5 py-0.5 rounded text-[11px] font-mono bg-cyan-950 text-cyan-300 border border-cyan-800 mb-1">
                {scenario.badge}
              </span>
              <h3 className="font-semibold text-white text-base">
                {scenario.title} —{" "}
                <span className="text-slate-400 text-sm font-normal">{scenario.industry}</span>
              </h3>
            </div>
            <div className="flex items-center gap-4 font-mono text-xs text-slate-400">
              <span>
                Latency: <strong className="text-emerald-400">180ms</strong>
              </span>
              <span>
                Model: <strong className="text-cyan-400">{model}</strong>
              </span>
              <span>
                Duration: <strong className="text-white">{scenario.audioDuration}</strong>
              </span>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {scenario.steps.map((step, index) => (
              <TranscriptTurn key={index} step={step} />
            ))}
          </div>
          <div className="p-4 bg-[#0a1120] border-t border-slate-800/80 text-xs text-slate-400 flex items-center justify-between">
            <span>{scenario.summary}</span>
            <button
              onClick={onOpenAdmin}
              className="text-cyan-400 hover:underline font-mono text-xs whitespace-nowrap"
            >
              Configure prompt &amp; voice rules →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
