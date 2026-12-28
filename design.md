# Design: cvmnv (misaelnv.dev)

The locked system. Every Hallmark run reads this first; the values live in `src/styles/tokens.css`.
Derived from the owner's `design.md` (Mintlify's public system, L18 in `odd/tasks/cv-redesign.md`): white canvas, black pill CTAs, one mint signal, Inter + Geist Mono, disciplined radii. The Mintlify brand name, wordmark and copy are not used.

## System
- Genre: modern-minimal
- Shape of the first page: Index-First (the display headline leads; the role list sits in the first band below)
- Theme: design.md locked — vibe: "developer-grade white canvas, ink pills, one mint signal"
- Axes: white canvas / Inter 600 display / mint accent band · posture: restrained

## Tokens
`tokens.css` is the source of truth. The roles (concrete values):
```css
:root {
  --color-paper: #ffffff;        /* canvas */
  --color-paper-2: #f7f8f9;      /* surface */
  --color-paper-3: #eef1f4;      /* surface soft */
  --color-sheet: #ffffff;        /* cards */
  --color-canvas-dark: #0b0d0e;  /* banner / dark inversion */
  --color-ink: #0b0d0e;          /* headlines, primary fill */
  --color-ink-2: #1f2428;        /* charcoal body */
  --color-muted: #6b7280;        /* steel meta, table heads, labels */
  --color-rule: #e4e7ea;         /* hairline */
  --color-rule-soft: #eef0f2;    /* hairline soft */
  --color-rule-2: #cfd5db;       /* hairline strong */
  --color-accent: #00d4a4;       /* brand-green mint */
  --color-accent-2: #00b38a;     /* deep mint */
  --color-accent-soft: #e6fbf5;  /* soft mint surface */
  --color-accent-ink: #0b0d0e;   /* ink on mint */
  --color-focus: #00a37b;        /* focus ring */
  --color-hero-from: #e9f4ff;    /* hero sky */
  --color-hero-to: #fffdf6;      /* hero cream */
  --font-display: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-body: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-outlier: "Geist Mono", "SF Mono", Menlo, Consolas, monospace;
  --radius-md: 8px;  --radius-card: 12px;  --radius-pill: 9999px;
  --rule-hair: 1px;  --rule-bar: 1px;
  --shadow-card: none;  --shadow-card-2: rgba(0,0,0,0.08) 0 4px 12px 0;
  --tracking-display: -0.025em;  --display-weight: 600;
}
```
Type scale: `hero-display` clamp 36→72px (-0.028em, lh 1.05) · `heading-1` 48 · `heading-2` 36 · `heading-3` 28 · `heading-4` 22 · `heading-5` 18 · `subtitle` 18/1.5 · `body-md` 16/1.5 · `body-sm` 14 · `caption` 13. Inter for all prose; Geist Mono only for dates, totals and figures (`tabular-nums`).

## Controls
- Primary: ink pill (#0b0d0e fill, white text) · `--radius-pill` · 40px height, 10px 20px padding · pressed `--color-ink-2`.
- Secondary: outlined pill, transparent fill, 1px `--color-rule` border, ink text · same radius and height.
- Links: ink text, 1px `--color-rule-2` underline that thickens to ink on hover; nav active = ink + 2px mint underline.
- Mint (`--color-accent`) is reserved for state: active nav underline, current employer row (soft mint fill + 2px left bar), focus ring. Never on body text or large surfaces.

## Surfaces
- No shadows on cards: flat white canvas, 1px `--color-rule` border, `--radius-card` (12px); inputs/photo use 8px (`--radius-md`).
- Bands alternate white and `--color-paper-2` separated by hairlines; the top banner is `--color-canvas-dark` with white text.
- Hero band: `linear-gradient(180deg, var(--color-hero-from) 0%, var(--color-hero-to) 100%)` — the only gradient; deeper sections stay flat.
- Photo: natural colour (no filter), 1:1, 8px radius, 1px hairline border.

## Motion
- Character: calm; 150–220ms ease-out on colour/border/transform only; under reduced motion everything ends at once.

## Exports
`tokens.css` in this project. Tailwind, DTCG or shadcn blocks are added here on request.
