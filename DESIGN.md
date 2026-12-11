# DESIGN.md — Anas Heewa Mahmoud CV

## 1. Visual Theme & Atmosphere
- **Aesthetic Direction**: Dark Architectural Dossier — high-contrast obsidian surfaces (`--void`), hairline structural borders, crisp geometric typography, and restrained functional color coding per section.
- **Atmosphere Keywords**: Precision, nocturnal, editorial, bilingual-native (EN / CKB / AR), tactile, zero-fluff.
- **Core Rule**: Non-flipping LTR structural geometry across all three languages; only text nodes switch `dir="rtl"` / `dir="ltr"` so cards, grids, and controls never jump or mirror awkwardly.

## 2. Color Palette & Roles
All colors are defined as CSS custom properties in `:root` with RGB helper values for alpha composition:

```css
:root {
  --void: #040609;
  --void-rgb: 4, 6, 9;
  --panel: #0a0f18;
  --panel-rgb: 10, 15, 24;
  --panel-2: #0d1420;
  --panel-2-rgb: 13, 20, 32;

  --line: rgba(143, 164, 181, 0.16);
  --line-strong: rgba(143, 164, 181, 0.32);

  --text-1: #eef5f4;
  --text-2: #94a8ba;
  --text-3: #7b8fa1;

  --cyan: #3fe8d6;
  --cyan-rgb: 63, 232, 214;
  --cyan-soft: #8ff5e8;
  --blue: #3d6de0;
  --blue-rgb: 61, 109, 224;

  --gold: #d9c27e;
  --gold-rgb: 217, 194, 126;
  --gold-bright: #f0dba8;
  --gold-bright-rgb: 240, 219, 168;
  --gold-hover: #f6e6be;

  --violet: #a89af5;
  --violet-rgb: 168, 154, 245;

  --amber: #e8a13f;
  --amber-rgb: 232, 161, 63;
  --amber-soft: #f5cf8f;

  --print-bg: #ffffff;
  --print-surface: #f8f9fa;
  --print-text: #111111;
  --print-muted: #374151;
  --print-border: #d0d5dd;
  --print-pill: #f1f5f9;
  --print-pill-border: #cbd5e1;
}
```

## 3. Typography Rules
- **Google Fonts Import**:
  `https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Grotesk:wght@500;600;700&display=swap`
- **Font Stacks**:
  - Display / Headings (`h1, h2, h3`): `"Space Grotesk", "Noto Kufi Arabic", sans-serif`
  - Body / UI (`en`): `"Plus Jakarta Sans", "Noto Kufi Arabic", sans-serif`
  - Body / UI (`ckb`, `ar`): `"Noto Kufi Arabic", "Plus Jakarta Sans", sans-serif`
- **Scale**:
  - `h1`: `clamp(28px, 6vw, 33px)`, weight `800`, line-height `1.15`, tracking `-0.02em` (EN) / `0` (CKB/AR)
  - `h2`: `20px`, weight `800`, line-height `1.25`
  - `h3`: `15px–16px`, weight `700`
  - Body / Lead: `13.5px–14px`, line-height `1.55–1.6`
  - Metadata / Kickers / Badges: `10.5px–11.5px`, weight `600–700`
- **Forbidden**: No Inter/Roboto defaults; no letter-spacing or uppercase transforms on Arabic/Kurdish glyphs.

## 4. Component Stylings
- **Primary CTA (`.cta-btn`, `.cta-cyan`, `.cta-gold`)**: Full-width, `min-height: 44px`, `border-radius: 10px`.
  - Default: solid `--cyan` / `--gold-bright` with `--void` ink text.
  - Hover: `--cyan-soft` / `--gold-hover`, `translateY(-1px)`.
  - Active: `translateY(0)`.
  - Focus: `2px solid var(--cyan)`, `outline-offset: 2px`.
  - Disabled: `opacity: 0.45; cursor: not-allowed; pointer-events: none`.
- **Secondary Pill Button (`.pill-btn`)**: `min-height: 44px`, `1px solid var(--line)`, translucent surface. Hover shifts border to `rgba(var(--cyan-rgb), 0.5)`.
- **Filter Tabs (`.filter-tab`) & Language Buttons (`.lang-btn`)**: Compact pill/tab controls with sliding indicator (`.lang-pill`), hover text brightening, active solid/tinted state, and `:focus-visible` ring.
- **In-Place Expanding Skill Cards (`.skill-card`)**:
  - Default: `1px solid var(--line)` on `rgba(255, 255, 255, 0.025)`, `34px × 34px` inline SVG logo.
  - Hover: border `rgba(var(--cyan-rgb), 0.48)`, subtle radial pointer spotlight (`--mx`, `--my`).
  - Expanded (`.is-expanded`): border `rgba(var(--violet-rgb), 0.65)`, tinted violet/cyan surface, `.skill-icon` scales to `scale(1.38)` with spring `cubic-bezier(0.34, 1.56, 0.64, 1)`, chevron rotates `90deg`, and `.skill-body` expands smoothly in-place via CSS grid-row transition to reveal badge, summary, 3 concrete bullets, and tags.
- **Accordions (`.accordion-item`)**: Amber accent border on hover/open, smooth `grid-template-rows` expansion.

## 5. Layout Principles
- **Stage**: Single-column vertical dossier (`max-width: 440px`), centered with `18px` horizontal viewport padding and `78px` top clearance for the floating control bar.
- **Card Anatomy**: `.card-wrap` (`border-radius: 16px`, `2px` colored top accent rule) wrapping `.card-inner` (`padding: 28px 22px 22px`, `gap: 18px`).
- **Scroll Cues**: Compact vertical connectors (`Experience & Ventures`, `Skills & Creative Stack`, `Capabilities & Logistics`, `Languages, Contact & PDF`) linking each card.

## 6. Depth & Elevation
- **Level 0 (Canvas)**: `--void` (`#040609`) with subtle top radial `--cyan` glow and low-opacity circuit SVG.
- **Level 1 (Cards)**: `--panel` to `--panel-2` subtle vertical gradient with `1px solid var(--line)`.
- **Level 2 (Interactive Rows / Tiers)**: `rgba(255, 255, 255, 0.025)` with border-thickening/color-shift on hover/active instead of heavy drop shadows.
- **Level 3 (Floating Control Bar)**: `rgba(var(--panel-rgb), 0.9)`, `backdrop-filter: blur(12px)`, `0 12px 28px rgba(0, 0, 0, 0.5)`.

## 7. Animation & Interaction (L2/L3)
- **Top Scroll Progress**: Fixed `3px` bar (`#scrollProgress`) driven by scroll position via `scaleX()` transform.
- **Scroll Reveal**: `IntersectionObserver` (`.reveal` / `.in-view`) with `opacity` + `translateY(24px)` over `0.65s cubic-bezier(0.16, 1, 0.3, 1)` and staggered children.
- **Language Switcher**: Sliding `.lang-pill` (`0.34s cubic-bezier(0.22, 1, 0.36, 1)`), 160ms content cross-fade, and 760ms 360-degree neon-glow avatar spin (`.avatar-ring.is-switching`).
- **In-Place Skill Expansion**: Spring logo zoom `scale(1.38)` (`0.42s cubic-bezier(0.34, 1.56, 0.64, 1)`) paired with `0.36s cubic-bezier(0.16, 1, 0.3, 1)` grid-row reveal.
- **Pointer Spotlight**: `requestAnimationFrame`-throttled `--mx/--my` radial highlight on `.card-wrap` hover (desktop pointers).
- **Reduced Motion**: `@media (prefers-reduced-motion: reduce)` collapses all animation/transition durations to `0.01ms` and disables smooth scroll.

## 8. Do's and Don'ts
- **Do**: Keep all colors in CSS variables; use inline SVGs for tool logos; maintain 44px+ touch targets; keep EN, CKB, and AR copy concrete and numbers/entity-grounded.
- **Do**: Preserve non-flipping LTR geometry when switching to Kurdish or Arabic, setting `dir="rtl"` only on text nodes.
- **Don't**: Use purple-to-blue gradients, glassmorphism blobs, or `rounded-2xl` everywhere.
- **Don't**: Use emoji icons as section markers.
- **Don't**: Include WhatsApp links or CTAs anywhere on the page (Phone +964 751 781 9424 and Email anasheewa@gmail.com only).
- **Don't**: Use a separate `#skillDetail` drawer below skills; each skill card must expand in-place.
- **Don't**: Use `transition: all` on elements or `filter: blur()` on moving elements.
- **Don't**: Leave any state without `:hover` and `:focus-visible` styling.

## 9. Responsive Behavior
- **Desktop / Tablet (> 440px)**: Centered `440px` stage with floating control bar aligned to stage width.
- **Mobile (≤ 600px / ≤ 380px)**: Zero horizontal overflow, `min-height: 44px` on all interactive buttons/links, `.lang-grid` collapses to `1fr` at `≤ 380px`, live clock hides at `≤ 380px` so the language switcher and Print PDF button never crowd.
- **Print (`@media print`)**: High-contrast white A4 layout; hides `.no-print` controls, expands all accordions and skill details, and forces `break-inside: avoid` on cards and items.
