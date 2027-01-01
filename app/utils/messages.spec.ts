import { expect, it } from 'vitest';
import type { Message } from '~/types/message';
import { fromUIMessage, toUIMessage } from './messages';

it('keeps persisted messages unchanged when converting back and forth', () => {
  const message: Message = { id: '1', role: 'assistant', content: 'Hello\n<boltArtifact>' };

  expect(fromUIMessage(toUIMessage(message))).toEqual(message);
});
