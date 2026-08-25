import { browser } from 'wxt/browser';
import {
  DEFAULT_SETTINGS,
  normalizeSettings,
  SETTINGS_STORAGE_KEY,
} from '@/utils/bubble-settings';
import { CHAT_SITE_MATCHES, getChatSiteAdapter } from './adapters';
import { applySkin } from './skin-controller';

export default defineContentScript({
  matches: CHAT_SITE_MATCHES,
  runAt: 'document_idle',
  async main() {
    const adapter = getChatSiteAdapter(window.location.hostname);
    if (!adapter) return;

    const bubbleSelector = await adapter.resolveBubbleSelector(document);
    const stored = await browser.storage.local.get(SETTINGS_STORAGE_KEY);
    applySkin(
      normalizeSettings(stored[SETTINGS_STORAGE_KEY] ?? DEFAULT_SETTINGS),
      adapter,
      bubbleSelector,
    );

    browser.storage.onChanged.addListener((changes, areaName) => {
      const change = changes[SETTINGS_STORAGE_KEY];
      if (areaName === 'local' && change) {
        applySkin(normalizeSettings(change.newValue), adapter, bubbleSelector);
      }
    });
  },
});
