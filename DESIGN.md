# Design system: Don's Space dashboard

Direction: **clean and neutral.** White and cool gray surfaces, deep ink-blue as the single accent, and green, red and amber used only for meaning. It should feel like a banking or operations app: precise, calm, dense where it helps, never decorative.

This replaces the current look (parchment cream, burnt orange, soft rounded cards around everything, spaced-out capital labels, code-font numbers), which reads as a chat app. Content, features and behavior stay the same; only the presentation changes.

## 1. Color

All colors are CSS custom properties on `:root`. No hard-coded hex values in components or inline styles; use a token.

### Neutral light (default)
| Token | Value | Use |
|---|---|---|
| `--bg` | `#F5F6F8` | Page background |
| `--surface` | `#FFFFFF` | Panels, sheets, inputs |
| `--surface-2` | `#F0F2F5` | Sunken areas: table headers, selected rows, segmented-control track |
| `--sidebar` | `#FFFFFF` | Sidebar background (separated by a border, not a tint) |
| `--border` | `#E3E6EB` | Hairlines and panel borders |
| `--border-strong` | `#C9CED6` | Input borders, dividers that need to be seen |
| `--text-1` | `#14181F` | Primary text and key numbers |
| `--text-2` | `#4A5361` | Secondary text, labels |
| `--text-3` | `#646D7A` | Hints, timestamps, placeholders |
| `--accent` | `#1F4E8C` | Primary buttons, active nav, links, focus |
| `--accent-hover` | `#183F72` | Hover/pressed accent |
| `--accent-soft` | `#E8EEF7` | Active nav background, selected chip |
| `--on-accent` | `#FFFFFF` | Text on accent |

### Meaning (shared by all themes, tuned per theme)
| Token | Light | Use |
|---|---|---|
| `--positive` / `--positive-soft` | `#1E7A4F` / `#E6F3EC` | Money left, paid, on track |
| `--negative` / `--negative-soft` | `#B42318` / `#FCEBEA` | Over budget, overdue, negative left |
| `--warning` / `--warning-soft` | `#B54708` / `#FDF1E6` | Due soon, tentative, estimate |
| `--info` | `#3B6EA8` | Savings, neutral highlights |

Rules: money left is `--positive` when ≥ 0 and `--negative` when < 0. Bills are `--text-1` with a minus sign, not red. Red is never decoration.

### Neutral dark
`--bg #0E1116`, `--surface #151A21`, `--surface-2 #1B212A`, `--sidebar #11151B`, `--border #252C36`, `--border-strong #36404D`, `--text-1 #E7EAEE`, `--text-2 #A3ACB8`, `--text-3 #858F9D`, `--accent #7AA7E0`, `--accent-hover #93B8E8`, `--accent-soft #1A2636`, `--on-accent #0E1116`, `--positive #4CB884`, `--negative #F07467`, `--warning #E3A14F`, `--info #7AA7E0`.

### Theme switcher presets
The Settings theme switcher stays, rebuilt on these tokens:
1. **Light** (default): the neutral light set above.
2. **Dark**: the neutral dark set above.
3. **Stone**: warm-gray light variant (`--bg #F4F3F1`, `--surface #FFFFFF`, `--border #E4E1DC`, `--accent #2F5D50` deep green).
4. **High contrast**: black and white with `--accent #0B5FFF`, borders at full strength, for bright sunlight.

Older presets (Warm Dark, Hexalogy) are retired from the list. Anyone with custom colors keeps them: custom colors map onto the same tokens.

## 2. Typography

**Typeface: IBM Plex Sans**, self-hosted (woff2), weights 400, 500, 600, 700. Businesslike, very readable at small sizes, and has true tabular figures. **IBM Plex Mono** is kept only for code in the Data Explorer.

- All numbers use the main typeface with `font-variant-numeric: tabular-nums` so columns of money line up. The current code-font numbers (`.mono`) switch to this.
- Sentence-case labels. The spaced-out uppercase eyebrows ("NIGHTLY READING", "NEXT PAYCHECKS") become normal section titles.

| Role | Size / line | Weight | Notes |
|---|---|---|---|
| Page title | 24 / 32 (20 / 28 on phone) | 600 | One per page, in the page header |
| Section title | 15 / 22 | 600 | Replaces uppercase eyebrows |
| Body | 14 / 20 (15 / 22 on phone) | 400 | |
| Label / secondary | 13 / 18 | 500 | `--text-2` |
| Caption / hint | 12 / 16 | 400 | `--text-3` |
| Key figure | 28 / 34 | 600 | The one number that matters on a panel (Left, Spent) |
| Figure | 17 / 24 | 600 | Stat values, paycheck column totals |

Letter-spacing 0 everywhere except key figures (−0.01em).

## 3. Space, shape, depth

- **Spacing scale (px):** 4, 8, 12, 16, 20, 24, 32, 40, 48. Nothing in between.
- **Radius:** 8px panels and sheets, 6px inputs and buttons, 999px only for status badges. No 16px pill-cards.
- **Depth:** borders, not shadows. One shadow token for floating things only (menus, the + button, bottom sheet): `0 4px 16px rgba(16, 24, 40, 0.12)`.
- **Panels instead of cards everywhere:** related content sits in one panel with a header row; sub-sections inside it are divided by hairlines, not nested cards. Pages may also use plain sections on the background with just a title.
- The "Card style" setting (rounded / flat) maps to 8px / 2px radius.

## 4. Layout

- **Phone (<700px):** single column, 16px side margins, sticky page header, bottom bar.
- **iPad (700–1100px):** sidebar collapses to icons; two-column grid where content allows.
- **Desktop (>1100px):** sidebar 232px; content max-width 1200px with a 12-column grid. Overview and Budget use 2–3 columns (summary tiles across the top, main panel left, secondary panel right) instead of a single 690px column.
- Page header: page title left, the page's actions right (Import / Export, + Add). The big "DASHBOARD / Overview" hero card is removed.

## 5. Iconography

One set: 20px line icons, 1.5px stroke, matching the current bottom-bar icons. Replaces the sidebar's emoji (🎓 🏅 💼 📋 🔎) and text symbols (▲ △ ♟ ✎). Icons are inline SVG, `currentColor`, no icon font.

## 6. Components

- **Buttons:** primary (accent fill), secondary (surface with border), ghost (text only), danger (negative text). 36px tall (40px on phone). Pills become rectangles with 6px radius.
- **Segmented control:** for Don / Wife / Both and Overview / Bills / Goals. A `--surface-2` track with the selected segment raised on `--surface`.
- **Inputs:** 36px tall (40px on phone), 1px `--border-strong`, 6px radius, 2px accent focus ring. Number inputs right-aligned.
- **List rows:** 44px minimum height, hairline separators. Columns: status, date, name, amount (right-aligned, tabular) and actions.
- **Status badges:** small rounded labels using the soft meaning colors ("Paid", "Overdue", "May vary", "Tentative").
- **Stat tile:** label (13px `--text-2`) over a figure, with an optional one-line delta. Used across the top of Overview and Budget.
- **Paycheck columns:** compact table-like columns: Pay, Bills, Left, Save, After saving. Labels left, values right-aligned and tabular. Left is the key figure.
- **+ button:** a 52px accent circle with the floating shadow, same placement.
- **Toasts and undo:** bottom, surface with border and shadow, accent text button.

## 7. Motion

150–200ms ease-out for state changes (paid, expand, tab switch). The paid animation stays but is toned down: a short check and fade with no confetti burst. `prefers-reduced-motion` turns motion off.

## 8. Accessibility

- Text contrast ≥ 4.5:1 (all token pairs above meet it). Meaning is never shown by color alone: there is always a sign, a word or an icon too.
- Hit targets of 44px or more on touch devices.
- Visible focus rings on everything interactive.

## 9. Rollout

1. This brief (PRODUCT.md, DESIGN.md).
2. Foundations: tokens, font, theme presets, replace hard-coded colors.
3. Shell: sidebar, page headers, bottom bar, + button, icon set.
4. Components: buttons, segmented controls, inputs, rows, badges, stat tiles, paycheck columns.
5. Pages: Overview, Budget, Workouts, then the rest.
6. Each phase is checked at 390, 820 and 1280px in light and dark, and the budget tests are rerun.
