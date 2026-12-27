# Product: Don's Space (personal dashboard)

## What it is
A private, single-user web app (installable PWA) that runs Don's household and personal admin in one place: budget and paychecks, bills, workouts, job search, travel, education and certifications, nightly reading, and a few hobby trackers. Data syncs through Supabase and is cached on the device.

## Who uses it
- **Don**, daily. Sometimes viewed with his wife ("Wife" / "Both" views in Budget).
- Nobody else. There are no customers, no marketing, no sign-up funnel.

## Where and when
- **Phone first.** Most use is on an iPhone, in short sessions: check what's left this paycheck, mark a bill paid, log a workout, tick off tonight's reading.
- **iPad and desktop** for longer planning sessions: laying out the next few paychecks, moving bills, reviewing a month.
- Used in the morning and at night, so both light and dark themes matter.

## Mode
**Operate.** The visitor completes tasks. Scanability, consistent controls, and correct numbers lead. Familiar patterns earn their place; decoration does not.

## What "good" means here
- The most important number on a screen is obvious in under a second (what's left, what's due next, what's overdue).
- Money always lines up and is never ambiguous: signs, colors and alignment are consistent everywhere.
- Every action is one or two taps, with clear feedback (paid, saved, undo).
- It looks like a serious personal-finance and productivity tool, not a chat app or a template.

## Constraints
- One `index.html` (ES5-style JavaScript, no build step), plus `sw.js`, `manifest.json` and static assets. Deployed to GitHub Pages from `main`.
- Must work offline once loaded (fonts and icons are self-hosted, not pulled from a CDN at view time).
- The theme switcher stays: users can pick a preset or set their own colors in Settings.
- Out of scope: the public art site in `studio/`, `portfolio.html`, `commissions.html`, and `DASHBOARD-GUIDE.html`.

## Do not change
- Features, data, stored keys, and wording of labels and help text (unless a change is agreed first).
- The page list and navigation structure (sidebar groups, bottom bar destinations).
