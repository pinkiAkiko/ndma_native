import '@/global.css';
import { Platform } from 'react-native';

// Material Design 3 token set — matches the Guardian Response design spec
export const NDMA_COLORS = {
  // Primary — Navy Blue
  primary:              '#001e40',
  primaryContainer:     '#003366',
  primaryFixed:         '#d5e3ff',
  primaryFixedDim:      '#a7c8ff',
  onPrimary:            '#ffffff',
  onPrimaryContainer:   '#799dd6',

  // Secondary — Safety Orange
  secondary:            '#a04100',
  secondaryContainer:   '#fc7728',
  onSecondary:          '#ffffff',
  onSecondaryContainer: '#5d2300',

  // Tertiary — Green (safe/recovery)
  tertiary:             '#002412',
  tertiaryContainer:    '#003c21',
  onTertiaryContainer:  '#42af75',

  // Error / Alert
  error:                '#ba1a1a',
  errorContainer:       '#ffdad6',
  onError:              '#ffffff',

  // Surfaces
  background:           '#f7f9fb',
  surface:              '#f7f9fb',
  surfaceLowest:        '#ffffff',
  surfaceContainerLow:  '#f2f4f6',
  surfaceContainer:     '#eceef0',
  surfaceContainerHigh: '#e6e8ea',
  surfaceContainerHighest: '#e0e3e5',

  // On-surface text
  onSurface:            '#191c1e',
  onSurfaceVariant:     '#43474f',
  outline:              '#9ea3ab',
  outlineVariant:       '#e8eaed',  // cards/dividers — barely visible
  divider:              '#f0f2f5',  // even lighter, for list separators

  // Convenience aliases used throughout the app
  white:                '#ffffff',
  backgroundLight:      '#f2f4f6',
  border:               '#c3c6d1',
  darkNavy:             '#003366',
  teal:                 '#003c21',

  text: {
    primary:   '#191c1e',
    secondary: '#43474f',
    muted:     '#737780',
    inverse:   '#ffffff',
  },

  severity: {
    Extreme: '#ba1a1a',
    Severe:  '#E65100',
    Moderate:'#1565C0',
    Minor:   '#2E7D32',
    Unknown: '#737780',
  },
} as const;

export const Colors = {
  light: {
    text:               '#191c1e',
    background:         '#f7f9fb',
    backgroundElement:  '#eceef0',
    backgroundSelected: '#d5e3ff',
    textSecondary:      '#43474f',
  },
  dark: {
    text:               '#e2e3e5',
    background:         '#111316',
    backgroundElement:  '#1e2124',
    backgroundSelected: '#2d3133',
    textSecondary:      '#8d9199',
  },
} as const;

export type ThemeColor = keyof typeof Colors.light & keyof typeof Colors.dark;

export const Fonts = Platform.select({
  ios:     { sans: 'system-ui', serif: 'ui-serif', rounded: 'ui-rounded', mono: 'ui-monospace' },
  default: { sans: 'normal',    serif: 'serif',    rounded: 'normal',     mono: 'monospace' },
  web:     { sans: 'var(--font-display)', serif: 'var(--font-serif)', rounded: 'var(--font-rounded)', mono: 'var(--font-mono)' },
});

export const Spacing = {
  xs:  4,
  sm:  8,
  md:  12,
  base:16,
  lg:  24,
  xl:  32,
  // Legacy names kept for existing components
  half: 2,
  one:  4,
  two:  8,
  three:16,
  four: 24,
  five: 32,
  six:  64,
} as const;

export const Radius = {
  sm:   4,
  md:   8,
  lg:   12,
  xl:   16,
  xxl:  24,
  full: 9999,
} as const;

// Shared card style — import this instead of writing shadow/elevation inline.
// Gives a clean "just a card on a surface" look without heavy shadows.
export const CARD_STYLE = {
  backgroundColor: '#ffffff',
  borderRadius: 12,
  borderWidth: 1,
  borderColor: '#e8eaed',
  elevation: 0,
  shadowColor: 'transparent',
} as const;

export const BottomTabInset = Platform.select({ ios: 50, android: 80 }) ?? 0;
export const MaxContentWidth = 800;
