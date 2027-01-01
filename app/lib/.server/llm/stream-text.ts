import { streamText as _streamText, type LanguageModel } from 'ai';
import { getAPIKey } from '~/lib/.server/llm/api-key';
import { getAnthropicModel } from '~/lib/.server/llm/model';
import { createScopedLogger } from '~/utils/logger';
import { MAX_RESPONSE_SEGMENTS, MAX_TOKENS } from './constants';
import { CONTINUE_PROMPT, getSystemPrompt } from './prompts';

const logger = createScopedLogger('streamText');

export interface Message {
  role: 'user' | 'assistant';
  content: string;
}

export type Messages = Message[];

export function streamText(messages: Messages, env: Env): ReadableStream<Uint8Array> {
  return streamModelText(getAnthropicModel(getAPIKey(env)), messages);
}

/**
 * Streams the plain text of the response. If the response hits the token limit, the model is asked to continue
 * and its next response is appended to the same stream. Any failure errors the stream.
 */
export function streamModelText(model: LanguageModel, messages: Messages): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  const abortController = new AbortController();
  const segments = generateSegments(model, messages, abortController.signal);

  return new ReadableStream<Uint8Array>({
    async pull(controller) {
      try {
        const { done, value } = await segments.next();

        if (done) {
          controller.close();
        } else {
          controller.enqueue(encoder.encode(value));
        }
      } catch (error) {
        // API errors also hold the whole conversation, which must not end up in the logs
        logger.error(error instanceof Error ? `${error.name}: ${error.message}` : 'Unknown error');

        // the original error can contain internal details so it must not reach the client
        controller.error(new Error('Failed to generate a response'));
      }
    },
    cancel() {
      abortController.abort();
    },
  });
}

async function* generateSegments(model: LanguageModel, messages: Messages, abortSignal: AbortSignal) {
  // stopping a response before its first text leaves an empty message behind, which the API rejects
  const history = messages
    .filter(({ content }) => content.trim() !== '')
    .map(({ role, content }): Message => ({ role, content }));

  for (let segment = 1; segment <= MAX_RESPONSE_SEGMENTS; segment++) {
    const result = _streamText({
      model,
      system: getSystemPrompt(),
      maxOutputTokens: MAX_TOKENS,
      messages: history,
      abortSignal,

      // errors are handled below through the stream
      onError: () => undefined,
    });

    let text = '';

    for await (const part of result.fullStream) {
      if (part.type === 'error') {
        throw part.error;
      }

      if (part.type === 'abort') {
        return;
      }

      if (part.type === 'text-delta' && part.text !== '') {
        text += part.text;
        yield part.text;
      }
    }

    const finishReason = await result.finishReason;

    if (finishReason === 'content-filter') {
      throw new Error('The model declined to respond');
    }

    if (finishReason !== 'length') {
      return;
    }

    if (text.trim() === '') {
      throw new Error('Reached max token limit before any text was generated');
    }

    logger.debug(`Reached max token limit (${MAX_TOKENS}): ${MAX_RESPONSE_SEGMENTS - segment} segments left`);

    history.push({ role: 'assistant', content: text }, { role: 'user', content: CONTINUE_PROMPT });
  }

  throw new Error('Cannot continue message: Maximum segments reached');
}
