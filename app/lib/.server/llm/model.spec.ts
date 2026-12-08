import { afterEach, describe, expect, it } from 'vitest';
import { DEFAULT_ANTHROPIC_MODEL, getModel, resolveLLMConfig } from './model';

const VARS = [
  'LLM_PROVIDER',
  'LOCAL_LLM_BASE_URL',
  'LOCAL_LLM_MODEL',
  'LOCAL_LLM_API_KEY',
  'ANTHROPIC_MODEL',
  'ANTHROPIC_API_KEY',
] as const;

describe('resolveLLMConfig', () => {
  afterEach(() => {
    for (const name of VARS) {
      delete process.env[name];
    }
  });

  it('defaults to Anthropic', () => {
    const config = resolveLLMConfig({ ANTHROPIC_API_KEY: 'sk-test' });

    expect(config).toEqual({ provider: 'anthropic', model: DEFAULT_ANTHROPIC_MODEL, apiKey: 'sk-test' });
  });

  it('uses Ollama defaults', () => {
    const config = resolveLLMConfig({ LLM_PROVIDER: 'ollama' });

    expect(config).toMatchObject({ provider: 'ollama', baseURL: 'http://localhost:11434/v1', model: 'qwen3:8b' });
  });

  it('uses OpenJarvis defaults and overrides', () => {
    const config = resolveLLMConfig({
      LLM_PROVIDER: 'OpenJarvis',
      LOCAL_LLM_BASE_URL: 'http://192.168.1.10:8000/v1/',
      LOCAL_LLM_MODEL: 'qwen3:14b',
      LOCAL_LLM_API_KEY: 'secret',
    });

    expect(config).toEqual({
      provider: 'openjarvis',
      baseURL: 'http://192.168.1.10:8000/v1',
      model: 'qwen3:14b',
      apiKey: 'secret',
    });
  });

  it('gives process.env priority over Cloudflare bindings', () => {
    process.env.LLM_PROVIDER = 'ollama';

    expect(resolveLLMConfig({ LLM_PROVIDER: 'anthropic' }).provider).toBe('ollama');
  });

  it('rejects unknown providers', () => {
    expect(() => resolveLLMConfig({ LLM_PROVIDER: 'foo' })).toThrow(/Unknown LLM_PROVIDER/);
  });

  it('builds a model for every provider', () => {
    expect(getModel(resolveLLMConfig({ ANTHROPIC_API_KEY: 'x' })).provider).toContain('anthropic');
    expect(getModel(resolveLLMConfig({ LLM_PROVIDER: 'openjarvis' })).modelId).toBe('qwen3:8b');
  });
});
