# Jachai — যাচাই (frontend prototype)

Startup validation platform for Bangladesh: founders post a product, real buyers vote, comment and place a ৳100 refundable deposit, and a Bangla/Banglish AI scores real demand. Built from the Aethermind 2026 pitch deck. **All data is dummy; no backend.**

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # self-check for the demand-score formula
npm run build
```

## Pages

| Route | What it shows |
|---|---|
| `/` | Landing: hero, market stats, 4-step flow, AI scoring, trending campaigns |
| `/explore` | Campaign feed with search, category filter and sort |
| `/campaign/:id` | Detail: progress, vote, share, ৳100 deposit modal (bKash/Nagad/Card), AI-tagged comments, score breakdown |
| `/launch` | 3-step campaign wizard: product → channels → review, with Bangla AI pitch |
| `/dashboard` | Founder view: KPIs, demand score sources, AI insights, Launch Track offers |

## Structure

```
src/
  components/   Navbar, Footer, CampaignCard, ProgressBar, ScoreRing, DepositModal, SmartImg
  pages/        Home, Explore, Campaign, Launch, Dashboard
  hooks/        useCountUp (stat counters on scroll)
  utils/        data.js (dummy data), score.js (intent weights + demand score), score.check.js
  styles/       global.css (tokens, base, buttons), components.css, pages.css
  assets/       logo mark
```

Demand score = (likes×1 + comments×3 + votes×5 + deposits×20) ÷ (goal × 20 × 1.25), capped at 100.

## Assets

- Photos: [Unsplash](https://unsplash.com/license) (hotlinked); falls back to [picsum.photos](https://picsum.photos) if one fails to load.
- Icons: [Lucide](https://lucide.dev) · Fonts: Space Grotesk, Inter, Hind Siliguri (Google Fonts).
- Partner names in the dashboard are placeholders.
