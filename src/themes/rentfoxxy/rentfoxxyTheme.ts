import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

/**
 * RentFoxxy — a light, restrained theme built on Astryx Neutral.
 *
 * Pink is the primary accent. #d4146e keeps white labels on filled actions
 * above 4.5:1 contrast; the logo's teal and orange are decorative only.
 */
export const colorModes = ['light'] as const;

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
    '--color-accent': ['#d4146e', '#d4146e'],
    '--color-on-accent': ['#ffffff', '#ffffff'],
    '--color-accent-muted': ['#fdeef5', '#fdeef5'],
    '--color-text-accent': ['#b30f5c', '#b30f5c'],
    '--color-icon-accent': ['#d4146e', '#d4146e'],
    '--color-text-primary': ['#1d1d1f', '#1d1d1f'],
    '--color-text-secondary': ['#6e6e73', '#6e6e73'],
    '--color-background-body': ['#ffffff', '#ffffff'],
    '--color-background-surface': ['#ffffff', '#ffffff'],
    '--color-background-muted': ['#f5f5f7', '#f5f5f7'],
    '--color-background-inverted': ['#1d1d1f', '#1d1d1f'],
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
