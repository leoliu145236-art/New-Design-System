# Next Design System Rules

When implementing or modifying Web UI in a project using Next Design System:

## Strict Reuse & Ask-First Discipline
- **Do NOT improvise UI or styles.** Always reuse existing components from `@next-design/react` (e.g., `Select`, `Tooltip`, `AlertDialog`, `Label isRequired`, `Radio.Indicator`, `Checkbox.Indicator`) and page shells/templates from `@next-design/patterns` (`AppShell`, `DashboardPage`, `ListPage`, `FormPage`, `DetailPage`, `SettingsPage`) instead of hand-coding raw HTML controls (`<select>`, inline tooltip `<div>`s, custom wrappers).
- **Ask before designing when unspecified.** Whenever a visual, layout, color, or interaction decision is not explicitly covered by `tokens.css`, existing components, or `skills/next-design-system/references/page-architecture.md`, stop and ask the user for clarification before writing code.
- **Do not add unrequested decorative elements** (such as extra dividers, subtitles, or non-business topbar buttons).

## Token & Structural Invariants
- Use semantic CSS custom properties from `tokens.css` (e.g., `var(--color-primary-default)`, `var(--color-text-primary)`, `var(--spacing-md)`, `var(--radius-lg)`) instead of hardcoded hex/rgba colors, font sizes, radii, or spacing values.
- Surface hierarchy: `var(--color-background-layout)` for page canvas, `var(--color-background-container)` for primary cards/containers, `var(--color-background-canvas)` for nested blocks, and `var(--color-background-elevated)` for overlays/popovers/tooltips.
- Radius hierarchy: `--radius-xl` (12px) for primary page containers (`PageHeader`, `Card`, `StatCard`, `Surface`, `Table`), `--radius-lg` (8px) for nested blocks and form controls (`Input`, `SearchField`, `Select`, `ComboBox`, `Autocomplete`), `--radius-full` for pills/buttons/chips.
- Control scale: keep `sm` (`32px` / `12px`), `md` (`36px` / `14px`), and `lg` (`40px` / `16px`) consistent across `Button`, `Input`, `SearchField`, `Select`, `ComboBox`, and `Autocomplete`.
- Desktop layout standard: follow the 1440px 8-column stretch grid (`240px` sidebar, `56px` topbar, `24px` main padding, `16px` gutter, no right-side dead space).
- Activate the `next-design-system` skill whenever you need the full token reference, component list, or page architecture specification.
