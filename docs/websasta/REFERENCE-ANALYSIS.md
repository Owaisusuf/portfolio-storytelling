# Reference Analysis — `https://kokabestudio.com/`

Reverse-engineered via live Chrome DevTools MCP (`get_css_styles`, `get_network_request`, `take_snapshot`, `take_screenshot`, and session screen recordings).

## 1. Environment & Tooling Notes
- Captured at `1920x1080`, `1440x900`, `1280x800`, `1024x768`, `768x1024`, `390x844`, and `375x812`.
- Full-page scroll behavior observed across dark mode (default `#0e0f11`) and light mode (`#f4efe6` via `html[data-theme="light"]`).
- Observed accessibility gap in reference: `.menu-icon` uses a clickable `<div>` without `role="button"` or keyboard activation; WebSasta will improve this with a native `<button>`, keyboard Escape, focus ring, and `prefers-reduced-motion` safety.

## 2. Stack & Libraries Observed
- Rendered HTML/PHP (`8.1.34`) + Bootstrap 5 grid utilities + Swiper slider + GSAP (`ScrollTrigger`, `ScrollSmoother`, `SplitText`) + custom modular JS (`theme-toggle.js`, `home-services-reveal.js`, `home-featured-work.js`, `home-reels-coverflow.js`, `logo-bank.js`, `home-social.js`).
- Typography: Custom `"Gilroy"` OTF family (`300`, `400`, `500`, `600`, `700`).

## 3. Exact Reference Section Order (`1440x900`)
| # | Section | Measured Dimensions / Spacing | Visual & Interaction Architecture |
|---|---|---|---|
| 0 | **Header Navbar & `.hamenu` Drawer** | `position: absolute; top: 30px; height: 44px` (`fixed` `74px` blurred header on scroll `.nav-scroll`) | Left white wordmark; Right `Start Project ↗` solid white pill (`149x34`, `rounded-full`), `44px` circular sun/moon theme toggle, 3-line menu trigger. `.hamenu` opens fullscreen via `clip-path: inset(0 100% 0 0)` -> `inset(0 0 0 0)` over `0.7s`. |
| 1 | **Hero Full-Bleed Showcase (`#home-projects`)** | `1440 x 1168px` (`900px` `100svh` canvas + `268px` bottom pill CTA band) | Full-bleed edge-to-edge showcase media with directional dark vignette gradient. Bottom-left editorial copy block: `13px` tracked uppercase eyebrow, `86.4px` (`-0.05em`) tight display heading (`line-height: 0.88`), `15px` concise description, underlined text CTA (`View Project`). Bottom-right circular utility control (`46px` glassmorphic button). Centered `Check Our Portfolio ↗` outlined pill below hero. |
| 2 | **Featured Work Stage (`.kok-featured-work`)** | `padding: 110px 0 0`, interactive stage `height: clamp(560px, 82vh, 820px)` | Top header row (`Featured Work` `72px` `-0.04em` + `View All Work ↗` pill). Stage uses `clip-path: inset(6% 4% round 28px)` -> `0` entrance. Left column (`min(44%, 560px)`): `28px` hairline rule, metadata, bold uppercase display title (`54.72px`, `700`), concise copy, circular arrow pill button (`VIEW PROJECT`). Right column (`left: 50%` bleeding off right edge): row of `2:3` poster cards (`-6px` hover lift, click expands card smoothly into stage background). Bottom nav: two `52px` arrows, `2px` progress track, large `01` numeric counter. |
| 3 | **Our Services (`.kok-home-services`)** | `padding: 120px 0 140px`, 7 full-width hairline rows (`padding: 30px`) | Header (`Our Services` `72px` + `Start a Project ↗` pill). Each row spans full container width between `rgba(255,255,255,0.1)` hairlines: oversized fitted left title (`80–106px`, `500`, `-0.04em`), right-aligned 2-line description (`16px`, muted 72%), and `60px` circular icon badge (`margin-left: 150px` on desktop). Hover tints row to `#212121` (`#e9e2d6` light mode) and highlights title. |
| 4 | **Social Media Showcase (`.khs`)** | `padding: 96px 0 72px`, stage `height: clamp(520px, 52vw, 660px)`, `border-radius: 20px` | Full-width atmospheric backdrop with centered cream polaroid spotlight card (`#f6f1e7`, `#14321f` ink, `width: clamp(236px, 24vw, 310px)`) showing `4:3` image, bold heading, 3 metadata rows, and dark pill link. Left 7 progress indicator bars + right 2 `44px` arrows. |
| 5 | **3D Reels Coverflow (`.home-reels-section`)** | Centered `54px` title, portrait `9:16` cards (`--w: clamp(230px, 21vw, 330px)`) | 3D overlapping coverflow stack (`scale(1)` center -> `0.84` adjacent -> subtle glow aura behind center). Bottom centered prev/counter/next bar (`01 / 14`). |
| 6 | **Logo Banks (`Our Partners` & `Brands we have built`)** | **5-column** crisp grid, square/unrounded tiles (`254.4px x 118px`, `border-radius: 0`) | Subtle `rgba(255,255,255,0.02)` surfaces with `VISIT ↗` micro-label and monochrome logo at rest. Hover flips card background to solid `#ffffff` (`#0e0f11` in light mode) with crisp dark ink and original asset contrast. |
| 7 | **Ask Us Anything FAQs (`.kok-home-faqs`)** | `padding: 56px 0 72px`, centered `660px` column | Centered `46px` bold heading (`-0.04em`), subtitle, 7 single-column rounded dark surfaces (`border: 1px solid rgba(255,255,255,0.12)`), right circular `+` / `−` icon, item 1 open by default. Centered `Start a Project ↗` pill CTA below. |
| 8 | **Footer (`.footer-sa`)** | `height: ~781px`, `padding-bottom: 80px` | Giant centered uppercase display link (`CONTACT US`, `clamp(42px, 7vw, 96px)`, `600`, `-0.03em`). Below: 3-column contact strip (`Logo + solid white WhatsApp pill` \| `Location + 5 circular 48px social icons` \| `Inquiry Email + Phone`). Sub-footer with hairline top rule, brand statement left, inline links right. Bottom-right scroll progress ring. |

## 4. Responsive Adaptation Observed (`390x844`, `375x812`, `768x1024`)
- Tablet/mobile stacks `.kok-home-services__item` cleanly (`title` scales down to `45px`, description stacks below alongside icon).
- Featured Work stacks left info above horizontal scrolling strip of `104px`-wide thumbnail cards + `44px` prev/next controls (`min-height: 660px`).
- At `375x812`, navbar `.topnav` wraps cleanly below logo if unconstrained — WebSasta will keep compact horizontal mobile header alignment so it never crowds small viewports.
- Footer collapses 3-column contact info cleanly into left-aligned vertical stack above sub-footer.
