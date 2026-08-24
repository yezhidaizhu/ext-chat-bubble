import { BUBBLE_ATTRIBUTE, userBubbleSelector } from './constants';
import type { ChatSiteAdapter } from './adapters';

function findBubble(message: Element, adapter: ChatSiteAdapter): HTMLElement | null {
  for (const selector of adapter.bubbleSelectors) {
    const candidate = message.querySelector(selector);
    if (candidate instanceof HTMLElement) return candidate;
  }
  return null;
}

export function markUserBubbles(adapter: ChatSiteAdapter) {
  const roleMessages = document.querySelectorAll(adapter.userMessageSelectors.join(','));
  const messages = roleMessages.length
    ? Array.from(roleMessages)
    : Array.from(document.querySelectorAll(adapter.userTurnSelector)).map(
        (turn) => turn.querySelector(adapter.messageInTurnSelector) ?? turn,
      );
  const currentBubbles = new Set(
    messages.map((message) => findBubble(message, adapter)).filter((bubble) => bubble !== null),
  );

  document.querySelectorAll(userBubbleSelector).forEach((bubble) => {
    if (!currentBubbles.has(bubble as HTMLElement)) bubble.removeAttribute(BUBBLE_ATTRIBUTE);
  });
  currentBubbles.forEach((bubble) => bubble.setAttribute(BUBBLE_ATTRIBUTE, 'user'));
}

export function observeUserBubbles(adapter: ChatSiteAdapter) {
  let markingScheduled = false;
  const observer = new MutationObserver(() => {
    if (markingScheduled) return;
    markingScheduled = true;
    queueMicrotask(() => {
      markUserBubbles(adapter);
      markingScheduled = false;
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });
  return observer;
}
