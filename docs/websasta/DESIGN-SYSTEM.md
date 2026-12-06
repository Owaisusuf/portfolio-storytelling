# WebSasta Design System (Derived from Kokabe Studio Reference)

## 1. Colour Palette & Surface Tokens

### Dark Mode (Default — Editorial Studio Canvas)
| Token | Hex / Value | Usage |
|---|---|---|
| `--ws-bg` | `#0e0f11` | Primary page canvas & hero base |
| `--ws-surface` | `#16181c` | Elevated panels, form fields, subtle containers |
| `--ws-surface-hover` | `#212121` | Service row hover tint |
| `--ws-drawer-nav` | `#111111` | Fullscreen menu left navigation surface |
| `--ws-drawer-info` | `#1d1d1d` | Fullscreen menu right contact column |
| `--ws-ink` | `#f5f1e8` | Primary editorial headline ink (warm ivory off-white) |
| `--ws-ink-strong` | `#ffffff` | Pure white accents, active borders, inverted button fills |
| `--ws-muted` | `rgba(245, 241, 232, 0.72)` | Secondary body copy & descriptions |
| `--ws-subtle` | `rgba(245, 241, 232, 0.48)` | Eyebrows, dividers, subtle metadata |
| `--ws-border` | `rgba(255, 255, 255, 0.12)` | Hairline horizontal rules & architectural borders |
| `--ws-border-strong` | `rgba(255, 255, 255, 0.34)` | Outlined pill borders & active controls |
| `--ws-accent` | `#d0ff00` | Restrained WebSasta lime highlight (used sparingly on micro-accents & active focus indicators, preserving dark luxury restraint) |
| `--ws-cobalt` | `#2f45ff` | Brand link / focus highlight when paired with warm paper |
| `--ws-spotlight-bg` | `#f6f1e7` | Warm editorial spotlight card surface (dark ink `#080F1D`) |

### Light Mode (`html[data-theme="light"]` — Warm Bone Paper)
| Token | Hex / Value | Usage |
|---|---|---|
| `--ws-bg` | `#f4efe6` | Warm bone architectural canvas (WebSasta paper blend) |
| `--ws-surface` | `#ebe4d8` | Elevated inputs & secondary surfaces |
| `--ws-surface-hover` | `#e5ddd0` | Service row hover highlight |
| `--ws-ink` | `#080F1D` | WebSasta midnight navy ink |
| `--ws-ink-strong` | `#0e0f11` | Strong dark headlines & button fills |
| `--ws-muted` | `rgba(8, 15, 29, 0.72)` | Secondary copy |
| `--ws-border` | `rgba(8, 15, 29, 0.12)` | Hairline borders |
| `--ws-accent` | `#2f45ff` | Electric editorial cobalt accent (from Kokabe light mode) |

## 2. Typography Scale
- **Primary Font Family:** `"Plus Jakarta Sans"` (`400`, `500`, `600`, `700`) via `next/font/google` — geometric double-storey sans closely matching Gilroy's proportions, apertures, and tight display kerning.
- **Scale & Metrics:**
  - **Hero `<h1>`:** `clamp(2.75rem, 5.8vw, 5.5rem)` (`44px` mobile -> `88px` desktop), weight `400`/`500`, `line-height: 0.92`, `letter-spacing: -0.05em`.
  - **Section `<h2>` (Featured Work, Services, Pricing):** `clamp(2.35rem, 5vw, 4.5rem)` (`38px` -> `72px`), weight `500`, `line-height: 0.95`, `letter-spacing: -0.04em`.
  - **Centered Showcase Heading (`Industries`, `Process`):** `clamp(1.75rem, 3vw, 3rem)` (`28px` -> `48px`), weight `500`, `letter-spacing: -0.025em`.
  - **FAQ Display Heading:** `clamp(2rem, 3.4vw, 2.875rem)` (`32px` -> `46px`), weight `700`, `letter-spacing: -0.04em`.
  - **Footer Giant CTA (`CONTACT US`):** `clamp(2.625rem, 7vw, 6rem)` (`42px` -> `96px`), weight `600`, `line-height: 0.98`, `letter-spacing: -0.03em`.
  - **Service Row Oversized Title:** `clamp(2rem, 5.4vw, 5.5rem)`, weight `500`, `line-height: 0.95`, `letter-spacing: -0.04em`.
  - **Body Copy:** `15px–17px`, weight `400`, `line-height: 1.5`.
  - **Eyebrows / Micro Labels:** `12px–13px`, uppercase, `letter-spacing: 0.16em`, weight `500`.

## 3. Layout & Spacing System
- **Container Max Width:** `1320px` (matching Kokabe `.container`), horizontal padding `16px` mobile / `24px` tablet / `32px` desktop. Hero & Full-bleed Featured Stage span `100%` viewport width with `clamp(24px, 6.5vw, 110px)` content gutters.
- **Section Vertical Rhythm:** `88px`–`120px` desktop section breathing room, `56px`–`72px` mobile.
- **Border Radii Rules:**
  - Navigation pills & CTA buttons: `999px`
  - Circular icon controls & social buttons: `50%` (`44px`, `48px`, `52px`, `60px`)
  - Interactive Featured Work cards: `14px`
  - Architectural Grid tiles (`Industries & Live Clients`): `0px` (sharp hairline cells, Kokabe logo-bank fidelity)
  - FAQ accordion items & dark form inputs: `12px`

## 4. Motion Choreography
- **Hero Content Stagger:** Fade-up `translateY(28px)` -> `0` with `cubic-bezier(0.22, 1, 0.36, 1)` over `0.75s` (staggered `60ms` / `120ms`).
- **Featured Stage Reveal:** `clip-path: inset(4% 3% round 24px)` -> `inset(0 round 0)` over `0.9s cubic-bezier(0.65, 0, 0.2, 1)` on viewport intersection.
- **Hover Transitions:** Buttons scale subtly `active:scale(0.97)`; cards lift `translateY(-6px)` over `280ms`; grid tiles flip cleanly `#ffffff` (`240ms`); arrows rotate/nudge diagonally (`+2px, -2px`).
- **Drawer Transition:** `clip-path: inset(0 100% 0 0)` -> `inset(0 0 0 0)` over `0.6s cubic-bezier(0.83, 0, 0.17, 1)`.
- **Accessibility:** Full `@media (prefers-reduced-motion: reduce)` disable/instant fallback so all content remains 100% visible with zero trap.
