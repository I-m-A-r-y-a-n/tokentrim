/**
 * Model price catalogue. Every number here must match PRICING_SOURCES.md.
 * All prices are USD per 1M tokens, paid API tier, standard rates, checked 2026-12-21.
 */

export type ProviderId =
  | "openai"
  | "anthropic"
  | "google"
  | "mistral"
  | "deepseek"
  | "together";

export type ModelRole = "flagship" | "mid" | "small";

export interface CachePricing {
  /** Price to read cached prefix tokens, per 1M tokens. */
  readPerM: number;
  /** Price to write the prefix into the cache, per 1M tokens. Equals inputPerM when the provider has no write surcharge. */
  writePerM: number;
  /** Hourly storage price per 1M cached tokens, where the provider charges for it (Google). */
  storagePerMPerHour?: number;
}

export interface ModelPricing {
  id: string;
  provider: ProviderId;
  name: string;
  role: ModelRole;
  inputPerM: number;
  outputPerM: number;
  /** null when the provider lists no cache price for this model. */
  cache: CachePricing | null;
  /** Fraction taken off both input and output for batch jobs (0.5 = 50% off). null when no batch discount is listed. */
  batchDiscount: number | null;
  sourceUrl: string;
  checked: string;
  notes?: string;
}

export const PROVIDER_LABELS: Record<ProviderId, string> = {
  openai: "OpenAI",
  anthropic: "Anthropic",
  google: "Google",
  mistral: "Mistral",
  deepseek: "DeepSeek",
  together: "Open-weight (Together AI)",
};

const CHECKED = "2026-12-21";
const ANTHROPIC_URL = "https://platform.claude.com/docs/en/about-claude/pricing";
const OPENAI_URL = "https://developers.openai.com/api/docs/pricing";
const GOOGLE_URL = "https://ai.google.dev/gemini-api/docs/pricing";
const MISTRAL_URL = "https://docs.mistral.ai/inference/pricing";
const DEEPSEEK_URL = "https://api-docs.deepseek.com/quick_start/pricing";
const TOGETHER_URL = "https://docs.together.ai/docs/serverless/models";

export const MODELS: readonly ModelPricing[] = [
  // Anthropic
  {
    id: "anthropic-fable-5-2",
    provider: "anthropic",
    name: "Claude Fable 5.2",
    role: "flagship",
    inputPerM: 8,
    outputPerM: 40,
    cache: { readPerM: 0.2, writePerM: 10 },
    batchDiscount: 0.5,
    sourceUrl: ANTHROPIC_URL,
    checked: CHECKED,
  },
  {
    id: "anthropic-opus-5-5",
    provider: "anthropic",
    name: "Claude Opus 5.5",
    role: "flagship",
    inputPerM: 4,
    outputPerM: 20,
    cache: { readPerM: 0.2, writePerM: 5 },
    batchDiscount: 0.5,
    sourceUrl: ANTHROPIC_URL,
    checked: CHECKED,
  },
  {
    id: "anthropic-sonnet-5-5",
    provider: "anthropic",
    name: "Claude Sonnet 5.5",
    role: "mid",
    inputPerM: 2,
    outputPerM: 10,
    cache: { readPerM: 0.1, writePerM: 2.5 },
    batchDiscount: 0.5,
    sourceUrl: ANTHROPIC_URL,
    checked: CHECKED,
  },
  {
    id: "anthropic-haiku-5-5",
    provider: "anthropic",
    name: "Claude Haiku 5.5",
    role: "small",
    inputPerM: 0.1,
    outputPerM: 0.5,
    cache: { readPerM: 0.01, writePerM: 0.125 },
    batchDiscount: 0.5,
    sourceUrl: ANTHROPIC_URL,
    checked: CHECKED,
    notes: "Prices apply to prompts up to 100K tokens; above that Anthropic charges $0.50 in / $2.50 out.",
  },

  // OpenAI
  {
    id: "openai-gpt-6-3-astra",
    provider: "openai",
    name: "GPT-6.3 Astra",
    role: "flagship",
    inputPerM: 8,
    outputPerM: 40,
    cache: { readPerM: 0.4, writePerM: 8 },
    batchDiscount: 0.5,
    sourceUrl: OPENAI_URL,
    checked: CHECKED,
    notes: "Short-context rate (up to 272K input tokens).",
  },
  {
    id: "openai-gpt-6-2-sol",
    provider: "openai",
    name: "GPT-6.2 Sol",
    role: "mid",
    inputPerM: 2,
    outputPerM: 10,
    cache: { readPerM: 0.1, writePerM: 2 },
    batchDiscount: 0.5,
    sourceUrl: OPENAI_URL,
    checked: CHECKED,
  },
  {
    id: "openai-gpt-6-1-terra",
    provider: "openai",
    name: "GPT-6.1 Terra",
    role: "mid",
    inputPerM: 1,
    outputPerM: 5,
    cache: { readPerM: 0.05, writePerM: 1 },
    batchDiscount: 0.5,
    sourceUrl: OPENAI_URL,
    checked: CHECKED,
  },
  {
    id: "openai-gpt-6-luna",
    provider: "openai",
    name: "GPT-6 Luna",
    role: "small",
    inputPerM: 0.1,
    outputPerM: 0.5,
    cache: { readPerM: 0.01, writePerM: 0.1 },
    batchDiscount: 0.5,
    sourceUrl: OPENAI_URL,
    checked: CHECKED,
  },

  // Google
  {
    id: "google-gemini-3-1-pro",
    provider: "google",
    name: "Gemini 3.1 Pro Preview",
    role: "flagship",
    inputPerM: 2,
    outputPerM: 12,
    cache: { readPerM: 0.2, writePerM: 2, storagePerMPerHour: 4.5 },
    batchDiscount: 0.5,
    sourceUrl: GOOGLE_URL,
    checked: CHECKED,
    notes: "Rates for prompts up to 200K tokens ($4 in / $18 out above).",
  },
  {
    id: "google-gemini-3-5-flash",
    provider: "google",
    name: "Gemini 3.5 Flash",
    role: "mid",
    inputPerM: 1.5,
    outputPerM: 9,
    cache: { readPerM: 0.15, writePerM: 1.5, storagePerMPerHour: 1 },
    batchDiscount: 0.5,
    sourceUrl: GOOGLE_URL,
    checked: CHECKED,
  },
  {
    id: "google-gemini-3-flash",
    provider: "google",
    name: "Gemini 3 Flash Preview",
    role: "mid",
    inputPerM: 0.5,
    outputPerM: 3,
    cache: { readPerM: 0.05, writePerM: 0.5, storagePerMPerHour: 1 },
    batchDiscount: 0.5,
    sourceUrl: GOOGLE_URL,
    checked: CHECKED,
    notes: "Text input price.",
  },
  {
    id: "google-gemini-3-1-flash-lite",
    provider: "google",
    name: "Gemini 3.1 Flash-Lite",
    role: "small",
    inputPerM: 0.25,
    outputPerM: 1.5,
    cache: { readPerM: 0.025, writePerM: 0.25, storagePerMPerHour: 1 },
    batchDiscount: 0.5,
    sourceUrl: GOOGLE_URL,
    checked: CHECKED,
    notes: "Text input price.",
  },

  // Mistral
  {
    id: "mistral-large-4",
    provider: "mistral",
    name: "Mistral Large 4",
    role: "flagship",
    inputPerM: 0.7,
    outputPerM: 2.1,
    cache: { readPerM: 0.07, writePerM: 0.7 },
    batchDiscount: null,
    sourceUrl: MISTRAL_URL,
    checked: CHECKED,
  },
  {
    id: "mistral-small-4",
    provider: "mistral",
    name: "Mistral Small 4",
    role: "mid",
    inputPerM: 0.15,
    outputPerM: 0.6,
    cache: null,
    batchDiscount: null,
    sourceUrl: MISTRAL_URL,
    checked: CHECKED,
  },
  {
    id: "mistral-ministral-3-3b",
    provider: "mistral",
    name: "Ministral 3 (3B)",
    role: "small",
    inputPerM: 0.1,
    outputPerM: 0.1,
    cache: null,
    batchDiscount: null,
    sourceUrl: MISTRAL_URL,
    checked: CHECKED,
  },

  // DeepSeek
  {
    id: "deepseek-v4-pro",
    provider: "deepseek",
    name: "DeepSeek V4 Pro",
    role: "flagship",
    inputPerM: 1.32,
    outputPerM: 3.96,
    cache: { readPerM: 0.044, writePerM: 1.32 },
    batchDiscount: null,
    sourceUrl: DEEPSEEK_URL,
    checked: CHECKED,
    notes: "Peak-hours price; off-peak is half.",
  },
  {
    id: "deepseek-v4-1-flash",
    provider: "deepseek",
    name: "DeepSeek V4.1 Flash",
    role: "small",
    inputPerM: 0.3,
    outputPerM: 1.2,
    cache: { readPerM: 0.006, writePerM: 0.3 },
    batchDiscount: null,
    sourceUrl: DEEPSEEK_URL,
    checked: CHECKED,
    notes: "Peak-hours price; off-peak is half. DeepSeek lists only two models, so this one fills the mid and smallest roles.",
  },

  // Open-weight models on a hosted provider
  {
    id: "together-kimi-k3",
    provider: "together",
    name: "Kimi K3 (Together AI)",
    role: "flagship",
    inputPerM: 3,
    outputPerM: 15,
    cache: { readPerM: 0.3, writePerM: 3 },
    batchDiscount: null,
    sourceUrl: TOGETHER_URL,
    checked: CHECKED,
  },
  {
    id: "together-deepseek-v4-1-flash-1214",
    provider: "together",
    name: "DeepSeek V4.1 Flash 1214 (Together AI)",
    role: "mid",
    inputPerM: 0.24,
    outputPerM: 0.96,
    cache: { readPerM: 0.0048, writePerM: 0.24 },
    batchDiscount: null,
    sourceUrl: TOGETHER_URL,
    checked: CHECKED,
  },
  {
    id: "together-qwen3-5-9b",
    provider: "together",
    name: "Qwen3.5 9B (Together AI)",
    role: "small",
    inputPerM: 0.17,
    outputPerM: 0.25,
    cache: null,
    batchDiscount: null,
    sourceUrl: TOGETHER_URL,
    checked: CHECKED,
  },
];

export function getModel(id: string): ModelPricing | undefined {
  return MODELS.find((m) => m.id === id);
}

export function modelsByProvider(provider: ProviderId): ModelPricing[] {
  return MODELS.filter((m) => m.provider === provider);
}
