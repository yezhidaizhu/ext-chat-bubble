export interface ChatSiteAdapter {
  id: string;
  userMessageSelectors: readonly string[];
  userTurnSelector: string;
  messageInTurnSelector: string;
  bubbleSelectors: readonly string[];
}

export const CHATGPT_ADAPTER: ChatSiteAdapter = {
  id: 'chatgpt',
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
