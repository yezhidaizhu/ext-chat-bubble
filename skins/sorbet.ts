import type { BubbleSkin } from './types';

const SURFACE = '#FF9B89';
const TEXT = '#20263A';
const BORDER = '#20263A';
const ACCENT = '#FFF4D8';

export const SORBET_SKIN: BubbleSkin = {
  id: 'sorbet',
  name: 'Sorbet',
  edition: '01',
  palette: [SURFACE, ACCENT, TEXT],
  previewCss: `
[data-bubble-skin-preview="sorbet"] {
  padding: 13px 18px 14px;
  border: 1.5px solid ${BORDER};
  border-radius: 20px 20px 6px 20px;
  color: ${TEXT};
  background: ${SURFACE};
  box-shadow: none;
  font-size: 13px;
  font-weight: 560;
  line-height: 1.65;
}
`,
  createContentCss({ enabledSelector, bubbleSelector }) {
    const selector = `${enabledSelector} ${bubbleSelector}`;

    return `
${selector} {
  position: relative !important;
  overflow: visible !important;
  isolation: isolate;
  max-width: min(var(--user-chat-width, 70%), 42rem) !important;
  padding: 13px 18px 14px !important;
  border: 1.5px solid ${BORDER} !important;
  border-radius: 20px 20px 6px 20px !important;
  outline: none !important;
  color: ${TEXT} !important;
  background: ${SURFACE} !important;
  box-shadow: none !important;
}

${selector} :where(p, span, a, code) {
  color: inherit !important;
}

${selector} a {
  text-decoration-color: ${BORDER} !important;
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
  },
};
