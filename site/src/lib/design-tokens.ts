// Crucible design tokens. Values the estate shares (accent ramp, surfaces, the dark
// semantic colours, the reading measure) are read from site-kit's tokens.mjs, copied into
// vendor/site-kit/ from a tagged release: never edit that copy, take a new release instead.
// Chart palette, typography and component scale are Crucible's own, to suit a dense,
// code-heavy benchmark context.

import { dark as kit } from '../../vendor/site-kit/tokens.mjs'

export const tokens = {
  color: {
    // Accent palette — hue 222 (blue-cyan), from site-kit
    accent: {
      50:  kit['--accent-50'],
      100: kit['--accent-100'],
      200: kit['--accent-200'],
      300: kit['--accent-300'],
      400: kit['--accent-400'],
      500: kit['--accent-500'],
      600: kit['--accent-600'],
      700: kit['--accent-700'],
      800: kit['--accent-800'],
      900: kit['--accent-900'],
    },

    // Raw surface scale, from site-kit
    surface: {
      900: kit['--surface-900'],
      800: kit['--surface-800'],
      700: kit['--surface-700'],
      600: kit['--surface-600'],
    },

    // Dark-theme semantic colours, from site-kit. Charts read the live theme from CSS
    // variables (getColors in components/charts/theme.ts); these are the fallback when
    // there is no document, as during static prerender.
    dark: {
      bgPrimary:     kit['--bg-primary'],
      bgSecondary:   kit['--bg-secondary'],
      bgCard:        kit['--bg-card'],
      textPrimary:   kit['--text-primary'],
      textSecondary: kit['--text-secondary'],
      textMuted:     kit['--text-muted'],
      border:        kit['--border-color'],
      borderHover:   kit['--border-hover'],
      cyan:          kit['--cyan'],
      emerald:       kit['--emerald'],
    },

    // D3 chart palette — ordered for sorted/unsorted comparison + generic series.
    // series[0] (72%) and series[1] (52%) have a 20-pt luminance gap so the
    // primary "vs" pair is distinguishable under deuteranopia as well as by hue.
    chart: {
      sorted:   'oklch(72% 0.18 222)',   // lighter blue-cyan — the "good" result
      unsorted: 'oklch(52% 0.17 30)',    // darker red-orange — the "bad" result
      series: [
        'oklch(72% 0.18 222)',   // lighter blue-cyan
        'oklch(52% 0.17 30)',    // darker red-orange
        'oklch(78% 0.15 95)',    // light yellow-green
        'oklch(60% 0.17 320)',   // mid rose
        'oklch(70% 0.16 260)',   // mid purple
      ] as const,
    },
  },

  font: {
    // Mono is primary in Crucible — headings, data labels, benchmark IDs
    mono:  '"JetBrains Mono", ui-monospace, monospace',
    // Sans for UI chrome and navigation
    sans:  '"Space Grotesk", ui-sans-serif, system-ui, sans-serif',
    // Body for prose articles / methodology pages
    body:  '"Inter", ui-sans-serif, system-ui, sans-serif',
  },

  // Compact type scale — smaller base than the portfolio for data density
  fontSize: {
    xs:   '0.6875rem',  // 11px — D3 axis labels
    sm:   '0.75rem',    // 12px — D3 data labels, captions
    base: '0.875rem',   // 14px — body text, table cells
    md:   '1rem',       // 16px — sub-headings, card titles
    lg:   '1.25rem',    // 20px — section headings
    xl:   '1.5rem',     // 24px — page headings
    '2xl': '2rem',      // 32px — hero / benchmark name
  },

  // D3 chart-specific type sizes (numeric px for axis scale)
  chart: {
    axisSize:        11,
    labelSize:       12,
    titleSize:       13,
    annotationSize:  10,  // value labels, footers, annotation text
    captionSize:      9,  // rotated axis titles, secondary annotations
    mobileBreakpoint: 480, // SVG width threshold for narrow-layout adjustments
  },

  radius: {
    sm:  '3px',
    md:  '4px',   // bar charts, inline code
    lg:  '8px',   // code blocks, cards
    xl:  '12px',
  },

  // Prose styles for MDX benchmark write-ups
  prose: {
    maxWidth:   kit['--measure'],  // site-kit's reading measure
    lineHeight: '1.75',
    codeSize:   '0.875em',
    codePadding: '0.1em 0.4em',
    preRadius:  '8px',
    prePadding: '1.25rem 1.5rem',
  },

  easing: {
    spring: 'cubic-bezier(0.16,1,0.3,1)',
  },

  duration: {
    fast:   '0.25s',
    normal: '0.5s',
  },

  stagger: {
    0: '0s',
    1: '0.08s',
    2: '0.16s',
  },
} as const

export type Tokens = typeof tokens
