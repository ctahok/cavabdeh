"use client";

import { useState } from "react";
import {
  CRM_MODEL_OPTIONS,
  CRM_PROVIDER_OPTIONS,
  SILENCE_MAX_MS,
  SILENCE_MIN_MS,
  SILENCE_STEP_MS,
  STT_ENGINE_OPTIONS,
  TRIAGE_MODEL_OPTIONS,
  TRIAGE_PROVIDER_OPTIONS,
  TTS_VOICE_OPTIONS,
  VOICE_MODEL_OPTIONS,
  VOICE_PROVIDER_OPTIONS,
  type ModelConfig,
  type SelectOption,
} from "@/lib/models";

interface AdminModalProps {
  config: ModelConfig;
  onChange: (patch: Partial<ModelConfig>) => void;
  onClose: () => void;
}

const SELECT_CLASS =
  "w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-500 font-mono";

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="block text-xs font-mono text-slate-400 mb-1">{label}</label>
      <select value={value} onChange={(event) => onChange(event.target.value)} className={SELECT_CLASS}>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}

function PanelHeader({
  title,
  badge,
  badgeClass,
}: {
  title: string;
  badge: string;
  badgeClass: string;
}) {
  return (
    <div className="flex items-center justify-between mb-2">
      <label className="text-sm font-semibold text-white">{title}</label>
      <span className={`text-[11px] font-mono ${badgeClass}`}>{badge}</span>
    </div>
  );
}

export default function AdminModal({ config, onChange, onClose }: AdminModalProps) {
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    window.setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 overflow-y-auto">
      <div className="bg-[#0e1628] border border-slate-700/80 rounded-2xl w-full max-w-3xl overflow-hidden shadow-2xl my-8">
        <div className="px-6 py-4 bg-[#0a101d] border-b border-slate-800 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">
              Admin Infrastructure Panel
            </span>
            <h3 className="text-lg font-bold text-white">AI Provider &amp; Model Chooser</h3>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white flex items-center justify-center transition-colors font-mono"
          >
            ✕
          </button>
        </div>

        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {saved && (
            <div className="p-3 bg-emerald-950/80 border border-emerald-500 text-emerald-200 rounded-xl text-xs font-mono flex items-center gap-2">
              <span>✓</span> Model routing configuration saved &amp; deployed to SIP engine!
            </div>
          )}

          {/* 1. Real-time voice turn-taking engine */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <PanelHeader
              title="1. Real-Time Voice Turn-Taking Engine"
              badge="Target Latency: < 200ms"
              badgeClass="text-emerald-400"
            />
            <p className="text-xs text-slate-400 mb-4">
              Controls the active conversational flow during an inbound phone call. Requires
              ultra-fast TTFT to prevent conversational collisions.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <SelectField
                label="Provider"
                value={config.provider}
                options={VOICE_PROVIDER_OPTIONS}
                onChange={(provider) => onChange({ provider: provider as ModelConfig["provider"] })}
              />
              <SelectField
                label="Model Selection"
                value={config.model}
                options={VOICE_MODEL_OPTIONS[config.provider]}
                onChange={(model) => onChange({ model })}
              />
            </div>
          </div>

          {/* 2. Complex triage & escalation brain */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <PanelHeader
              title="2. Complex Triage & Escalation Brain"
              badge="High Reasoning Tier"
              badgeClass="text-cyan-400"
            />
            <p className="text-xs text-slate-400 mb-4">
              Analyzes caller intent, evaluates emergency escalation rules, quotes custom
              prices, and validates Royal Mail postcodes.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <SelectField
                label="Provider"
                value={config.triageProvider}
                options={TRIAGE_PROVIDER_OPTIONS}
                onChange={(triageProvider) =>
                  onChange({ triageProvider: triageProvider as ModelConfig["triageProvider"] })
                }
              />
              <SelectField
                label="Model Selection"
                value={config.triageModel}
                options={TRIAGE_MODEL_OPTIONS[config.triageProvider]}
                onChange={(triageModel) => onChange({ triageModel })}
              />
            </div>
          </div>

          {/* 3. Post-call CRM & summary processor */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <PanelHeader
              title="3. Post-Call CRM & Summary Processor"
              badge="Cost-Optimized Batch"
              badgeClass="text-amber-400"
            />
            <p className="text-xs text-slate-400 mb-4">
              Runs asynchronously immediately after the call terminates to summarize notes,
              extract JSON tickets, and sync to CRM.
            </p>
            <div className="grid sm:grid-cols-2 gap-4">
              <SelectField
                label="Provider"
                value={config.crmProvider}
                options={CRM_PROVIDER_OPTIONS}
                onChange={(crmProvider) =>
                  onChange({ crmProvider: crmProvider as ModelConfig["crmProvider"] })
                }
              />
              <SelectField
                label="Model Selection"
                value={config.crmModel}
                options={CRM_MODEL_OPTIONS}
                onChange={(crmModel) => onChange({ crmModel })}
              />
            </div>
          </div>

          {/* 4. Telephony audio & latency tuners */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <label className="block text-sm font-semibold text-white mb-3">
              4. Telephony Audio &amp; Latency Tuners
            </label>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <SelectField
                label="TTS Voice Model"
                value={config.ttsVoice}
                options={TTS_VOICE_OPTIONS}
                onChange={(ttsVoice) => onChange({ ttsVoice })}
              />
              <SelectField
                label="STT Transcription Engine"
                value={config.sttEngine}
                options={STT_ENGINE_OPTIONS}
                onChange={(sttEngine) => onChange({ sttEngine })}
              />
            </div>
            <div>
              <div className="flex justify-between text-xs font-mono mb-1">
                <span className="text-slate-300">Turn-taking Silence Detection:</span>
                <span className="text-cyan-400 font-bold">{config.silenceMs} ms</span>
              </div>
              <input
                type="range"
                min={SILENCE_MIN_MS}
                max={SILENCE_MAX_MS}
                step={SILENCE_STEP_MS}
                value={config.silenceMs}
                onChange={(event) => onChange({ silenceMs: Number(event.target.value) })}
                className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-cyan-500"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500 mt-1">
                <span>Fast interrupts (250ms)</span>
                <span>Standard natural pause (420ms)</span>
                <span>Patient / elderly callers (800ms)</span>
              </div>
            </div>
          </div>

          {/* Multi-provider failover */}
          <div className="flex items-center justify-between p-4 rounded-xl bg-slate-900/60 border border-slate-800">
            <div>
              <div className="text-sm font-semibold text-white">Automatic Multi-Provider Failover</div>
              <div className="text-xs text-slate-400">
                If primary voice provider encounters 429/timeout, seamlessly fallback to
                secondary provider without dropping caller.
              </div>
            </div>
            <input
              type="checkbox"
              checked={config.failover}
              onChange={(event) => onChange({ failover: event.target.checked })}
              className="w-5 h-5 rounded bg-slate-800 border-slate-700 text-cyan-500 focus:ring-0 cursor-pointer"
            />
          </div>
        </div>

        <div className="px-6 py-4 bg-[#0a101d] border-t border-slate-800 flex items-center justify-between">
          <span className="text-xs font-mono text-slate-500">
            Active config hash: <span className="text-slate-300">cvb-cfg-8849b</span>
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="px-4 py-2 rounded-lg text-sm text-slate-400 hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-5 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-colors shadow-lg shadow-cyan-500/20"
            >
              Save &amp; Apply Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
