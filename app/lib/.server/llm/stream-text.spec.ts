import { createAnthropic } from '@ai-sdk/anthropic';
import { describe, expect, it, vi } from 'vitest';
import { CONTINUE_PROMPT } from './prompts';
import { streamModelText, type Messages } from './stream-text';

const userMessage = { role: 'user' as const, content: 'hi' };

function sse(text: string, stopReason: string) {
  const events = [
    {
      type: 'message_start',
      message: {
        id: 'msg_1',
        type: 'message',
        role: 'assistant',
        model: 'claude-opus-5-6',
        content: [],
        stop_reason: null,
        stop_sequence: null,
        usage: { input_tokens: 1, output_tokens: 1 },
      },
    },
    { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } },
    ...(text ? [{ type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text } }] : []),
    { type: 'content_block_stop', index: 0 },
    { type: 'message_delta', delta: { stop_reason: stopReason, stop_sequence: null }, usage: { output_tokens: 1 } },
    { type: 'message_stop' },
  ];

  return new Response(events.map((event) => `event: ${event.type}\ndata: ${JSON.stringify(event)}\n\n`).join(''), {
    headers: { 'Content-Type': 'text/event-stream' },
  });
}

function run(responses: Response[], messages: Messages = [userMessage]) {
  const fetch = vi.fn(async (_url: unknown, _init?: RequestInit) => responses.shift()!);
  const model = createAnthropic({ apiKey: 'test', baseURL: 'http://localhost/v1', fetch: fetch as any })(
    'claude-opus-5-6',
  );

  return {
    text: new Response(streamModelText(model, messages)).text(),
    body: (call: number) => JSON.parse(fetch.mock.calls[call][1]!.body as string),
    headers: (call: number) => new Headers(fetch.mock.calls[call][1]!.headers),
    fetch,
  };
}

describe('streamModelText', () => {
  it('sends a request that Claude Opus 5.6 accepts', async () => {
    const { text, body, headers } = run([sse('Hello é', 'end_turn')]);

    expect(await text).toBe('Hello é');
    expect(body(0)).toMatchObject({ model: 'claude-opus-5-6', max_tokens: 128_000, stream: true });

    // thinking can't be turned off for this model
    expect(body(0).thinking?.type ?? 'adaptive').toBe('adaptive');

    for (const key of ['temperature', 'top_p', 'top_k', 'tool_choice']) {
      expect(body(0)).not.toHaveProperty(key);
    }

    expect(headers(0).get('anthropic-beta') ?? '').not.toContain('max-tokens-3-5-sonnet');
  });

  it('continues a response that hits the token limit', async () => {
    const { text, body } = run([sse('first ', 'max_tokens'), sse('second', 'end_turn')]);

    expect(await text).toBe('first second');
    expect(body(1).messages).toHaveLength(3);
    expect(JSON.stringify(body(1).messages[2])).toContain(JSON.stringify(CONTINUE_PROMPT).slice(1, -1));
  });

  it('drops empty messages left behind by stopped responses', async () => {
    const { text, body } = run([sse('ok', 'end_turn')], [userMessage, { role: 'assistant', content: '' }, userMessage]);

    await text;
    expect(body(0).messages.every(({ role }: { role: string }) => role === 'user')).toBe(true);
  });

  it.each([
    ['refusals', () => [sse('', 'refusal')]],
    ['too many segments', () => [sse('a', 'max_tokens'), sse('b', 'max_tokens')]],
    ['a limit reached before any text', () => [sse('', 'max_tokens')]],
    ['API errors', () => [new Response('{"error":{"message":"secret detail"}}', { status: 400 })]],
  ])('errors the stream without internal details on %s', async (_name, responses) => {
    await expect(run(responses()).text).rejects.toThrow('Failed to generate a response');
  });

  it('aborts the model request when the client disconnects', async () => {
    const fetch = vi.fn((_url: unknown, _init?: RequestInit) => new Promise<Response>(() => undefined));
    const model = createAnthropic({ apiKey: 'test', fetch: fetch as any })('claude-opus-5-6');
    const reader = streamModelText(model, [userMessage]).getReader();

    reader.read();
    await vi.waitFor(() => expect(fetch).toHaveBeenCalled());
    await reader.cancel();

    expect(fetch.mock.calls[0][1]!.signal!.aborted).toBe(true);
  });
});
