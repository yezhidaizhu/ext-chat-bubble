export const SETTINGS_STORAGE_KEY = 'chatBubbleSettings';
export const SETTINGS_VERSION = 2 as const;

export const SIGNATURE_SKIN = {
  id: 'sorbet',
  name: 'Sorbet',
  surface: '#FF9B89',
  text: '#20263A',
  border: '#20263A',
  accent: '#FFF4D8',
  secondary: '#D85F5B',
} as const;

export type PresetId = 'telegram' | 'imessage' | 'terminal' | 'pixel' | 'neon';
export type ShapeId = PresetId;
export type PaletteId = PresetId | 'custom';
export type DecorationId = 'none' | 'cursor' | 'lightning' | 'circuit' | 'pixel-star';

export interface BubblePadding {
  x: number;
  y: number;
}

export interface BubbleVisualConfig {
  shapeId: ShapeId;
  paletteId: PaletteId;
  decorationId: DecorationId;
  surface: string;
  text: string;
  border: string;
  accent: string;
  borderWidth: number;
  radius: number;
  padding: BubblePadding;
}

export interface BubblePreset extends BubbleVisualConfig {
  id: PresetId;
  name: string;
}

export interface BubbleSettings extends BubbleVisualConfig {
  version: typeof SETTINGS_VERSION;
  enabled: boolean;
  presetId: PresetId | 'custom';
}

export const BUBBLE_PRESETS: readonly BubblePreset[] = [
  {
    id: 'telegram',
    name: 'Telegram',
    shapeId: 'telegram',
    paletteId: 'telegram',
    decorationId: 'none',
    surface: '#D9FDD3',
    text: '#16322B',
    border: '#79BCA2',
    accent: '#268C6B',
    borderWidth: 1,
    radius: 18,
    padding: { x: 16, y: 10 },
  },
  {
    id: 'imessage',
    name: 'iMessage',
    shapeId: 'imessage',
    paletteId: 'imessage',
    decorationId: 'none',
    surface: '#0A6CEB',
    text: '#FFFFFF',
    border: '#0A6CEB',
    accent: '#004FB8',
    borderWidth: 0,
    radius: 22,
    padding: { x: 16, y: 10 },
  },
  {
    id: 'terminal',
    name: 'Terminal',
    shapeId: 'terminal',
    paletteId: 'terminal',
    decorationId: 'cursor',
    surface: '#111817',
    text: '#C9FFD8',
    border: '#54D681',
    accent: '#FFD166',
    borderWidth: 2,
    radius: 4,
    padding: { x: 17, y: 11 },
  },
  {
    id: 'pixel',
    name: 'Pixel',
    shapeId: 'pixel',
    paletteId: 'pixel',
    decorationId: 'pixel-star',
    surface: '#FFF3A6',
    text: '#231F16',
    border: '#28231B',
    accent: '#C9234A',
    borderWidth: 3,
    radius: 0,
    padding: { x: 17, y: 11 },
  },
  {
    id: 'neon',
    name: 'Neon',
    shapeId: 'neon',
    paletteId: 'neon',
    decorationId: 'circuit',
    surface: '#17172B',
    text: '#F7F4FF',
    border: '#20D6C7',
    accent: '#FF4F9A',
    borderWidth: 2,
    radius: 12,
    padding: { x: 17, y: 11 },
  },
] as const;

export const SHAPES: ReadonlyArray<{ id: ShapeId; name: string }> = [
  { id: 'telegram', name: 'Telegram' },
  { id: 'imessage', name: 'iMessage' },
  { id: 'terminal', name: 'Terminal' },
  { id: 'pixel', name: 'Pixel' },
  { id: 'neon', name: 'Neon' },
];

export const DECORATIONS: ReadonlyArray<{ id: DecorationId; name: string }> = [
  { id: 'none', name: '无' },
  { id: 'cursor', name: '光标' },
  { id: 'lightning', name: '闪电' },
  { id: 'circuit', name: '电路' },
  { id: 'pixel-star', name: '像素星' },
];

const DEFAULT_PRESET = BUBBLE_PRESETS[0]!;
const PRESET_IDS = BUBBLE_PRESETS.map((preset) => preset.id);
const SHAPE_IDS = SHAPES.map((shape) => shape.id);
const DECORATION_IDS = DECORATIONS.map((decoration) => decoration.id);
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

export const DEFAULT_SETTINGS: BubbleSettings = {
  version: SETTINGS_VERSION,
  enabled: true,
  presetId: DEFAULT_PRESET.id,
  ...copyVisualConfig(DEFAULT_PRESET),
};

function copyVisualConfig(config: BubbleVisualConfig): BubbleVisualConfig {
  return {
    shapeId: config.shapeId,
    paletteId: config.paletteId,
    decorationId: config.decorationId,
    surface: config.surface,
    text: config.text,
    border: config.border,
    accent: config.accent,
    borderWidth: config.borderWidth,
    radius: config.radius,
    padding: { ...config.padding },
  };
}

function clamp(value: unknown, fallback: number, min: number, max: number) {
  const number = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(number) ? Math.min(max, Math.max(min, number)) : fallback;
}

function color(value: unknown, fallback: string) {
  return typeof value === 'string' && HEX_COLOR.test(value) ? value.toUpperCase() : fallback;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === 'object';
}

function normalizeV2(value: Record<string, unknown>): BubbleSettings {
  const fallback = DEFAULT_SETTINGS;
  const presetId = value.presetId;
  const shapeId = value.shapeId;
  const paletteId = value.paletteId;
  const decorationId = value.decorationId;
  const validPreset = presetId === 'custom' || PRESET_IDS.includes(presetId as PresetId);
  const validShape = SHAPE_IDS.includes(shapeId as ShapeId);
  const validPalette = paletteId === 'custom' || PRESET_IDS.includes(paletteId as PresetId);
  const validDecoration = DECORATION_IDS.includes(decorationId as DecorationId);

  if (!validPreset || !validShape || !validPalette || !validDecoration) {
    const settings = cloneSettings(DEFAULT_SETTINGS);
    settings.enabled = value.enabled !== false;
    return settings;
  }

  const padding = isRecord(value.padding) ? value.padding : {};
  return {
    version: SETTINGS_VERSION,
    enabled: value.enabled !== false,
    presetId: presetId as BubbleSettings['presetId'],
    shapeId: shapeId as ShapeId,
    paletteId: paletteId as PaletteId,
    decorationId: decorationId as DecorationId,
    surface: color(value.surface, fallback.surface),
    text: color(value.text, fallback.text),
    border: color(value.border, fallback.border),
    accent: color(value.accent, fallback.accent),
    borderWidth: clamp(value.borderWidth, fallback.borderWidth, 0, 6),
    radius: clamp(value.radius, fallback.radius, 0, 36),
    padding: {
      x: clamp(padding.x, fallback.padding.x, 10, 28),
      y: clamp(padding.y, fallback.padding.y, 6, 20),
    },
  };
}

function migrateLegacy(value: Record<string, unknown>): BubbleSettings {
  const theme = isRecord(value.theme) ? value.theme : {};
  const fallback = DEFAULT_SETTINGS;
  return {
    ...cloneSettings(DEFAULT_SETTINGS),
    enabled: value.enabled !== false,
    presetId: 'custom',
    paletteId: 'custom',
    shapeId: 'telegram',
    decorationId: 'none',
    surface: color(theme.surface, fallback.surface),
    text: color(theme.text, fallback.text),
    border: color(theme.border, fallback.border),
    accent: color(theme.border, fallback.accent),
    borderWidth: clamp(theme.borderWidth, fallback.borderWidth, 0, 6),
    radius: clamp(theme.radius, fallback.radius, 0, 36),
    padding: {
      x: clamp(theme.paddingX, fallback.padding.x, 10, 28),
      y: clamp(theme.paddingY, fallback.padding.y, 6, 20),
    },
  };
}

export function normalizeSettings(value: unknown): BubbleSettings {
  if (!isRecord(value)) return cloneSettings(DEFAULT_SETTINGS);
  if (value.version === SETTINGS_VERSION) return normalizeV2(value);
  if (value.version === undefined && isRecord(value.theme)) return migrateLegacy(value);

  const settings = cloneSettings(DEFAULT_SETTINGS);
  settings.enabled = value.enabled !== false;
  return settings;
}

export function cloneSettings(settings: BubbleSettings): BubbleSettings {
  return { ...settings, padding: { ...settings.padding } };
}

export function settingsFromPreset(preset: BubblePreset, enabled = true): BubbleSettings {
  return {
    version: SETTINGS_VERSION,
    enabled,
    presetId: preset.id,
    ...copyVisualConfig(preset),
  };
}

function svgToDataUrl(svg: string) {
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

export function buildDecorationImage(decoration: DecorationId, colorValue: string) {
  const ink = color(colorValue, '#268C6B');

  if (decoration === 'cursor') {
    return svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 28"><path d="M3 2v20l5.3-5.2 3.2 8.2 4-1.6-3.1-7.7H20L3 2Z" fill="${ink}" stroke="white" stroke-width="1.5" stroke-linejoin="round"/></svg>`,
    );
  }

  if (decoration === 'lightning') {
    return svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 32"><path d="M16 1 4 18h8l-2 13 14-19h-9l1-11Z" fill="${ink}" stroke="#151515" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
    );
  }

  if (decoration === 'circuit') {
    return svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><path d="M3 24V11h9V4M8 31v-8h11v-9h12" fill="none" stroke="${ink}" stroke-width="2.5" stroke-linecap="square"/><g fill="${ink}"><rect x="9" y="1" width="6" height="6"/><rect x="28" y="11" width="6" height="6"/><rect x="1" y="28" width="6" height="6"/></g></svg>`,
    );
  }

  if (decoration === 'pixel-star') {
    return svgToDataUrl(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" shape-rendering="crispEdges"><path d="M11 1h6v7h7v6h-7v7h-6v-7H4V8h7V1Z" fill="${ink}"/><path d="M8 5h3v3H8zm9 0h3v3h-3zM8 21h3v3H8zm9 0h3v3h-3z" fill="#fff"/></svg>`,
    );
  }

  return 'none';
}
