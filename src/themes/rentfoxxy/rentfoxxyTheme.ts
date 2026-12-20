import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

/**
 * Supply India — a light, restrained theme built on Astryx Neutral.
 *
 * Brand orange (#f9611a, from the current logo file) is deepened to #cc4a12
 * for filled actions so white labels keep 4.6:1 contrast; the raw brand
 * orange stays available as a decorative accent only.
 */
/*
 * The site is light. Dark mode exists only for scoped dark bands (the
 * photographic hero), which nest <Theme mode="dark">; the root stays light.
 */
export const colorModes = ['light', 'dark'] as const;

export const rentfoxxyTheme = defineTheme({
  name: 'rentfoxxy',
  extends: neutralTheme,
  typography: {
    scale: {base: 17, ratio: 1.2},
    body: {
      family: 'var(--font-geist-sans)',
      fallbacks: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
    },
    heading: {
      family: 'var(--font-geist-sans)',
      fallbacks: '-apple-system, BlinkMacSystemFont, system-ui, sans-serif',
    },
  },
  radius: {base: 10, multiplier: 1.2},
  motion: {tempo: 1.1, character: 'crisp'},
  components: {
    // Marketing pages breathe: generous, fluid section rhythm.
    section: {
      base: {
        paddingBlock: 'clamp(4.5rem, 9vw, 8.5rem)',
        paddingInline: 'clamp(1.25rem, 5vw, 3rem)',
      },
    },
    // Tight tracking on every heading; sizes come from the display tokens below.
    heading: {
      base: {letterSpacing: '-0.025em'},
    },
  },
  tokens: {
    '--color-accent': ['#cc4a12', '#e0571a'],
    '--color-on-accent': ['#ffffff', '#ffffff'],
    '--color-accent-muted': ['#fff1ea', '#3a1a0b'],
    '--color-text-accent': ['#b93809', '#ff9a62'],
    '--color-icon-accent': ['#cc4a12', '#ff8a4c'],
    '--color-text-primary': ['#1d1d1f', '#f5f5f7'],
    '--color-text-secondary': ['#6e6e73', '#b4b4ba'],
    '--color-background-body': ['#ffffff', '#000000'],
    '--color-background-surface': ['#ffffff', '#1c1c1e'],
    '--color-background-muted': ['#f5f5f7', '#111113'],
    '--color-background-inverted': ['#1d1d1f', '#f5f5f7'],
    // Apple-like display type: large, tight, fluid. Display types are for
    // hero and section titles only.
    '--text-display-1-size': 'clamp(2.75rem, 6.4vw, 5.25rem)',
    '--text-display-1-leading': '1.04',
    '--text-display-1-weight': '600',
    '--text-display-2-size': 'clamp(2.125rem, 4.6vw, 3.75rem)',
    '--text-display-2-leading': '1.08',
    '--text-display-2-weight': '600',
    '--text-display-3-size': 'clamp(1.5rem, 2.6vw, 2.125rem)',
    '--text-display-3-leading': '1.16',
    '--text-display-3-weight': '600',
  },
});
