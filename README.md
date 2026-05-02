# serve

Static department-reshuffling form for **RCCG Wisdom Seed Parish** workers. SvelteKit + Tailwind v4. Submissions land in a Google Sheet via Apps Script — no server.

## Quickstart

```bash
pnpm install
cp .env.example .env
# After deploying the Apps Script (see apps-script/README.md), paste the Web app URL into .env:
#   PUBLIC_APPS_SCRIPT_URL=https://script.google.com/macros/s/.../exec
pnpm dev          # → http://localhost:5173
```

## Build

```bash
pnpm build        # static output in build/
pnpm preview      # locally serve the static build
```

Output is fully static — deploy `build/` to Vercel, Netlify, GitHub Pages, anywhere.

## Editing departments and copy

All form content lives in `src/lib/departments.json`:

- `church` — parish name, form title, intro paragraph, thank-you message.
- `departments` — id, name, tagline, rules text. **Adding a new department also requires adding a `cur_<id>` column to the Google Sheet header row.** See `apps-script/README.md`.
- `current_department_extras` — non-pickable options that show only on the basics screen (e.g., "None / new worker").

Push to `main` → Vercel rebuilds and redeploys.

## Repo layout

```
src/
├── app.css                    # Tailwind v4 + design tokens
├── app.html                   # Google Fonts (Fraunces + Inter)
├── lib/
│   ├── departments.json       # all editable form content
│   ├── content.ts             # typed loader for the JSON
│   ├── wizard.ts              # state machine (step transitions)
│   ├── validation.ts          # field validators
│   ├── submit.ts              # POST to Apps Script
│   └── components/            # ProgressDots, DepartmentCard, BasicsForm,
│                              # RulesScreen, ReviewScreen, DoneScreen
└── routes/
    ├── +layout.svelte         # imports app.css
    ├── +layout.ts             # prerender = true
    └── +page.svelte           # the wizard
apps-script/
├── Code.gs                    # header-driven Sheet writer
└── README.md                  # one-time deploy guide
```

## Spec & history

The full design and pivot rationale live in the parent FormFlow repo:
`docs/superpowers/specs/2026-05-01-serve-static-form-design.md`.
