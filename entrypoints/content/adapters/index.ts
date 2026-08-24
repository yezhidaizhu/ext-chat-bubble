import { CHATGPT_ADAPTER } from './chatgpt';
import { DEEPSEEK_ADAPTER } from './deepseek';

export type { ChatSiteAdapter } from './types';

const CHAT_SITE_ADAPTERS = [CHATGPT_ADAPTER, DEEPSEEK_ADAPTER];

export const CHAT_SITE_MATCHES = CHAT_SITE_ADAPTERS.flatMap((adapter) => adapter.matches);

export function getChatSiteAdapter(hostname: string) {
  return CHAT_SITE_ADAPTERS.find((adapter) => adapter.hostnames.includes(hostname)) ?? null;
}
