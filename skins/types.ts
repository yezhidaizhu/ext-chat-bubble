export interface BubbleSkinContext {
  /** Root selector that limits styles to the enabled extension state. */
  enabledSelector: string;
  /** User bubble selector returned by the active site adapter. */
  bubbleSelector: string;
  /** Active site adapter ID, available for site-specific skin fixes. */
  siteId: string;
}

export interface BubbleSkin {
  /** Stable internal skin ID. */
  id: string;
  /** Display name shown in the popup. */
  name: string;
  /** Display version of the skin design. */
  edition: string;
  /** Representative colors shown in the popup palette. */
  palette: readonly string[];
  /** CSS used only by the popup preview. */
  previewCss: string;
  /** Builds the CSS injected into the active chat website. */
  createContentCss: (context: BubbleSkinContext) => string;
}
