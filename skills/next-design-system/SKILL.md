---
name: next-design-system
description: >-
  Use this skill when building Web UIs, writing CSS or component styles,
  initializing design tokens, or reviewing UI consistency with Next Design System.
  Provides 99 semantic Web Design tokens (colors, typography, radius, spacing)
  and ready-to-use CSS custom properties.
---

# Next Design System (Web Design)

This skill provides the semantic token system and usage guidelines for **Next Design System** (`Web Design` collection, `Light` mode, 99 tokens).

## Core Rules

1. **No hardcoded design values**: Always use CSS variables from [tokens.css](./resources/tokens.css) (e.g., `var(--color-primary-default)`, `var(--color-text-primary)`, `var(--spacing-md)`, `var(--radius-md)`). Do not hardcode hex colors, pixel spacings, or border radii.
2. **Semantic color mapping**:
   - Text hierarchy: `--color-text-primary` (88%), `--color-text-secondary` (65%), `--color-text-tertiary` (45%), `--color-text-quaternary` (25%), `--color-text-link-*`.
   - Surfaces: `--color-background-layout` (page), `--color-background-canvas` (sub-region), `--color-background-container` (cards/forms), `--color-background-elevated` (modals/popovers).
   - Borders & dividers: `--color-border-default` (inputs/buttons), `--color-border-secondary` (cards/tables), `--color-border-split` (dividers).
   - Interactive overlays: `--color-fill-default` through `--color-fill-quaternary`.
3. **Typography & 4px grid**:
   - Base body text defaults to `Body M` (`14px / 22px`).
   - Spacing follows a `4px` grid (`2XS: 2px`, `XS: 4px`, `SM: 8px`, `MD: 16px`, `LG: 24px`, `XL: 32px`, `2XL: 48px`, `3XL: 64px`).

## Workflow

1. **Initialize tokens in a new project**: Copy [tokens.css](./resources/tokens.css) into the project's global styles and import it before component styles.
2. **Look up token details**: Read [web-design-spec.md](./references/web-design-spec.md) when you need the full token table, Foundation mappings, or usage notes.
3. **Visual preview**: Open [web-design-spec.html](./resources/web-design-spec.html) in a browser to inspect swatches, type scales, radii, and spacing visually.
