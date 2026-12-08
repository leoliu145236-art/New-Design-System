# Next Design System Rules

When implementing or modifying Web UI in a project using Next Design System:

- Use semantic CSS custom properties from `tokens.css` (e.g., `var(--color-primary-default)`, `var(--color-text-primary)`, `var(--spacing-md)`, `var(--radius-md)`) instead of hardcoded hex/rgba colors, font sizes, radii, or spacing values.
- Use `var(--color-background-container)` for standard surfaces, `var(--color-background-elevated)` for overlays/modals, and `var(--color-background-layout)` for page backgrounds.
- Activate the `next-design-system` skill whenever you need the full token reference or want to initialize `tokens.css` in a project.
