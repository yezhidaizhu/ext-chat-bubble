export interface ChatSiteAdapter {
  id: string;
  hostnames: readonly string[];
  matches: readonly string[];
  userMessageSelectors: readonly string[];
  userTurnSelector: string;
  messageInTurnSelector: string;
  bubbleSelectors: readonly string[];
}
