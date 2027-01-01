import { streamText as _streamText } from 'ai';
import { getAPIKey } from '~/lib/.server/llm/api-key';
import { getAnthropicModel } from '~/lib/.server/llm/model';
import { createScopedLogger } from '~/utils/logger';
import { MAX_RESPONSE_SEGMENTS, MAX_TOKENS } from './constants';
import { CONTINUE_PROMPT, getSystemPrompt } from './prompts';

const logger = createScopedLogger('LLM');

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export type Messages = Message[];

type Model = Parameters<typeof _streamText>[0]['model'];

/**
 * Streams the response as plain text. A response that hits the token limit is continued
 * in a new request, up to `MAX_RESPONSE_SEGMENTS` requests in total.
 */
export function streamText(messages: Messages, env: Env) {
  return createTextStream(getAnthropicModel(getAPIKey(env)), messages);
}

export function createTextStream(model: Model, messages: Messages): ReadableStream<Uint8Array> {
  const abortController = new AbortController();
  const encoder = new TextEncoder();
  const text = generateText(model, messages, abortController.signal);

  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        const { value, done } = await text.next();

        if (done) {
          controller.close();
        } else {
          controller.enqueue(encoder.encode(value));
        }
      } catch (error) {
        if (abortController.signal.aborted) {
          return;
        }

        logger.error(error);

        // the client only needs to know that the request failed, details stay on the server
        controller.error(new Error('Failed to generate a response'));
      }
    },
    cancel() {
      // stop generating (and paying for) tokens once the client is gone
      abortController.abort();
    },
  });
}

async function* generateText(model: Model, messages: Messages, abortSignal: AbortSignal): AsyncGenerator<string> {
  const history = [...messages];

  for (let segment = 1; segment <= MAX_RESPONSE_SEGMENTS; segment++) {
    const result = _streamText({
      model,
      system: getSystemPrompt(),
      maxOutputTokens: MAX_TOKENS,
      messages: history,
      abortSignal,

      // errors are handled through the `error` parts below
      onError: () => undefined,
    });

    let content = '';
    let finishReason: string | undefined;

    for await (const part of result.fullStream) {
      if (part.type === 'text-delta') {
        content += part.text;
        yield part.text;
      } else if (part.type === 'error') {
        throw part.error;
      } else if (part.type === 'finish') {
        finishReason = part.finishReason;
      }
    }

    if (finishReason === 'content-filter') {
      throw new Error('The model refused the request');
    }

    if (finishReason !== 'length') {
      return;
    }

    if (content.trim() === '') {
      throw new Error('Reached max token limit before any text was generated');
    }

    logger.debug(`Reached max token limit (${MAX_TOKENS}) in segment ${segment} of ${MAX_RESPONSE_SEGMENTS}`);

    history.push({ role: 'assistant', content }, { role: 'user', content: CONTINUE_PROMPT });
  }

  throw new Error('Cannot continue message: Maximum segments reached');
}
