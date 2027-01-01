export type ThemeId = 'aurora' | 'emerald' | 'solar' | 'daylight';

export interface ThemeDefinition {
  id: ThemeId;
  name: string;
  shortLabel: string;
  description: string;
  mode: 'dark' | 'light';
  themeColor: string;
  swatches: [string, string, string];
}

export const THEME_STORAGE_KEY = 'portfolio-theme';
export const LEGACY_THEME_STORAGE_KEY = 'color-theme';
export const DEFAULT_THEME_ID: ThemeId = 'aurora';

export const THEMES: ThemeDefinition[] = [
  {
    id: 'aurora',
    name: 'Electric Aurora',
    shortLabel: 'Aurora',
    description: 'Midnight indigo with cyan & violet glow',
    mode: 'dark',
    themeColor: '#060814',
    swatches: ['#060814', '#38bdf8', '#a78bfa'],
  },
  {
    id: 'emerald',
    name: 'Emerald Pulse',
    shortLabel: 'Emerald',
    description: 'Botanical obsidian with emerald & teal light',
    mode: 'dark',
    themeColor: '#050d0b',
    swatches: ['#050d0b', '#34d399', '#2dd4bf'],
  },
  {
    id: 'solar',
    name: 'Solar Graphite',
    shortLabel: 'Solar',
    description: 'Warm charcoal with amber gold rim lighting',
    mode: 'dark',
    themeColor: '#0e0c0a',
    swatches: ['#0e0c0a', '#fbbf24', '#38bdf8'],
  },
  {
    id: 'daylight',
    name: 'Daylight Editorial',
    shortLabel: 'Daylight',
    description: 'Crisp alabaster with electric cobalt accents',
    mode: 'light',
    themeColor: '#f5f7fc',
    swatches: ['#f5f7fc', '#1d4ed8', '#c2410c'],
  },
];

export const THEME_MAP: Record<ThemeId, ThemeDefinition> = THEMES.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<ThemeId, ThemeDefinition>
);

export function isValidThemeId(value: string | null | undefined): value is ThemeId {
  return value === 'aurora' || value === 'emerald' || value === 'solar' || value === 'daylight';
}

export function getInitialThemeId(): ThemeId {
  if (typeof document !== 'undefined') {
    const attr = document.documentElement.getAttribute('data-theme');
    if (isValidThemeId(attr)) return attr;
  }
  if (typeof window !== 'undefined') {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (isValidThemeId(saved)) return saved;
      const legacy = window.localStorage.getItem(LEGACY_THEME_STORAGE_KEY);
      if (legacy === 'light') return 'daylight';
      if (legacy === 'dark') return DEFAULT_THEME_ID;
      if (window.matchMedia('(prefers-color-scheme: light)').matches) {
        return 'daylight';
      }
    } catch {
      // ignore storage access issues
    }
  }
  return DEFAULT_THEME_ID;
}

export function applyThemeToDocument(themeId: ThemeId): void {
  if (typeof document === 'undefined') return;
  const def = THEME_MAP[themeId];
  const root = document.documentElement;
  root.setAttribute('data-theme', def.id);
  if (def.mode === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  let meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]:not([media])');
  if (!meta) {
    meta = document.createElement('meta');
    meta.name = 'theme-color';
    document.head.appendChild(meta);
  }
  meta.content = def.themeColor;

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, def.id);
    window.localStorage.setItem(LEGACY_THEME_STORAGE_KEY, def.mode);
  } catch {
    // ignore storage access issues
  }
}
