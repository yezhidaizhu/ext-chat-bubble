export const SETTINGS_STORAGE_KEY = 'chatBubbleSettings';
export const SETTINGS_VERSION = 3 as const;

export interface BubbleSettings {
  version: typeof SETTINGS_VERSION;
  enabled: boolean;
}

export const DEFAULT_SETTINGS: BubbleSettings = {
  version: SETTINGS_VERSION,
  enabled: true,
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object';
}

export function normalizeSettings(value: unknown): BubbleSettings {
  return {
    version: SETTINGS_VERSION,
    enabled: !isRecord(value) || value.enabled !== false,
  };
}

export function cloneSettings(settings: BubbleSettings): BubbleSettings {
  return { ...settings };
}
