# Sweetly Found — Admin Dashboard (React JS clone)

A React (Vite) recreation of the Sweetly Found admin dashboard screenshots:
Overview, Baker Management, Order Management, Moderation & Categories,
Payments & Payouts, and Platform Settings — including the Order Details
and Baker Details side panels.

## Run locally

```bash
npm install
npm run dev
```

Then open the printed local URL (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output is generated in `dist/`.

## Tech stack
- React 19 + Vite
- react-router-dom (page navigation)
- lucide-react (icons)
- recharts (revenue chart)
- Plain CSS with CSS variables (no framework) matching the brand palette
  (deep wine/berry primary #7a0d3d, blush accents, off-white background).

## Project structure
```
src/
  components/   Sidebar, PageHeader, StatCard, StatusBadge, Layout,
                BakerDetailPanel, OrderDetailPanel, shared.css
  pages/        Dashboard, Bakers, Orders, Moderation, Payments, Settings
  data/         mockData.js (sample bakers, orders, transactions, etc.)
```

All data is mocked client-side in src/data/mockData.js — swap it for real
API calls when wiring up a backend.
