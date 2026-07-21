# bispoke-design-system

Starter repo + canonical design tokens for the Bispoke product UI.
Data-forward, C-suite-ready, terse — Tailwind + shadcn/ui on Next.js
App Router.

The design system exists to keep every surface Bispoke generates —
whether hand-written, produced by v0.dev, or synthesized by another
model — on-brand and analytics-first without hand-holding.

**Canonical spec:** [`docs/design-system.md`](./docs/design-system.md).
Everything downstream (Tailwind config, CSS variables, sample page)
follows from it. When they disagree, the spec wins.

## What lives here

| File | Purpose |
|---|---|
| `docs/design-system.md` | Part A — Knowledge blob to paste into v0 Project → Settings → Knowledge (Legacy Projects) or auto-consumed via Design Systems 2.0. Same file, both modes. |
| `v0.json` | Part B — v0 Design Systems 2.0 manifest. Points v0 at this repo. |
| `app/globals.css` | Part C — shadcn/ui-compatible HSL variables (light + dark) with Bispoke brand tokens. |
| `tailwind.config.ts` | Part D — Tailwind config: colors → CSS variables, Roboto/Roboto Slab/JetBrains Mono, motion easings, elevation shadows. |
| `app/layout.tsx` | Loads the three brand fonts via `next/font/google` and exposes them as CSS variables. |
| `app/page.tsx` | Three sample surfaces — KPI tile, data table, dialog — proving the tokens render on-brand. |
| `components/ui/` | Trimmed shadcn primitives: `Button`, `Card`, `Dialog`, `Table`. Extend via `cva` variants, never fork. |

## Local dev

```bash
npm install
npm run dev         # http://localhost:3000
npm run build       # verify clean build
```

## Setup checklist

**Legacy Projects (works today):**
1. Create a new v0 Project.
2. Project → Settings → **Knowledge** → paste `docs/design-system.md`.
3. Create a starter Next.js repo (`npx create-next-app@latest bispoke-starter --typescript --tailwind --app`).
4. Add shadcn/ui: `npx shadcn@latest init` → answers: New York style, Zinc base (we override), CSS variables **yes**.
5. Replace generated `app/globals.css` with Part C.
6. Replace generated `tailwind.config.ts` with Part D.
7. Wire fonts in `app/layout.tsx` per the snippet.
8. Push to GitHub. In v0 Project, link the repo.
9. Start prompting: v0 pulls Knowledge + repo tokens and stays on-brand.

**Design Systems 2.0 (when we're ready):**
1. Do steps 3–8 above.
2. Add `v0.json` (Part B) to repo root.
3. Add `docs/design-system.md` = Part A verbatim.
4. In v0 workspace → Design Systems 2.0 → Import → point at the repo.
5. v0 creates a reusable **skill** the whole workspace can invoke.

## Extending

- New shadcn primitive: `npx shadcn@latest add <name>` — it drops into
  `components/ui/` and picks up the CSS variables in `globals.css`
  automatically. Don't hand-roll from scratch when shadcn ships it.
- New chart: rotate `--chart-1` through `--chart-6` in `tailwind.config.ts`
  extended `chart` colors. `--destructive` and `--success` are reserved for
  status series, not decorative rotation.
- New font: prefer NOT to. If you must, load through `next/font/google` in
  `app/layout.tsx` and expose as a CSS variable; extend `theme.fontFamily`
  in `tailwind.config.ts`. Never `@import` from a CDN.

## Constraints

- **No Nordique Pro in product UI.** Elementor Pro license is web-only.
- **No anti-patterns** (see the ANTI-PATTERNS section in `docs/design-system.md`):
  no gradient blobs, no glassmorphism, no rounded-full CTAs, no zebra
  striping by default, no charts that re-animate on data update.
- **No secrets in the repo.** Not now, not ever. Bispoke secrets live in
  the `bispoke-secrets` GCP Secret Manager.

