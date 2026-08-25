export interface ChatSiteAdapter {
  id: string;
  hostnames: readonly string[];
  matches: readonly string[];
  resolveBubbleSelector(root: Document): Promise<string>;
}
