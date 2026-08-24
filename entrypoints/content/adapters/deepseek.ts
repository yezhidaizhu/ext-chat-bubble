import type { ChatSiteAdapter } from './types';

export const DEEPSEEK_ADAPTER: ChatSiteAdapter = {
  id: 'deepseek',
  hostnames: ['chat.deepseek.com'],
  matches: ['https://chat.deepseek.com/*'],
  userMessageSelectors: [
    '[data-message-author-role="user"]',
    '[data-role="user"]',
    '._9663006',
  ],
  userTurnSelector: '._9663006',
  messageInTurnSelector: '.fbb737a4',
  bubbleSelectors: [
    ':scope > .fbb737a4',
    ':scope .fbb737a4',
  ],
};
