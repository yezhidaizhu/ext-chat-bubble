import bobaFrame from '@/assets/skins/boba-frame.webp?inline';
import type { BubbleSkin } from './types';

const SURFACE = '#EDF8EA';
const TEXT = '#4B3328';
const BORDER = '#9B714F';
const ACCENT = '#C58B5D';
const FRAME_IMAGE = `url("${bobaFrame}")`;

export const BOBA_SKIN: BubbleSkin = {
  id: 'boba',
  name: 'Boba',
  edition: '01',
  palette: [SURFACE, BORDER, ACCENT, TEXT],
  previewCss: `
[data-bubble-skin-preview="boba"] {
  box-sizing: border-box;
  min-width: 150px;
  padding: 4px 10px 4px;
  border-style: solid;
  border-width: 10px 16px 26px 24px;
  border-color: transparent;
  border-image-source: ${FRAME_IMAGE};
  border-image-slice: 32 72 110 110;
  border-image-repeat: stretch;
  color: ${TEXT};
  background: ${SURFACE};
  box-shadow: none;
  font-size: 13px;
  font-weight: 540;
  line-height: 1.55;
}
`,
  createContentCss({ enabledSelector, bubbleSelector }) {
    const selector = `${enabledSelector} ${bubbleSelector}`;

    return `
${selector} {
  position: relative !important;
  overflow: visible !important;
  isolation: isolate;
  box-sizing: border-box !important;
  min-width: 9rem !important;
  max-width: min(var(--user-chat-width, 70%), 42rem) !important;
  padding: 4px 11px 4px !important;
  border-style: solid !important;
  border-width: 10px 16px 26px 24px !important;
  border-color: transparent !important;
  border-image-source: ${FRAME_IMAGE} !important;
  border-image-slice: 32 72 110 110 !important;
  border-image-repeat: stretch !important;
  border-radius: 0 !important;
  outline: none !important;
  color: ${TEXT} !important;
  background: ${SURFACE} !important;
  box-shadow: none !important;
  line-height: 1.55 !important;
}

${selector} :where(p, span, a, code) {
  color: inherit !important;
}

${selector} a {
  text-decoration-color: ${ACCENT} !important;
  text-decoration-thickness: 2px !important;
  text-underline-offset: 3px !important;
}

@media (max-width: 640px) {
  ${selector} {
    max-width: calc(100% - 20px) !important;
    border-width: 9px 14px 22px 20px !important;
  }
}
`;
  },
};
