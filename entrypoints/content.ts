import { browser } from 'wxt/browser';
import {
  DEFAULT_SETTINGS,
  normalizeSettings,
  SETTINGS_STORAGE_KEY,
  SIGNATURE_SKIN,
  type BubbleSettings,
} from '@/utils/bubble-theme';
import { CHATGPT_ADAPTER, type ChatSiteAdapter } from '@/utils/site-adapters';

const STYLE_ID = 'chat-bubble-theme-style';
const ENABLED_ATTRIBUTE = 'data-chat-bubble-enabled';
const BUBBLE_ATTRIBUTE = 'data-chat-bubble-role';

function findBubble(message: Element, adapter: ChatSiteAdapter): HTMLElement | null {
  for (const selector of adapter.bubbleSelectors) {
    const candidate = message.querySelector(selector);
    if (candidate instanceof HTMLElement) return candidate;
  }
  return null;
}

function markUserBubbles(adapter: ChatSiteAdapter) {
  const roleMessages = document.querySelectorAll(adapter.userMessageSelectors.join(','));
  const messages = roleMessages.length
    ? Array.from(roleMessages)
    : Array.from(document.querySelectorAll(adapter.userTurnSelector)).map(
        (turn) => turn.querySelector(adapter.messageInTurnSelector) ?? turn,
      );
  const currentBubbles = new Set(
    messages.map((message) => findBubble(message, adapter)).filter((bubble) => bubble !== null),
  );

  document.querySelectorAll(`[${BUBBLE_ATTRIBUTE}="user"]`).forEach((bubble) => {
    if (!currentBubbles.has(bubble as HTMLElement)) bubble.removeAttribute(BUBBLE_ATTRIBUTE);
  });
  currentBubbles.forEach((bubble) => bubble.setAttribute(BUBBLE_ATTRIBUTE, 'user'));
}

function signatureCss() {
  const root = `html[${ENABLED_ATTRIBUTE}="true"]`;
  const bubble = `[${BUBBLE_ATTRIBUTE}="user"]`;
  const selector = `${root} ${bubble}`;

  return `
${selector} {
  --sorbet-fold-surface: ${SIGNATURE_SKIN.surface};
  --sorbet-fold-ink: ${SIGNATURE_SKIN.text};
  position: relative !important;
  overflow: visible !important;
  isolation: isolate;
  max-width: min(var(--user-chat-width, 70%), 42rem) !important;
  padding: 13px 18px 14px !important;
  border: 1.5px solid ${SIGNATURE_SKIN.border} !important;
  border-radius: 20px 20px 6px 20px !important;
  outline: none !important;
  color: var(--sorbet-fold-ink) !important;
  background: var(--sorbet-fold-surface) !important;
  box-shadow: none !important;
}

${selector} :where(p, span, a, code) {
  color: inherit !important;
}

${selector} a {
  text-decoration-color: ${SIGNATURE_SKIN.border} !important;
  text-decoration-thickness: 2px !important;
  text-underline-offset: 3px !important;
}

@media (max-width: 640px) {
  ${selector} {
    max-width: calc(100% - 28px) !important;
    padding: 12px 16px 13px !important;
  }
}
`;
}

function applySettings(settings: BubbleSettings) {
  document.documentElement.setAttribute(ENABLED_ATTRIBUTE, String(settings.enabled));
  document.documentElement.removeAttribute('data-chat-bubble-shape');

  let style = document.getElementById(STYLE_ID) as HTMLStyleElement | null;
  if (!style) {
    style = document.createElement('style');
    style.id = STYLE_ID;
    document.documentElement.append(style);
  }
  style.textContent = signatureCss();
  markUserBubbles(CHATGPT_ADAPTER);
}

export default defineContentScript({
  matches: ['https://chatgpt.com/*', 'https://chat.openai.com/*'],
  runAt: 'document_idle',
  async main() {
    const stored = await browser.storage.local.get(SETTINGS_STORAGE_KEY);
    applySettings(normalizeSettings(stored[SETTINGS_STORAGE_KEY] ?? DEFAULT_SETTINGS));

    let markingScheduled = false;
    const observer = new MutationObserver(() => {
      if (markingScheduled) return;
      markingScheduled = true;
      queueMicrotask(() => {
        markUserBubbles(CHATGPT_ADAPTER);
        markingScheduled = false;
      });
    });
    observer.observe(document.body, { childList: true, subtree: true });

    browser.storage.onChanged.addListener((changes, areaName) => {
      const change = changes[SETTINGS_STORAGE_KEY];
      if (areaName === 'local' && change) applySettings(normalizeSettings(change.newValue));
    });
  },
});
