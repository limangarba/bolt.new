import type { UIMessage } from 'ai';
import type { Message } from '~/types/message';

export function toUIMessage({ id, role, content }: Message): UIMessage {
  return { id, role, parts: [{ type: 'text', text: content }] };
}

export function fromUIMessage({ id, role, parts }: UIMessage): Message {
  return {
    id,
    role: role === 'user' ? 'user' : 'assistant',
    content: parts.map((part) => (part.type === 'text' ? part.text : '')).join(''),
  };
}
