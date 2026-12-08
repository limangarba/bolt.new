import { createAnthropic } from '@ai-sdk/anthropic';
import { createOpenAI } from '@ai-sdk/openai';
import type { LanguageModel } from 'ai';
import { env } from 'node:process';

/**
 * Supported LLM providers.
 *
 * - `anthropic`  (default): Claude via the Anthropic API (needs ANTHROPIC_API_KEY).
 * - `ollama`:     a local model served by Ollama (OpenAI-compatible endpoint).
 * - `openjarvis`: a local model served by OpenJarvis (`jarvis serve`).
 * - `openai-compatible`: any other OpenAI-compatible server (LM Studio, vLLM, llama.cpp...).
 */
export type LLMProvider = 'anthropic' | 'ollama' | 'openjarvis' | 'openai-compatible';

export const DEFAULT_ANTHROPIC_MODEL = 'claude-3-5-sonnet-20240620';

const LOCAL_DEFAULTS: Record<Exclude<LLMProvider, 'anthropic'>, { baseURL: string; model: string }> = {
  ollama: { baseURL: 'http://localhost:11434/v1', model: 'qwen3:8b' },
  openjarvis: { baseURL: 'http://localhost:8000/v1', model: 'qwen3:8b' },
  'openai-compatible': { baseURL: 'http://localhost:8080/v1', model: 'local-model' },
};

export interface LLMConfig {
  provider: LLMProvider;
  model: string;
  baseURL?: string;
  apiKey?: string;
}

type EnvLike = Partial<Record<keyof Env, string | undefined>>;

/**
 * Reads a variable from `process.env` (development) or from the Cloudflare
 * bindings (deployment / local preview).
 */
function readVar(cloudflareEnv: EnvLike | undefined, name: keyof Env): string | undefined {
  const value = env[name] || cloudflareEnv?.[name];
  return value && value.trim() !== '' ? value.trim() : undefined;
}

export function resolveLLMConfig(cloudflareEnv?: EnvLike): LLMConfig {
  const rawProvider = (readVar(cloudflareEnv, 'LLM_PROVIDER') ?? 'anthropic').toLowerCase();

  if (rawProvider === 'anthropic') {
    return {
      provider: 'anthropic',
      model: readVar(cloudflareEnv, 'ANTHROPIC_MODEL') ?? DEFAULT_ANTHROPIC_MODEL,
      apiKey: readVar(cloudflareEnv, 'ANTHROPIC_API_KEY'),
    };
  }

  if (!(rawProvider in LOCAL_DEFAULTS)) {
    throw new Error(
      `Unknown LLM_PROVIDER "${rawProvider}". Expected one of: anthropic, ollama, openjarvis, openai-compatible.`,
    );
  }

  const provider = rawProvider as Exclude<LLMProvider, 'anthropic'>;
  const defaults = LOCAL_DEFAULTS[provider];

  return {
    provider,
    model: readVar(cloudflareEnv, 'LOCAL_LLM_MODEL') ?? defaults.model,
    baseURL: (readVar(cloudflareEnv, 'LOCAL_LLM_BASE_URL') ?? defaults.baseURL).replace(/\/+$/, ''),
    apiKey: readVar(cloudflareEnv, 'LOCAL_LLM_API_KEY'),
  };
}

export function getModel(config: LLMConfig): LanguageModel {
  if (config.provider === 'anthropic') {
    return createAnthropic({ apiKey: config.apiKey })(config.model);
  }

  const openai = createOpenAI({
    baseURL: config.baseURL,

    /**
     * Local servers usually ignore the key, but the SDK requires a value.
     * OpenJarvis validates it only when OPENJARVIS_API_KEY is configured.
     */
    apiKey: config.apiKey ?? 'local',
    compatibility: 'compatible',
  });

  return openai.chat(config.model);
}

/** @deprecated kept for backward compatibility, use `getModel(resolveLLMConfig(env))`. */
export function getAnthropicModel(apiKey: string) {
  return getModel({ provider: 'anthropic', model: DEFAULT_ANTHROPIC_MODEL, apiKey });
}
