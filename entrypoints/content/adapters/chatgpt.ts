import type { ChatSiteAdapter } from './types';

export const CHATGPT_ADAPTER: ChatSiteAdapter = {
  id: 'chatgpt',
  hostnames: ['chatgpt.com', 'chat.openai.com'],
  matches: ['https://chatgpt.com/*', 'https://chat.openai.com/*'],
  async resolveBubbleSelector() {
    return '[data-message-author-role="user"] :is(.user-message-bubble-color, [class*="bg-token-message-surface"])';
  },
};
