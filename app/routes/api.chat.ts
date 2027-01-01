import { type ActionFunctionArgs } from '@remix-run/cloudflare';
import { streamText, type Message, type Messages } from '~/lib/.server/llm/stream-text';

export async function action(args: ActionFunctionArgs) {
  return chatAction(args);
}

async function chatAction({ context, request }: ActionFunctionArgs) {
  const body = await request.json<{ messages?: unknown } | null>().catch(() => null);
  const messages = parseMessages(body?.messages);

  if (!messages) {
    throw new Response(null, { status: 400, statusText: 'Bad Request' });
  }

  return new Response(streamText(messages, context.cloudflare.env), {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}

function parseMessages(value: unknown): Messages | undefined {
  if (!Array.isArray(value) || !value.every(isMessage)) {
    return undefined;
  }

  // the API rejects empty messages, which an aborted response can leave in the history
  const messages = value
    .filter(({ content }) => content.trim() !== '')
    .map(({ role, content }): Message => ({ role, content }));

  return messages.length > 0 ? messages : undefined;
}

function isMessage(value: unknown): value is Message {
  const message = value as Message | null;

  return (message?.role === 'user' || message?.role === 'assistant') && typeof message.content === 'string';
}
