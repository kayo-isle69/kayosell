# KayoSell — Zero-Subscription COD & E-Commerce Profit Engine

Built with **Astro** by **Kayo Creation** (`kayo-creation.online`).

## Features
- **Live 58-Wilaya Algeria COD & Global E-Com Profit Simulator** (Stop-Desk vs Home Delivery, Return-Fee drag, Confirmation & Delivery rates, Max Break-Even CPL, ROAS).
- **Instant Single-Product Storefront Builder** (live mobile preview + standalone `$0/month` HTML export with Arabic RTL / French / English & 58-Wilaya auto-shipping calculator).
- **Ad Hooks & COD Confirmation Script Library** (Algerian Darja, Standard Arabic, French, English).
- **Astro Markdown News & Playbooks Blog** (`/blog`) + `/about` + Meta-compliant `/privacy` covering Kayo Creation's Facebook Publishing App.
- **Trilingual UI** (`EN` / `FR` / `AR` with full RTL support and `?lang=ar|fr|en` URL support).
- **Serverless Pro Access Code Verification** (`/api/unlock`) backed by Vercel Environment Variables (`KAYOSELL_PRO_CODES`).

## Local Development
```bash
npm install
npm run dev
npm run build
node tests/verify-site.mjs
```

## Security
Never commit `.env` files, API tokens, or access code lists. Set `KAYOSELL_PRO_CODES` as an environment variable in Vercel.
