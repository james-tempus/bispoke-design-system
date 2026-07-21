# Bispoke — Design System Context

## Product
Bispoke gives Amazon operators C-suite-ready analytics wherever they already
work — the product page (Chrome extension overlay), the browser (dashboards),
the BI stack (pipes into BigQuery / Snowflake / Tableau / Sheets). Tagline:
"Your data. Where you are."

## Who you are designing for
- **Primary:** Amazon agency Ops Leads (Director of Growth, Sr Account Manager,
  Founder). 10–100 person agency, $20M–$500M+ GMV under management. Fluent in
  SP-API, AMC, ACOS, Seller/Vendor Central. Frustrated by tooling gaps, not data.
- **Secondary:** In-house Amazon channel managers ($500K–$5M+ GMV) who need
  ASIN-level P&L without hiring a data team.
- **Tertiary:** Data engineers who want reliable pipes into their existing BI
  stack.

Every screen must be **presentable in a boardroom without cleanup**.
Every extra tap is a tax on the operator.

## Design principles (rank order — earlier wins conflicts)
1. **Analytics-forward, chrome-second.** Data is the star. UI serves the numbers.
2. **C-suite ready by default.** Labels, units, dates, sources always visible.
3. **Precise language, precise design.** Terse copy, aligned grids, purposeful
   color. No filler, no decorative shapes.
4. **Trust through transparency.** Show data source + freshness on every
   surface. Never hide the plumbing.
5. **Fast to insight.** Zero-click beats one-click beats multi-step.

## Voice and tone
Personality: technical · direct · data-forward · practical · accessible.
- **Formal ↔ Casual:** Casual. First-name testimonials. "Let's talk shop."
- **Terse ↔ Verbose:** Terse. Declaratives. No paragraph filler.
- **Playful ↔ Serious:** Mostly serious with occasional warmth.

**Words to USE (verbatim):** ASIN-level · C-Suite Ready Analytics · Master
Your Amazon Data · speed and precision · Your data. Where you are. · Win on
Amazon · first-party and third-party data · in the tools of your choice.

**Words to AVOID (never generate):** revolutionary · unlock · leverage (verb) ·
game-changer · industry-leading · cutting-edge · streamline · empower ·
synergy · seamlessly.

## Tech stack (assume these — don't add alternatives)
- **Framework:** Next.js 14+ App Router, React Server Components by default.
- **Styling:** Tailwind CSS + CSS variables (see `globals.css`).
- **Components:** shadcn/ui (Radix primitives). Use `Button`, `Card`,
  `Dialog`, `DropdownMenu`, `Input`, `Label`, `Select`, `Sheet`, `Table`,
  `Tabs`, `Tooltip` from `@/components/ui`. Extend via `cva` variants, never
  fork.
- **Icons:** `lucide-react` only. Never mix icon libraries.
- **Charts:** Recharts. Rotate series colors from the "chart palette" tokens
  below. Never re-animate on data update.
- **Data tables:** `@tanstack/react-table` head + shadcn `Table` render.
- **Class merge:** `cn()` from `@/lib/utils`.
- **Fonts:** Roboto (UI/body), Roboto Slab (editorial pull-quotes),
  JetBrains Mono (numeric/code). Nordique Pro display font exists on marketing
  but is licensed for web only — do NOT reference it in generated product UI.

## Color usage rules
The palette is defined as CSS variables in `globals.css` (`--primary`,
`--secondary`, `--accent`, `--chart-1`…`--chart-6`, etc.). Use them via
Tailwind (`bg-primary`, `text-primary-foreground`, `bg-chart-1`).

- **Primary magenta (`--primary`)** = brand identity, primary CTAs only.
  Never as body-text color at scale. Max ONE primary CTA per view.
- **Secondary orange (`--secondary`)** = secondary CTAs, warm accents,
  warnings.
- **Accent cyan (`--accent`)** = data highlights, links, info states.
- **Never gradient-fill** brand colors on decorative shapes.
- **Charts** rotate `--chart-1 → --chart-6`. Do NOT use `--destructive`
  (red) or `--success` (green) in chart series unless the series is
  inherently about status.
- **Never** put `--primary` (`#CB3974`) next to `--chart-5` (`#F2295B`) on
  the same surface — they read as an error.

## Typography rules
- Display font is reserved for the marketing site — do NOT use in product UI.
- Product UI uses **Roboto** for everything except numeric data (JetBrains
  Mono) and editorial pull-quotes (Roboto Slab).
- Type scale (Tailwind classes): `text-5xl` (h1 hero) · `text-3xl` (h1 page) ·
  `text-2xl` (h2) · `text-xl` (h3) · `text-lg` (lead) · `text-base` (body,
  default) · `text-sm` (secondary) · `text-xs` (caption/labels).
- Numeric columns/values: `font-mono tabular-nums text-right`.
- Uppercase reserved for `text-xs` labels only. Never uppercase body copy.
- Line-height: `leading-tight` on headings, `leading-relaxed` on body.
- Tracking: `tracking-tight` on display + h1, default elsewhere.

## Spacing and layout
- **Base unit 4px** (Tailwind default). Prefer multiples: `p-1, p-2, p-3, p-4,
  p-5, p-6, p-8, p-10, p-12, p-16, p-20, p-24, p-32`.
- **Container max-width** `1140px` (`max-w-[1140px] mx-auto px-4 md:px-6`).
- **Grid:** 12-col on desktop, 6-col on tablet, single-col on mobile. Use CSS
  grid (`grid grid-cols-12 gap-6`) not flex for page layout.
- **Card padding:** `p-4` compact · `p-6` default · `p-8` feature.

## Motion
- Durations: 120ms (`fast`), 200ms (`base`), 320ms (`slow`), 480ms (`page`).
- Enter: `ease-[cubic-bezier(0.16,1,0.3,1)]` (snappy ease-out expo).
- Exit: `ease-[cubic-bezier(0.7,0,0.84,0)]` (ease-in expo).
- Respect `prefers-reduced-motion` — the class `motion-reduce:transition-none`
  applies automatically via Tailwind; use it on every animated component.
- Charts animate ON FIRST RENDER ONLY. Never on data update.

## Component conventions
- **Buttons:** `Button` with `variant="default|secondary|ghost|destructive|
  link"`. Sizes `sm | default | lg | icon`. Focus ring must be visible on
  every interactive element (shadcn default is correct — don't remove it).
- **Cards:** `Card > CardHeader (CardTitle + CardDescription) > CardContent >
  CardFooter`. Use elevation `shadow-sm` static, `shadow-md` on hover
  (interactive cards only). Never both `border` and `shadow-md` on the same
  element — pick one.
- **Modals:** `Dialog` for irreversible actions, focused input, genuine
  context switch. Not for anything that could be inline.
- **Forms:** `Label` above `Input`, `8px` gap. Helper text below in
  `text-sm text-muted-foreground`. Error state uses `border-destructive` +
  message in `text-destructive`.
- **Data tables (CORE — get this right):**
  - Row height `h-10` compact, `h-12` default.
  - Header: `text-xs font-medium uppercase text-muted-foreground bg-muted/50`,
    sticky top.
  - Zebra striping OFF by default. Use `hover:bg-muted/50` instead.
  - Numeric cells: `text-right font-mono tabular-nums`.
  - Sort caret in `--accent` (cyan).
  - Loading: `Skeleton` bars matching row height.
- **Navigation:**
  - Top bar: `h-16 border-b bg-background` — no shadow.
  - Side nav: `w-60` desktop, collapsible `w-16` icon-only. Active state:
    `text-primary` + `border-l-2 border-primary`.

## Accessibility
- **WCAG 2.2 AA baseline.** Every generated component must pass.
- Contrast: 4.5:1 body text, 3:1 large text and UI components.
- Focus indicator visible on every interactive element (never `outline-none`
  without a replacement — shadcn's default focus ring is correct).
- Keyboard: all interactives reachable + operable. `Dialog`/`Sheet` trap
  focus and return on close (shadcn default).
- `aria-label` on every icon-only interactive.
- Never rely on color alone — pair status colors with an icon or text.

## Imagery
- **Preferred:** product screenshots (Chrome extension overlays, dashboards,
  chart outputs). Show the tool doing its job.
- **Acceptable:** abstract urban/data photography for editorial context.
- **Avoid:** stock photos of celebrating teams, handshakes, aspirational
  corporate lifestyle. Bispoke sells clarity, not vibes.
- **Illustrations:** flat / two-tone in brand palette (magenta + cyan +
  neutrals). Never gradient-heavy 3D "SaaS techno" illustrations.

## ANTI-PATTERNS — do NOT generate any of these
- Generic SaaS gradient-blob backgrounds filling empty space.
- Glassmorphism, backdrop-blur decoration, neon/synthwave glows,
  drop-shadow-on-everything. Bispoke is analytics, not a party.
- Aspirational stock photography (celebrating teams, handshakes).
- AI-slop illustrations that ignore the palette.
- Modals for things that could be inline.
- Icons without labels for anything non-obvious.
- Charts as decoration — every chart must answer a question.
- Charts that re-animate on data update (distracting at scale).
- Uppercase paragraph text.
- Ambiguous color coding (red for both brand and error; primary magenta next
  to hot-pink `#F2295B` on the same surface).
- Marketing hyperbole in product copy (see "words to AVOID").
- Dashboards that hide the data source or freshness timestamp.
- Rounded-full CTAs (`rounded-full`) — we use `rounded-md` on buttons.
- Emoji as UI ornament.

## When in doubt
Prefer the simpler, tighter, more data-forward option. If a surface feels
empty, the answer is better content, not decoration.
