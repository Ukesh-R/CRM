export interface VizPalette {
  surface: string
  textPrimary: string
  textSecondary: string
  muted: string
  grid: string
  baseline: string
  blue: string
  blueWash: string
  blueSteps: string[]
  good: string
  warning: string
  serious: string
}

// Validated palette (see dataviz skill: references/palette.md).
export const VIZ: Record<'light' | 'dark', VizPalette> = {
  light: {
    surface: '#fcfcfb',
    textPrimary: '#0b0b0b',
    textSecondary: '#52514e',
    muted: '#898781',
    grid: '#e1e0d9',
    baseline: '#c3c2b7',
    blue: '#2a78d6',
    blueWash: 'rgba(42, 120, 214, 0.10)',
    blueSteps: ['#86b6ef', '#5598e7', '#2a78d6', '#1c5cab', '#104281'],
    good: '#0ca30c',
    warning: '#fab219',
    serious: '#ec835a',
  },
  dark: {
    surface: '#1a1a19',
    textPrimary: '#ffffff',
    textSecondary: '#c3c2b7',
    muted: '#898781',
    grid: '#2c2c2a',
    baseline: '#383835',
    blue: '#3987e5',
    blueWash: 'rgba(57, 135, 229, 0.14)',
    blueSteps: ['#5598e7', '#3987e5', '#256abf', '#184f95', '#104281'],
    good: '#0ca30c',
    warning: '#fab219',
    serious: '#ec835a',
  },
}
