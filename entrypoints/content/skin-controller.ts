import { ACTIVE_SKIN } from '@/skins';
import type { BubbleSettings } from '@/utils/bubble-settings';
import {
  ENABLED_ATTRIBUTE,
  enabledSelector,
  SKIN_STYLE_ID,
  userBubbleSelector,
} from './constants';
import type { ChatSiteAdapter } from './adapters';
import { markUserBubbles } from './bubble-marker';

export function applySkin(settings: BubbleSettings, adapter: ChatSiteAdapter) {
  document.documentElement.setAttribute(ENABLED_ATTRIBUTE, String(settings.enabled));

  let style = document.getElementById(SKIN_STYLE_ID) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement('style');
    style.id = SKIN_STYLE_ID;
    document.documentElement.append(style);
  }

  style.textContent = ACTIVE_SKIN.createContentCss({
    enabledSelector,
    bubbleSelector: userBubbleSelector,
    siteId: adapter.id,
  });
  markUserBubbles(adapter);
}
