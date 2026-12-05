# WebSasta Setup & Deployment Guide

## 1. Routes inside `owaisism.in`
- `https://owaisism.in/` — Independent personal site (`src/app/page.tsx`)
- `https://owaisism.in/websasta` — WebSasta public agency website (`src/app/websasta/page.tsx`)
- `https://owaisism.in/websasta/privacy` — Privacy policy (`src/app/websasta/privacy/page.tsx`)
- `https://owaisism.in/websasta/terms` — Terms & project conditions (`src/app/websasta/terms/page.tsx`)

## 2. Universal Email Setup (`websasta10@gmail.com`)
Enquiries and quick-email messages submit over HTTPS (`POST /api/websasta/leads`), so they work across Android, iOS, Instagram in-app browsers, and desktop without relying on `mailto:`.

Configure one of the following in `.env.local` and your host (e.g. Vercel):
1. **Resend (Recommended Free Tier):** Set `RESEND_API_KEY` and `WEBSISTA_EMAIL_FROM`.
2. **Gmail SMTP:** Enable 2-Step Verification on Google Account, generate an **App Password**, and set `SMTP_HOST=smtp.gmail.com`, `SMTP_PORT=465`, `SMTP_USER=websasta10@gmail.com`, `SMTP_PASS=<app-password>`.
3. **Web3Forms:** Set `WEB3FORMS_ACCESS_KEY`.
4. **Zero-Config FormSubmit Fallback:** When none of the above keys are set, the server routes submissions to `https://formsubmit.co/ajax/websasta10@gmail.com` (click the one-time activation email sent to `websasta10@gmail.com` on the first test submission).

## 3. Adding Future Portfolio Projects
Edit `PORTFOLIO_PROJECTS` in `src/lib/websasta/config.ts` and place optimized `.webp` images under `public/websasta/projects/<project-slug>/`.
