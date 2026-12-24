export type VoiceProvider = "groq" | "openrouter" | "gemini" | "openai";
export type TriageProvider = "anthropic" | "openai" | "deepseek";
export type CrmProvider = "openrouter" | "deepseek" | "groq";

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
}

/** Full routing configuration edited in the Admin Infrastructure Panel. */
export interface ModelConfig {
  /** 1. Real-time voice turn-taking engine */
  provider: VoiceProvider;
  model: string;
  /** 2. Complex triage & escalation brain */
  triageProvider: TriageProvider;
  triageModel: string;
  /** 3. Post-call CRM & summary processor */
  crmProvider: CrmProvider;
  crmModel: string;
  /** 4. Telephony audio & latency tuners */
  ttsVoice: string;
  sttEngine: string;
  silenceMs: number;
  failover: boolean;
}

export const DEFAULT_MODEL_CONFIG: ModelConfig = {
  provider: "groq",
  model: "llama-3.3-70b-versatile",
  triageProvider: "anthropic",
  triageModel: "claude-3-5-sonnet",
  crmProvider: "openrouter",
  crmModel: "openrouter/free",
  ttsVoice: "cartesia-sonic-en-gb",
  sttEngine: "deepgram-nova-2-uk",
  silenceMs: 420,
  failover: true,
};

export const VOICE_PROVIDER_OPTIONS: SelectOption<VoiceProvider>[] = [
  { value: "groq", label: "Groq (Ultra-Low Latency LPU)" },
  { value: "openrouter", label: "OpenRouter (Unified API)" },
  { value: "gemini", label: "Google Gemini Flash 2.0" },
  { value: "openai", label: "OpenAI (Realtime / Turbo)" },
];

export const VOICE_MODEL_OPTIONS: Record<VoiceProvider, SelectOption[]> = {
  groq: [
    { value: "llama-3.3-70b-versatile", label: "llama-3.3-70b-versatile (Recommended)" },
    { value: "llama-3.1-8b-instant", label: "llama-3.1-8b-instant (Fastest ~120ms)" },
  ],
  openrouter: [
    { value: "meta-llama/llama-3.3-70b-instruct", label: "meta-llama/llama-3.3-70b-instruct" },
    { value: "google/gemini-2.0-flash-exp:free", label: "gemini-2.0-flash-exp:free" },
  ],
  gemini: [{ value: "gemini-2.0-flash", label: "gemini-2.0-flash (UK Voice Tuned)" }],
  openai: [
    { value: "gpt-4o-mini", label: "gpt-4o-mini" },
    { value: "gpt-4o-realtime-preview", label: "gpt-4o-realtime-preview" },
  ],
};

export const TRIAGE_PROVIDER_OPTIONS: SelectOption<TriageProvider>[] = [
  { value: "anthropic", label: "Anthropic (Claude 3.5 Sonnet)" },
  { value: "openai", label: "OpenAI (GPT-4o)" },
  { value: "deepseek", label: "DeepSeek (V3 / R1)" },
];

export const TRIAGE_MODEL_OPTIONS: Record<TriageProvider, SelectOption[]> = {
  anthropic: [
    { value: "claude-3-5-sonnet", label: "claude-3-5-sonnet-20241022 (Precision Triage)" },
    { value: "claude-3-5-haiku", label: "claude-3-5-haiku (Faster)" },
  ],
  openai: [{ value: "gpt-4o", label: "gpt-4o" }],
  deepseek: [
    { value: "deepseek-chat", label: "deepseek-chat (V3)" },
    { value: "deepseek-reasoner", label: "deepseek-reasoner (R1)" },
  ],
};

export const CRM_PROVIDER_OPTIONS: SelectOption<CrmProvider>[] = [
  { value: "openrouter", label: "OpenRouter Free Tier / Rotator" },
  { value: "deepseek", label: "DeepSeek V3" },
  { value: "groq", label: "Groq Llama 3.1 8B" },
];

export const CRM_MODEL_OPTIONS: SelectOption[] = [
  { value: "openrouter/free", label: "openrouter/free (Zero Cost Auto-Rotator)" },
  { value: "deepseek-chat", label: "deepseek-chat" },
  { value: "llama-3.1-8b-instant", label: "llama-3.1-8b-instant" },
];

export const TTS_VOICE_OPTIONS: SelectOption[] = [
  { value: "cartesia-sonic-en-gb", label: "Cartesia Sonic (British London Natural)" },
  { value: "elevenlabs-turbo-v2", label: "ElevenLabs Turbo v2.5 (UK Warm Female)" },
  { value: "deepgram-aura-stella", label: "Deepgram Aura (UK Stella ~80ms)" },
];

export const STT_ENGINE_OPTIONS: SelectOption[] = [
  { value: "deepgram-nova-2-uk", label: "Deepgram Nova-2 (Optimized for UK Dialects)" },
  { value: "whisper-large-v3-turbo", label: "Whisper Large v3 Turbo" },
];

export const SILENCE_MIN_MS = 250;
export const SILENCE_MAX_MS = 800;
export const SILENCE_STEP_MS = 10;
