// this is also the shape of the messages persisted in IndexedDB so it has to remain backwards compatible
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}
