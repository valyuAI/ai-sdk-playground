// Models offered in the playground, grouped by provider for the selector.
// The chat route only accepts IDs from this list.
export const MODELS_BY_PROVIDER = {
  deepseek: [
    { id: "deepseek/deepseek-v4.1-flash-1214", name: "DeepSeek V4.1 Flash" },
  ],
  openai: [
    { id: "openai/gpt-6-luna", name: "GPT-6 Luna" },
  ],
  anthropic: [
    { id: "anthropic/claude-haiku-5.5", name: "Claude Haiku 5.5" },
  ],
  google: [
    { id: "google/gemini-3.5-flash-lite", name: "Gemini 3.5 Flash Lite" },
  ],
  alibaba: [
    { id: "alibaba/qwen3.8-flash", name: "Qwen 3.8 Flash" },
  ],
  zai: [
    { id: "zai/glm-5.3-flash", name: "GLM 5.3 Flash" },
  ],
  minimax: [
    { id: "minimax/minimax-m3.1-flash", name: "MiniMax M3.1 Flash" },
  ],
} as const;

export const PROVIDER_NAMES: Record<string, string> = {
  deepseek: "DeepSeek",
  openai: "OpenAI",
  anthropic: "Anthropic",
  google: "Google",
  alibaba: "Alibaba",
  zai: "Z.ai",
  minimax: "MiniMax",
};

export const ALL_MODELS = Object.entries(MODELS_BY_PROVIDER).flatMap(([provider, models]) =>
  models.map((m) => ({ ...m, provider }))
);

export const DEFAULT_MODEL = "deepseek/deepseek-v4.1-flash-1214";

export function resolveModel(model: unknown): string {
  return ALL_MODELS.some((m) => m.id === model) ? (model as string) : DEFAULT_MODEL;
}
