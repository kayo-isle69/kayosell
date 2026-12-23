# KayoSell — DESIGN.md
*Inspired by Stripe's editorial financial clarity + Vercel's crisp hairline engineering precision.*

## Brand Identity
- **Product:** KayoSell (by **Kayo Creation**)
- **Promise:** Zero-subscription COD & E-Commerce Profit Engine + Instant Single-Product Storefront Builder (Built for Algeria's 58 Wilayas & Worldwide Sellers).
- **Voice:** Direct, numbers-first, practical, zero hype. Speaks real seller language (DZD, Stop Desk, Return Drag, Break-Even CPA, ROAS, WhatsApp closing).

## Color Tokens
- `--canvas`: `#ffffff`
- `--canvas-soft`: `#f6f9fc`
- `--canvas-subtle`: `#eef2f7`
- `--ink`: `#0d253d`
- `--ink-secondary`: `#425466`
- `--ink-muted`: `#697386`
- `--hairline`: `#e3e8ee`
- `--hairline-strong`: `#cbd5e1`
- `--primary`: `#533afd`
- `--primary-deep`: `#4129e0`
- `--primary-soft`: `#eef2ff`
- `--profit`: `#059669`
- `--profit-soft`: `#ecfdf5`
- `--warning`: `#d97706`
- `--warning-soft`: `#fffbeb`
- `--danger`: `#e11d48`
- `--danger-soft`: `#fff1f2`
- `--dark-surface`: `#0a1929`
- `--dark-card`: `#112236`
- `--dark-border`: `#1e3650`

## Typography
- **Latin Display & Body:** `'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif`
- **Arabic Display & Body (RTL):** `'Cairo', 'Plus Jakarta Sans', system-ui, sans-serif`
- **Financial & Metrics Mono:** `'JetBrains Mono', ui-monospace, SFMono-Regular, monospace` (`font-variant-numeric: tabular-nums`)

## Layout & Surface Rules
- Max container width: `1160px`, generous breathing room (`clamp(1rem, 3vw, 2rem)` horizontal padding).
- Atmospheric subtle indigo/emerald mesh gradient strictly confined to the top hero backdrop.
- Cards: `1px solid var(--hairline)`, `14px` radius, crisp subtle elevation on hover, zero neon glow spam.
- Mobile-first: Every calculator input, phone preview, payment modal, and blog post must render effortlessly at `360px` width (critical for Algerian & global mobile buyers arriving from Facebook/Telegram/TikTok).
- Full RTL parity: Switching to Arabic (`dir="rtl"`) cleanly flips flex directions, text alignments, and icons without layout breakage.
