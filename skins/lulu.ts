import luluCenter from '@/assets/skins/lulu-center.webp?inline';
import luluFrame from '@/assets/skins/lulu-nine-slice.webp?inline';
import luluSticker from '@/assets/skins/lulu-sticker.webp?inline';
import type { BubbleSkin } from './types';

const SURFACE = '#FFD58F';
const TEXT = '#603716';
const BORDER = '#F28A22';
const ACCENT = '#83C937';
const FRAME_IMAGE = `url("${luluFrame}")`;
const CENTER_IMAGE = `url("${luluCenter}")`;
const STICKER_IMAGE = `url("${luluSticker}")`;

export const LULU_SKIN: BubbleSkin = {
  id: 'lulu',
  name: 'Lulu',
  edition: '01',
  palette: [SURFACE, BORDER, ACCENT, TEXT],
  previewCss: `
[data-bubble-skin-preview="lulu"] {
  position: relative;
  overflow: visible;
  box-sizing: border-box;
  min-width: 160px;
  margin-top: 28px;
  padding: 1px 8px 2px 38px;
  border-style: solid;
  border-width: 18px 22px 22px;
  border-color: transparent;
  border-image-source: ${FRAME_IMAGE};
  border-image-slice: 256;
  border-image-repeat: repeat;
  color: ${TEXT};
  background-color: ${SURFACE};
  background-image: ${CENTER_IMAGE};
  background-repeat: repeat;
  background-size: 64px 64px;
  box-shadow: 0 7px 18px rgb(96 55 22 / 16%);
  font-size: 13px;
  font-weight: 560;
  line-height: 1.55;
}

[data-bubble-skin-preview="lulu"]::before {
  content: "";
  position: absolute;
  z-index: 2;
  top: -64px;
  left: -58px;
  width: 256px;
  height: 208px;
  pointer-events: none;
  background-image: ${STICKER_IMAGE};
  background-repeat: no-repeat;
  background-size: 256px 208px;
  transform: scale(0.38);
  transform-origin: top left;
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
  min-width: 11rem !important;
  max-width: min(var(--user-chat-width, 70%), 42rem) !important;
  padding: 1px 9px 2px 38px !important;
  border-style: solid !important;
  border-width: 18px 22px 22px !important;
  border-color: transparent !important;
  border-image-source: ${FRAME_IMAGE} !important;
  border-image-slice: 256 !important;
  border-image-repeat: repeat !important;
  border-radius: 0 !important;
  outline: none !important;
  color: ${TEXT} !important;
  background-color: ${SURFACE} !important;
  background-image: ${CENTER_IMAGE} !important;
  background-repeat: repeat !important;
  background-size: 64px 64px !important;
  box-shadow: 0 7px 18px rgb(96 55 22 / 16%) !important;
  line-height: 1.55 !important;
}

${selector}::before {
  content: "" !important;
  position: absolute !important;
  z-index: 2 !important;
  top: -64px !important;
  left: -58px !important;
  display: block !important;
  width: 256px !important;
  height: 208px !important;
  pointer-events: none !important;
  background-image: ${STICKER_IMAGE} !important;
  background-repeat: no-repeat !important;
  background-size: 256px 208px !important;
  transform: scale(0.38) !important;
  transform-origin: top left !important;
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
    max-width: calc(100% - 24px) !important;
    padding-left: 30px !important;
    border-width: 16px 19px 20px !important;
  }

  ${selector}::before {
    top: -52px !important;
    left: -48px !important;
    transform: scale(0.31) !important;
  }
}

`;
  },
};
