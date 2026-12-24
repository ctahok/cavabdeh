import { PRICING_PLANS, type PricingPlan } from "@/lib/content";

function PlanCard({ plan }: { plan: PricingPlan }) {
  const featured = Boolean(plan.featured);

  return (
    <div
      className={
        featured
          ? "rounded-2xl p-8 bg-[#0e192f] border-2 border-cyan-500/80 shadow-2xl shadow-cyan-500/10 flex flex-col justify-between relative scale-105"
          : "rounded-2xl p-8 bg-[#0d1526] border border-slate-800 flex flex-col justify-between"
      }
    >
      {featured && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-cyan-500 text-slate-950 uppercase tracking-wider">
          Most Popular
        </span>
      )}
      <div>
        <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
        <div className="text-4xl font-black text-cyan-400 font-mono mb-2">
          {plan.price}
          <span className="text-sm font-normal text-slate-500">/mo</span>
        </div>
        <p className="text-xs text-slate-400 mb-6">{plan.blurb}</p>
        <div
          className={
            featured
              ? "p-3 bg-cyan-950/60 rounded-lg text-xs font-mono text-cyan-300 border border-cyan-800/60 mb-6"
              : "p-3 bg-slate-900 rounded-lg text-xs font-mono text-cyan-300 border border-slate-800 mb-6"
          }
        >
          {plan.allowance}
        </div>
        <ul className="space-y-3 text-sm text-slate-300 mb-8">
          {plan.features.map((feature) => (
            <li key={feature} className="flex items-center gap-2">
              <span className="text-emerald-400">✓</span> {feature}
            </li>
          ))}
        </ul>
      </div>
      <a
        href="#"
        className={
          featured
            ? "w-full py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-bold text-center text-sm transition-all shadow-lg shadow-cyan-500/25"
            : "w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-center text-sm transition-colors border border-slate-700"
        }
      >
        {plan.ctaLabel}
      </a>
    </div>
  );
}

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 bg-[#0a101d] border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-cyan-400 font-mono text-xs uppercase tracking-wider">
            Predictable Pricing
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            Start Free. Scale As Your Business Grows.
          </h2>
          <p className="text-slate-400">
            No hidden fees, no per-seat penalties. Every plan includes full access to voice,
            WhatsApp and calendar scheduling.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PRICING_PLANS.map((plan) => (
            <PlanCard key={plan.name} plan={plan} />
          ))}
        </div>
      </div>
    </section>
  );
}
