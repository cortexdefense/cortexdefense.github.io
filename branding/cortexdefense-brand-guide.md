# CortexDefense brand guide

A short reference for the website and other materials. Logo files are in the `cortexdefense-branding` package; the colour tokens as CSS are at the end of this file.

## 1. Name and tagline

- **Name:** CortexDefense. In running text, write it as one word with capital C and D. The all-lowercase `cortexdefense` is only for the logo.
- **Tagline:** Break · Fix · Repeat. Always with the middle dots (·), never slashes or hyphens.
- **What it means:** offensive security first (you break it), then fixing, then training and integrations (you repeat it with the team). It also names the hands-on workshop format.
- **Tone of voice:** calm, confident, short sentences, plain words. A little dry humour is fine, but never at the client's expense.

## 2. Logo

| File | Use it for |
| --- | --- |
| `lockup/…-tagline` | Business cards, website footer, slides, proposals. The default when there is room. |
| `lockup/…` (no tagline) | Website header, email signature, anywhere under about 150 px wide. |
| `wordmark/…` | Name only, when the mark is already nearby or the space is very wide and short. |
| `mark/…` | Avatars, social profile pictures, stamps, watermarks. |
| `favicon/…` | Browser tab and app icons. Heavier strokes so it stays clear at 16 px. |

**Versions:** `dark` (navy background), `light` (white background), `mono-navy` and `mono-white` (one colour, transparent background, for stamps, single-colour print and anywhere the full-colour version won't fit).

**Clear space:** keep a margin around the logo at least as tall as the amber "x" in the wordmark.

**Minimum size:** lockup 120 px wide, lockup with tagline 150 px wide, mark 32 px (below that, use the favicon version).

**Don't:**
- Recolour the X or the dots. Amber stays amber. The light version already uses a deeper amber for white backgrounds.
- Stretch, rotate, outline or add effects such as shadows or glows.
- Place the logo on busy photos or low-contrast backgrounds. Use a navy or white panel behind it.
- Retype the name in another font. The lettering in the files is already converted to outlines.

## 3. Colour

### Brand colours (from the logo)

| Name | Hex | Use |
| --- | --- | --- |
| Navy | `#0F1B33` | Dark backgrounds, text on light |
| Mist | `#EEF1F6` | Text on dark, light backgrounds |
| Amber | `#F2A93B` | The one accent: buttons, key labels, highlights |
| Slate | `#1E3A5F` | Borders and dividers on dark |

### Ramps

| Step | Navy | Amber |
| --- | --- | --- |
| 950 | `#0A1325` | |
| 900 | `#0F1B33` (brand) | |
| 800 | `#16264A` | |
| 700 | `#1E3A5F` (slate) | `#9A5B00` |
| 600 | `#2E4F7C` | `#B36A00` |
| 500 | `#5A6B88` | `#E8940C` |
| 400 | `#7C93B3` | `#F2A93B` (brand) |
| 300 | `#A9B8CE` | `#F6C068` |
| 200 | `#D5DBE6` | `#FAD9A0` |
| 100 | `#EEF1F6` (mist) | `#FDF0D9` |
| 50 | `#F7F8FB` | |

### Status colours

| | On dark | On light |
| --- | --- | --- |
| Success | `#2FB38A` | `#1F7A5C` |
| Error | `#E5534B` | `#C23B33` |
| Info | `#6FA8F5` | `#2F6FD0` |

### Rules

- **One amber accent per screen**, for example the main button or a single label. More than that and it stops standing out.
- **Amber on white is not readable as text** (contrast 2.4). On light backgrounds use amber only as a fill, with navy text on top, or use `#9A5B00` for small amber text (contrast 5.4).
- **Text on an amber fill is always navy** (contrast 8.6).
- **Flat design:** no gradients, no drop shadows. Separate areas with a border or a slightly different surface colour.

Contrast ratios of the main pairs (text needs 4.5 or more, large text and UI shapes need 3 or more):

| Pair | Ratio |
| --- | --- |
| Mist on navy | 15.1 |
| Muted text `#A9B8CE` on navy | 8.5 |
| Amber on navy | 8.6 |
| Navy on white | 17.1 |
| Muted text `#5A6B88` on white | 5.4 |
| Link `#2E4F7C` on white | 8.3 |

## 4. Typography

- **Logo lettering:** Inter Display. "cortex" in Medium, "defense" in Light.
- **Website:** Inter (free, SIL Open Font License, on Google Fonts) for headings and body. Use weights 400 and 500 only.
- **Code and technical labels:** a monospace such as JetBrains Mono or the system monospace.
- **Tagline style:** uppercase, weight 500, wide letter spacing, muted text colour, amber dots.

```css
body {
  font-family: 'Inter', system-ui, -apple-system, 'Segoe UI', sans-serif;
  font-weight: 400;
  line-height: 1.6;
}

h1, h2, h3 {
  font-weight: 500;
  line-height: 1.2;
  letter-spacing: -0.01em;
}

code, pre {
  font-family: 'JetBrains Mono', ui-monospace, 'SF Mono', Menlo, monospace;
}

.tagline {
  font-size: 0.8rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.35em;
  color: var(--text-muted);
}
```

Suggested type scale: body 16–18 px, small text 14 px, h3 20 px, h2 28 px, h1 40–48 px.

## 5. Shape and layout

- **Corners:** 8 px on buttons, inputs and cards. The logo itself has no rounding, so keep large containers square or lightly rounded (12 px at most).
- **Borders:** 1 px, in `--border`.
- **Spacing:** use a 4 px base grid (4, 8, 12, 16, 24, 32, 48, 64).
- **Page width:** content around 720 px for reading, 1100 px for layouts.
- **Focus:** always show a visible focus ring (`--focus-ring`), also for keyboard users.

## 6. Starter component styles

These use the tokens below, so they switch automatically between the light and dark theme (put `class="theme-dark"` on any section that should be dark).

```css
body { background: var(--bg); color: var(--text); }

a { color: var(--link); text-decoration: underline; text-underline-offset: 0.2em; }
a:hover { color: var(--link-hover); }
:focus-visible { outline: 2px solid var(--focus-ring); outline-offset: 2px; }

.button {
  display: inline-block;
  padding: 0.6rem 1.1rem;
  border-radius: 8px;
  background: var(--accent);
  color: var(--on-accent);
  font-weight: 500;
  text-decoration: none;
}
.button:hover { background: var(--accent-hover); color: var(--on-accent); }

.card {
  background: var(--bg-raised);
  border: 1px solid var(--border);
  border-radius: 8px;
  padding: 1.25rem;
}

.eyebrow {            /* small label above a heading */
  font-size: 0.75rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--accent-text);
}
```

## 7. Favicon snippet

```html
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

## 8. Colour tokens (CSS)

Save as `colors.css` and load it before your other styles.

```css
/*
 * CortexDefense website colour tokens
 *
 * 1. Brand colours: the ones already used in the logo (navy, mist, amber, slate).
 * 2. Ramps: lighter and darker steps of navy and amber, for UI states.
 * 3. Roles: what to use for background, text, links and so on, in a light and a dark theme.
 *
 * Contrast notes (WCAG ratios, text needs 4.5 or more, large text and UI shapes need 3 or more):
 *   mist on navy-900 ........ 15.1     amber-400 on navy-900 ... 8.6    navy-900 on amber-400 ... 8.6
 *   navy-300 on navy-900 ..... 8.5     navy-900 on white ....... 17.1   navy-500 on white ....... 5.4
 *   amber-700 on white ....... 5.4     amber-500 on white ...... 2.4 (fills and decoration only, never text)
 */

:root {
  /* Brand colours (as used in the logo) */
  --cd-navy: #0F1B33;
  --cd-mist: #EEF1F6;
  --cd-amber: #F2A93B;
  --cd-slate: #1E3A5F;

  /* Navy ramp */
  --cd-navy-950: #0A1325;
  --cd-navy-900: #0F1B33; /* brand navy */
  --cd-navy-800: #16264A; /* raised surfaces on dark */
  --cd-navy-700: #1E3A5F; /* brand slate, borders on dark */
  --cd-navy-600: #2E4F7C; /* links on light */
  --cd-navy-500: #5A6B88; /* muted text on light */
  --cd-navy-400: #7C93B3;
  --cd-navy-300: #A9B8CE; /* muted text on dark */
  --cd-navy-200: #D5DBE6; /* borders on light */
  --cd-navy-100: #EEF1F6; /* brand mist */
  --cd-navy-50: #F7F8FB;  /* raised surfaces on light */

  /* Amber ramp */
  --cd-amber-700: #9A5B00; /* amber text on light backgrounds */
  --cd-amber-600: #B36A00;
  --cd-amber-500: #E8940C; /* amber on white, fills only */
  --cd-amber-400: #F2A93B; /* brand amber */
  --cd-amber-300: #F6C068; /* hover on dark */
  --cd-amber-200: #FAD9A0;
  --cd-amber-100: #FDF0D9; /* soft highlight on light */

  /* Status colours: a lighter set for dark backgrounds, a deeper set for light */
  --cd-success-on-dark: #2FB38A;
  --cd-danger-on-dark: #E5534B;
  --cd-info-on-dark: #6FA8F5;
  --cd-success-on-light: #1F7A5C;
  --cd-danger-on-light: #C23B33;
  --cd-info-on-light: #2F6FD0;
}

/* Light theme (default) */
:root,
.theme-light {
  --bg: #FFFFFF;
  --bg-raised: var(--cd-navy-50);
  --border: var(--cd-navy-200);
  --text: var(--cd-navy-900);
  --text-muted: var(--cd-navy-500);
  --link: var(--cd-navy-600);
  --link-hover: var(--cd-navy-900);
  --accent: var(--cd-amber-400);       /* button and highlight fill */
  --accent-hover: var(--cd-amber-500);
  --on-accent: var(--cd-navy-900);     /* text on an amber fill */
  --accent-text: var(--cd-amber-700);  /* amber-coloured text on light */
  --accent-soft: var(--cd-amber-100);
  --focus-ring: var(--cd-navy-600);
  --success: var(--cd-success-on-light);
  --danger: var(--cd-danger-on-light);
  --info: var(--cd-info-on-light);
}

/* Dark theme: use for the hero, footer or a full dark site */
.theme-dark {
  --bg: var(--cd-navy-900);
  --bg-raised: var(--cd-navy-800);
  --border: var(--cd-navy-700);
  --text: var(--cd-navy-100);
  --text-muted: var(--cd-navy-300);
  --link: var(--cd-amber-400);
  --link-hover: var(--cd-amber-300);
  --accent: var(--cd-amber-400);
  --accent-hover: var(--cd-amber-300);
  --on-accent: var(--cd-navy-900);
  --accent-text: var(--cd-amber-400);
  --accent-soft: rgba(242, 169, 59, 0.12);
  --focus-ring: var(--cd-amber-400);
  --success: var(--cd-success-on-dark);
  --danger: var(--cd-danger-on-dark);
  --info: var(--cd-info-on-dark);
}
```
