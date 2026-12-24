"use client";

import type { ModelConfig } from "@/lib/models";

interface TopBarProps {
  config: ModelConfig;
  onOpenAdmin: () => void;
}

export default function TopBar({ config, onOpenAdmin }: TopBarProps) {
  return (
    <div className="bg-[#0f172a] border-b border-slate-800/80 px-4 py-2 text-xs text-slate-400">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1.5 font-mono text-emerald-400 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            SIP Trunk Live (UK +44)
          </span>
          <span className="hidden sm:inline text-slate-600">|</span>
          <span className="hidden sm:inline font-mono text-slate-400">
            Active LLM:{" "}
            <span className="text-cyan-400 font-medium">
              {config.provider.toUpperCase()} / {config.model}
            </span>
          </span>
        </div>
        <button
          onClick={onOpenAdmin}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-200 transition-colors font-mono text-[11px] border border-slate-700/60"
        >
          <span>⚙ Admin &amp; AI Model Settings</span>
        </button>
      </div>
    </div>
  );
}
