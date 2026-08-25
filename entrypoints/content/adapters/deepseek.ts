import type { ChatSiteAdapter } from './types';

export const DEEPSEEK_ADAPTER: ChatSiteAdapter = {
  id: 'deepseek',
  hostnames: ['chat.deepseek.com'],
  matches: ['https://chat.deepseek.com/*'],
  async resolveBubbleSelector() {
    return '.ds-message:not(:has(.ds-assistant-message-main-content)) > :only-child';
  },
};
