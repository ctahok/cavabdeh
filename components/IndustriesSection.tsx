import { INDUSTRIES } from "@/lib/content";

export default function IndustriesSection() {
  return (
    <section id="industries" className="py-20 bg-[#0a101d] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-cyan-400 font-mono text-xs uppercase tracking-wider">
            Tailored Workflows
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            Engineered for UK Small Businesses &amp; Trades
          </h2>
          <p className="text-slate-400">
            Each sector has custom booking logic, qualification questions, and emergency
            routing protocols out of the box.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {INDUSTRIES.map((industry) => (
            <div
              key={industry.name}
              className="p-5 rounded-xl bg-[#0d1526] border border-slate-800 hover:border-slate-700 transition-colors"
            >
              <div className="text-2xl mb-3">{industry.emoji}</div>
              <h4 className="font-semibold text-white text-base mb-1">{industry.name}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{industry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
