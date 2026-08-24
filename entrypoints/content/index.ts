import { browser } from 'wxt/browser';
import {
  DEFAULT_SETTINGS,
  normalizeSettings,
  SETTINGS_STORAGE_KEY,
} from '@/utils/bubble-settings';
import { CHAT_SITE_MATCHES, getChatSiteAdapter } from './adapters';
import { observeUserBubbles } from './bubble-marker';
import { applySkin } from './skin-controller';

export default defineContentScript({
  matches: CHAT_SITE_MATCHES,
  runAt: 'document_idle',
  async main() {
    const adapter = getChatSiteAdapter(window.location.hostname);
    if (!adapter) return;

    const stored = await browser.storage.local.get(SETTINGS_STORAGE_KEY);
    applySkin(normalizeSettings(stored[SETTINGS_STORAGE_KEY] ?? DEFAULT_SETTINGS), adapter);
    observeUserBubbles(adapter);

    browser.storage.onChanged.addListener((changes, areaName) => {
      const change = changes[SETTINGS_STORAGE_KEY];
      if (areaName === 'local' && change) {
        applySkin(normalizeSettings(change.newValue), adapter);
      }
    });
  },
});
