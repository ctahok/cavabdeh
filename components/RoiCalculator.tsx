"use client";

import { useState } from "react";

/**
 * Revenue model mirrored from the deployed page:
 *   missed/day  = round(0.33 * calls)
 *   monthly £   = round(0.33 * calls * 150 avg job * 40% conversion * 30 days)
 */
const MISSED_CALL_RATE = 0.33;
const MONTHLY_MULTIPLIER = 1800;

export default function RoiCalculator() {
  const [calls, setCalls] = useState(18);
  const missedPerDay = Math.round(MISSED_CALL_RATE * calls);
  const monthlyRevenue = Math.round(MISSED_CALL_RATE * calls * MONTHLY_MULTIPLIER).toLocaleString();

  return (
    <section id="calculator" className="py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-[#0d1627] to-[#111e38] border border-slate-700/80 rounded-3xl p-8 sm:p-12 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-cyan-400 font-mono text-xs uppercase tracking-wider">
              Business Impact Calculator
            </span>
            <h2 className="text-3xl font-extrabold text-white mt-2 mb-3">
              How Much Revenue Are You Losing To Missed Calls?
            </h2>
            <p className="text-sm text-slate-400">
              Adjust your estimated weekly inbound calls to see your estimated monthly
              recovered revenue with cavabdeh.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <label className="block text-sm font-semibold text-slate-300 mb-2">
                Inbound Calls Received Per Day:{" "}
                <span className="text-cyan-400 font-mono text-lg">{calls} calls</span>
              </label>
              <input
                type="range"
                min="5"
                max="100"
                value={calls}
                onChange={(event) => setCalls(Number(event.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500 mb-6"
              />
              <div className="space-y-3 text-xs text-slate-400 font-mono">
                <div className="flex justify-between pb-2 border-b border-slate-800">
                  <span>Missed call benchmark (33%):</span>
                  <span className="text-rose-400 font-bold">{missedPerDay} calls / day</span>
                </div>
                <div className="flex justify-between pb-2 border-b border-slate-800">
                  <span>Avg. job value (trades/appointments):</span>
                  <span className="text-white">£150</span>
                </div>
                <div className="flex justify-between">
                  <span>Conversion rate to booking:</span>
                  <span className="text-white">40%</span>
                </div>
              </div>
            </div>
            <div className="bg-[#090e1a] border border-slate-800 rounded-2xl p-6 text-center">
              <span className="text-xs font-mono text-slate-500 uppercase">
                Estimated Monthly Recovered Revenue
              </span>
              <div className="text-4xl sm:text-5xl font-black text-emerald-400 font-mono my-3">
                £{monthlyRevenue}
              </div>
              <p className="text-xs text-slate-400 mb-4">
                For an investment starting from just £30/month on cavabdeh.
              </p>
              <a
                href="#pricing"
                className="inline-block w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-colors shadow-lg shadow-cyan-500/20"
              >
                Claim Your 14-Day Free Trial
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
