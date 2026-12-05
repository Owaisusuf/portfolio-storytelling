# WebSasta Setup & Deployment Guide

## 1. Routes inside `owaisism.in`
- `https://owaisism.in/` — Independent personal site (`src/app/page.tsx`)
- `https://owaisism.in/websasta` — WebSasta public agency website (`src/app/websasta/page.tsx`)
- `https://owaisism.in/websasta/privacy` — Privacy policy (`src/app/websasta/privacy/page.tsx`)
- `https://owaisism.in/websasta/terms` — Terms & project conditions (`src/app/websasta/terms/page.tsx`)

## 2. Universal Email Setup (`websasta10@gmail.com`)
Enquiries and quick-email messages submit over HTTPS (`POST /api/websasta/leads`) handled by the Cloudflare Pages Function (`functions/api/websasta/leads.ts`), so they work across Android, iOS, Instagram in-app browsers, and desktop without relying on `mailto:`.

Configure one of the following in Cloudflare Pages Environment Variables:
1. **Resend (Recommended Free Tier):** Set `RESEND_API_KEY` and `WEBSISTA_EMAIL_FROM`.
2. **Web3Forms:** Set `WEB3FORMS_ACCESS_KEY`.
3. **Zero-Config FormSubmit Fallback:** When neither key is set, the function routes submissions to `https://formsubmit.co/ajax/websasta10@gmail.com` (click the one-time activation email sent to `websasta10@gmail.com` on the first test submission).

## 3. Cloudflare Pages Build Settings
- **Framework preset:** `Next.js (Static HTML Export)` (or `None`)
- **Build command:** `pnpm build` (or `npm run build`)
- **Build output directory:** `out` (also mirrored to `dist` automatically by `scripts/postbuild-cf.mjs`)
- **Functions directory:** `functions/` (auto-detected by Cloudflare Pages)

## 4. Adding Future Portfolio Projects
Edit `PORTFOLIO_PROJECTS` in `src/lib/websasta/config.ts` and place optimized `.webp` images under `public/websasta/projects/<project-slug>/`.
