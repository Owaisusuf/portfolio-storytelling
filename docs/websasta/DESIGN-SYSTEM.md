# WebSasta Design System (Derived from Kokabe Studio Reference)

## 1. Colour Palette & Surface Tokens

### Dark Mode (Default — WebSasta Midnight Navy Canvas)
| Token | Hex / Value | Usage |
|---|---|---|
| `--ws-bg` | `#080F1D` | Midnight Navy — Primary background |
| `--ws-surface` | `#111C2D` | Deep Slate — Secondary dark surfaces, panels, showcase frames |
| `--ws-surface-hover` | `#17253B` | Deep Slate row hover highlight |
| `--ws-drawer-left` | `#080F1D` | Fullscreen menu left navigation surface |
| `--ws-drawer-right` | `#111C2D` | Fullscreen menu right contact column |
| `--ws-ink` | `#FFFFFF` | Pure White — Headlines & primary typography |
| `--ws-muted` | `#AAB4C2` | Cool Grey — Secondary text & eyebrows |
| `--ws-border` | `rgba(170, 180, 194, 0.16)` | Subtle hairline horizontal rules & architectural borders |
| `--ws-accent` | `#D0FF00` | Neon Lime — Brand accent, CTAs & active highlights |
| `--ws-pill-ink` | `#080F1D` | Midnight Navy high-contrast ink inside `#D0FF00` CTAs |

### Light Mode (`html[data-theme="light"]` — Off White Studio Paper)
| Token | Hex / Value | Usage |
|---|---|---|
| `--ws-bg` | `#F5F6F2` | Off White — Light backgrounds |
| `--ws-surface` | `#FFFFFF` | Pure White elevated inputs & cards |
| `--ws-surface-hover` | `#EAECE5` | Soft off-white row hover |
| `--ws-ink` | `#080F1D` | Midnight Navy primary typography |
| `--ws-muted` | `#475569` | High-contrast secondary slate |
| `--ws-pill-bg` | `#D0FF00` | Neon Lime primary CTAs with `#080F1D` ink |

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
