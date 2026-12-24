"use client";

interface SiteFooterProps {
  onOpenAdmin: () => void;
}

export default function SiteFooter({ onOpenAdmin }: SiteFooterProps) {
  return (
    <footer className="bg-[#05080f] border-t border-slate-800/80 py-12 text-slate-500 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 rounded bg-cyan-600 flex items-center justify-center font-mono font-bold text-white text-xs">
            c
          </div>
          <span className="font-semibold text-slate-300">cavabdeh</span>
          <span>— Autonomous Telephony &amp; Front-Office Systems for UK Businesses</span>
        </div>
        <div className="flex items-center gap-6">
          <button onClick={onOpenAdmin} className="hover:text-cyan-400 transition-colors">
            Admin &amp; Model Settings
          </button>
          <a href="#simulator" className="hover:text-white transition-colors">
            Simulation
          </a>
          <a href="#pricing" className="hover:text-white transition-colors">
            Pricing
          </a>
          <span className="font-mono text-emerald-400">● Systems Online</span>
        </div>
      </div>
    </footer>
  );
}
