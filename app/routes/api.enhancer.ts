import { type ActionFunctionArgs } from '@remix-run/cloudflare';
import { streamText } from '~/lib/.server/llm/stream-text';
import { stripIndents } from '~/utils/stripIndent';

export async function action(args: ActionFunctionArgs) {
  return enhancerAction(args);
}

async function enhancerAction({ context, request }: ActionFunctionArgs) {
  const body = await request.json<{ message?: unknown } | null>().catch(() => null);
  const message = body?.message;

  if (typeof message !== 'string' || message.trim() === '') {
    throw new Response(null, { status: 400, statusText: 'Bad Request' });
  }

  const stream = streamText(
    [
      {
        role: 'user',
        content: stripIndents`
          I want you to improve the user prompt that is wrapped in \`<original_prompt>\` tags.

          IMPORTANT: Only respond with the improved prompt and nothing else!

          <original_prompt>
            ${message}
          </original_prompt>
        `,
      },
    ],
    context.cloudflare.env,
  );

  return new Response(stream, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
}
