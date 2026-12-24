import { FAQS } from "@/lib/content";

export default function FaqSection() {
  return (
    <section id="faq" className="py-20 border-t border-slate-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-cyan-400 font-mono text-xs uppercase tracking-wider">
            Questions &amp; Answers
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-2 mb-4">
            Frequently Asked Questions
          </h2>
        </div>
        <div className="space-y-4">
          {FAQS.map((faq) => (
            <div key={faq.q} className="p-6 rounded-xl bg-[#0f172a]/50 border border-slate-800/90">
              <h4 className="font-bold text-white text-base mb-2">{faq.q}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
