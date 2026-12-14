/**
 * Semantic CSS variable references for Next Design System (Web Design, Light mode).
 */
export const cssVars = {
  color: {
    primary: {
      default: "var(--color-primary-default)",
      hover: "var(--color-primary-hover)",
      active: "var(--color-primary-active)",
      bgDefault: "var(--color-primary-bg-default)",
      bgHover: "var(--color-primary-bg-hover)",
      borderDefault: "var(--color-primary-border-default)",
      borderHover: "var(--color-primary-border-hover)",
    },
    functional: {
      successDefault: "var(--color-functional-success-default)",
      successBgDefault: "var(--color-functional-success-bg-default)",
      successBorderDefault: "var(--color-functional-success-border-default)",
      warningDefault: "var(--color-functional-warning-default)",
      warningBgDefault: "var(--color-functional-warning-bg-default)",
      warningBorderDefault: "var(--color-functional-warning-border-default)",
      dangerDefault: "var(--color-functional-danger-default)",
      dangerHover: "var(--color-functional-danger-hover)",
      dangerActive: "var(--color-functional-danger-active)",
      dangerBgDefault: "var(--color-functional-danger-bg-default)",
      dangerBorderDefault: "var(--color-functional-danger-border-default)",
      infoDefault: "var(--color-functional-info-default)",
      infoBgDefault: "var(--color-functional-info-bg-default)",
      infoBorderDefault: "var(--color-functional-info-border-default)",
    },
    text: {
      primary: "var(--color-text-primary)",
      secondary: "var(--color-text-secondary)",
      tertiary: "var(--color-text-tertiary)",
      quaternary: "var(--color-text-quaternary)",
      linkDefault: "var(--color-text-link-default)",
      linkHover: "var(--color-text-link-hover)",
      linkActive: "var(--color-text-link-active)",
    },
    background: {
      container: "var(--color-background-container)",
      elevated: "var(--color-background-elevated)",
      layout: "var(--color-background-layout)",
      canvas: "var(--color-background-canvas)",
      spotlight: "var(--color-background-spotlight)",
      mask: "var(--color-background-mask)",
    },
    border: {
      default: "var(--color-border-default)",
      secondary: "var(--color-border-secondary)",
      split: "var(--color-border-split)",
      inverse: "var(--color-border-inverse)",
    },
    fill: {
      default: "var(--color-fill-default)",
      secondary: "var(--color-fill-secondary)",
      tertiary: "var(--color-fill-tertiary)",
      quaternary: "var(--color-fill-quaternary)",
    },
  },
  radius: {
    none: "var(--radius-none)",
    xs: "var(--radius-xs)",
    sm: "var(--radius-sm)",
    md: "var(--radius-md)",
    lg: "var(--radius-lg)",
    xl: "var(--radius-xl)",
    "2xl": "var(--radius-2xl)",
    full: "var(--radius-full)",
  },
  spacing: {
    none: "var(--spacing-none)",
    "2xs": "var(--spacing-2xs)",
    xs: "var(--spacing-xs)",
    sm: "var(--spacing-sm)",
    md: "var(--spacing-md)",
    lg: "var(--spacing-lg)",
    xl: "var(--spacing-xl)",
    "2xl": "var(--spacing-2xl)",
    "3xl": "var(--spacing-3xl)",
  },
  controlHeight: {
    sm: "var(--control-height-sm)",
    md: "var(--control-height-md)",
    lg: "var(--control-height-lg)",
  },
  motion: {
    duration: {
      fast: "var(--motion-duration-fast)",
      base: "var(--motion-duration-base)",
      slow: "var(--motion-duration-slow)",
      spin: "var(--motion-duration-spin)",
    },
    easing: {
      standard: "var(--motion-easing-standard)",
      ease: "var(--motion-easing-ease)",
      linear: "var(--motion-easing-linear)",
    },
  },
  opacity: {
    disabled: "var(--opacity-disabled)",
    loading: "var(--opacity-loading)",
    subtle: "var(--opacity-subtle)",
  },
  shadow: {
    sm: "var(--shadow-sm)",
    md: "var(--shadow-md)",
    lg: "var(--shadow-lg)",
    focusRing: "var(--shadow-focus-ring)",
    focusRingDanger: "var(--shadow-focus-ring-danger)",
  },
} as const;

export type CssVars = typeof cssVars;
