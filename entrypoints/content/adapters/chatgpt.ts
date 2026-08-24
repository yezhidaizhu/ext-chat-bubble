import type { ChatSiteAdapter } from './types';

export const CHATGPT_ADAPTER: ChatSiteAdapter = {
  id: 'chatgpt',
  hostnames: ['chatgpt.com', 'chat.openai.com'],
  matches: ['https://chatgpt.com/*', 'https://chat.openai.com/*'],
  userMessageSelectors: ['[data-message-author-role="user"]'],
  userTurnSelector: '[data-turn="user"]',
  messageInTurnSelector: '[data-message-author-role]',
  bubbleSelectors: [
    ':scope > div > div > .user-message-bubble-color',
    ':scope .user-message-bubble-color',
    ':scope [class~="user-message-bubble-color"]',
    ':scope [class*="bg-token-message-surface"]',
  ],
};
