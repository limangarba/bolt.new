import { MockLanguageModelV3, simulateReadableStream } from 'ai/test';
import { describe, expect, it, vi } from 'vitest';
import { MAX_TOKENS } from './constants';
import { CONTINUE_PROMPT } from './prompts';
import { createTextStream } from './stream-text';

type StreamResult = Awaited<ReturnType<MockLanguageModelV3['doStream']>>;
type StreamPart = StreamResult['stream'] extends ReadableStream<infer T> ? T : never;
type FinishReason = Extract<StreamPart, { type: 'finish' }>['finishReason']['unified'];

const userMessage = { role: 'user' as const, content: 'hi' };

function response(chunks: string[], unified: FinishReason): StreamResult {
  const parts: StreamPart[] = [
    { type: 'stream-start', warnings: [] },
    { type: 'reasoning-start', id: 'r' },
    { type: 'reasoning-delta', id: 'r', delta: 'hidden reasoning' },
    { type: 'reasoning-end', id: 'r' },
    { type: 'text-start', id: 't' },
    ...chunks.map((delta): StreamPart => ({ type: 'text-delta', id: 't', delta })),
    { type: 'text-end', id: 't' },
    {
      type: 'finish',
      finishReason: { unified, raw: undefined },
      usage: {
        inputTokens: { total: 1, noCache: 1, cacheRead: 0, cacheWrite: 0 },
        outputTokens: { total: 1, text: 1, reasoning: 0 },
      },
    },
  ];

  return { stream: simulateReadableStream({ chunks: parts }) };
}

describe('createTextStream', () => {
  it('streams only the text and uses the configured token limit', async () => {
    const model = new MockLanguageModelV3({ doStream: [response(['Hello', ' world'], 'stop')] });

    expect(await new Response(createTextStream(model, [userMessage])).text()).toBe('Hello world');
    expect(model.doStreamCalls).toHaveLength(1);
    expect(model.doStreamCalls[0].maxOutputTokens).toBe(MAX_TOKENS);
  });

  it('continues a response that hits the token limit', async () => {
    const model = new MockLanguageModelV3({ doStream: [response(['one '], 'length'), response(['two'], 'stop')] });

    expect(await new Response(createTextStream(model, [userMessage])).text()).toBe('one two');

    const prompt = model.doStreamCalls[1].prompt;

    expect(prompt.at(-2)).toMatchObject({ role: 'assistant', content: [{ type: 'text', text: 'one ' }] });
    expect(prompt.at(-1)).toMatchObject({ role: 'user', content: [{ type: 'text', text: CONTINUE_PROMPT }] });
  });

  it.each([
    ['the segment limit is reached', [response(['a'], 'length'), response(['b'], 'length')]],
    ['the limit is hit before any text', [response([], 'length')]],
    ['the model refuses', [response([], 'content-filter')]],
  ])('fails when %s', async (_name, doStream) => {
    const model = new MockLanguageModelV3({ doStream });

    await expect(new Response(createTextStream(model, [userMessage])).text()).rejects.toThrow(
      'Failed to generate a response',
    );
  });

  it('does not expose API error details', async () => {
    const model = new MockLanguageModelV3({
      doStream: async () => {
        throw new Error('secret detail');
      },
    });

    await expect(new Response(createTextStream(model, [userMessage])).text()).rejects.toThrow(
      /^Failed to generate a response$/,
    );
  });

  it('aborts the model request when the client disconnects', async () => {
    const model = new MockLanguageModelV3({
      doStream: async () => ({
        stream: simulateReadableStream({
          chunks: [
            { type: 'text-start', id: 't' },
            { type: 'text-delta', id: 't', delta: 'a' },
            { type: 'text-delta', id: 't', delta: 'b' },
          ] satisfies StreamPart[],
          chunkDelayInMs: 20,
        }),
      }),
    });
    const reader = createTextStream(model, [userMessage]).getReader();

    await reader.read();
    await reader.cancel();
    await vi.waitFor(() => expect(model.doStreamCalls[0].abortSignal?.aborted).toBe(true));
  });
});
