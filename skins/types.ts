export interface BubbleSkinContext {
  enabledSelector: string;
  bubbleSelector: string;
  siteId: string;
}

export interface BubbleSkin {
  id: string;
  name: string;
  edition: string;
  palette: readonly string[];
  previewCss: string;
  createContentCss: (context: BubbleSkinContext) => string;
}
