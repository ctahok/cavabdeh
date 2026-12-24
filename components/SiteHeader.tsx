"use client";

const NAV_LINKS = [
  { href: "#simulator", label: "Live Simulation" },
  { href: "#channels", label: "Multi-Channel" },
  { href: "#industries", label: "Industries" },
  { href: "#calculator", label: "ROI Calculator" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

interface SiteHeaderProps {
  onOpenAdmin: () => void;
}

export default function SiteHeader({ onOpenAdmin }: SiteHeaderProps) {
  return (
    <header className="sticky top-0 z-40 bg-[#080c14]/90 backdrop-blur-md border-b border-slate-800/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center font-mono font-bold text-white shadow-lg shadow-cyan-500/20">
              c
            </div>
            <span className="font-bold text-xl tracking-tight text-white group-hover:text-cyan-400 transition-colors">
              cavabdeh
            </span>
          </a>
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenAdmin}
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
          >
            Model Chooser
          </button>
          <a
            href="#pricing"
            className="px-4 py-2 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium text-sm hover:from-cyan-400 hover:to-blue-500 shadow-md shadow-cyan-500/25 transition-all hover:scale-[1.02]"
          >
            Start Free Trial
          </a>
        </div>
      </div>
    </header>
  );
}
