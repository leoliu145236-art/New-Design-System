# Next Design System

An Antigravity plugin providing the **Next Design System (Web Design)** token specification, ready-to-use CSS variables, and interactive visual documentation.

## Included

- **99 Web Design Tokens** (`Light` mode):
  - **Color (56)**: `Primary` (7), `Functional` (`Success`, `Warning`, `Danger`, `Info` — 28), `Text` (7), `Background` (6), `Border` (4), `Fill` (4).
  - **Typography (26)**: `Font-Family` (3), `Font-Weight` (3), `Heading H1–H5` & `Body XL–XS` (20).
  - **Dimensions (17)**: `Radius` (8), `Spacing` (9, 4px grid).
- **Skill**: `skills/next-design-system/SKILL.md`
- **Rules**: `rules/AGENTS.md`
- **Resources**:
  - `skills/next-design-system/resources/tokens.css` — standalone `:root` CSS custom properties
  - `skills/next-design-system/resources/web-design-spec.html` — interactive token showcase

## Directory Structure

```text
next-design-system/
├── plugin.json
├── README.md
├── rules/
│   └── AGENTS.md
└── skills/
    └── next-design-system/
        ├── SKILL.md
        ├── references/
        │   └── web-design-spec.md
        └── resources/
            ├── tokens.css
            └── web-design-spec.html
```

## Installation in Antigravity

Clone this repository into either location:

- **Global (all projects)**:
  ```bash
  git clone https://github.com/<your-username>/next-design-system.git ~/.gemini/config/plugins/next-design-system
  ```
- **Project-local (team shared)**:
  ```bash
  git clone https://github.com/<your-username>/next-design-system.git .agents/plugins/next-design-system
  ```
