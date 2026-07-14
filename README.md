# Marketplace AI Suite

A premium AI SaaS dashboard for marketplace sellers, built with React (Vite), Tailwind CSS, React Router, and Lucide icons. Includes three fully working mock-AI tools: Keyword Generator, Pricing Assistant, and Image Analyzer.

## Tech Stack

- React 18 + Vite
- Tailwind CSS (custom design tokens for the dark theme)
- React Router v6
- Lucide React icons
- No backend/API calls — all "AI" output is generated locally by deterministic mock engines in `src/utils/`

## Getting Started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Project Structure

```
src/
  components/
    layout/        Sidebar, Navbar, DashboardLayout (shared app shell)
    ui/             Reusable primitives: Card, Button, Input, Select, Badge,
                     ScoreRing, ProgressBar, CopyButton, PageHeader, Skeleton, StatCard
  pages/
    Dashboard.jsx           Overview with stats, tool shortcuts, activity feed
    KeywordGenerator.jsx    AI Tool 1
    PricingAssistant.jsx    AI Tool 2
    ImageAnalyzer.jsx       AI Tool 3
    Settings.jsx            Account settings
  data/
    categories.js   Structured mock datasets per product category
                     (perfumes, electronics, fashion, kitchen, beauty,
                     sports, jewelry, home, office) + marketplace fee table
  utils/
    keywordEngine.js   Builds the keyword report from category + seed
    pricingEngine.js   Computes price, fees, margin, ROI, break-even
    imageEngine.js      Computes quality scores from image metadata
    seededRandom.js     Deterministic PRNG so results are stable per input,
                         not random — same product always returns the same report
  hooks/
    useToast.jsx     Toast notification context used across all pages
```

## Design System

Colors, radii, shadows, and animations are defined once in `tailwind.config.js` and `src/index.css`, then reused everywhere via utility classes (`.glass-panel`, `.btn-gradient`, `.input-premium`, `.skeleton`, `.eyebrow`, etc.) — so every new page automatically matches the existing look.

| Token | Value |
|---|---|
| Background | `#09090B` |
| Card | `#18181B` |
| Primary | `#2563EB` |
| Secondary | `#3B82F6` |
| Success | `#22C55E` |
| Warning | `#F59E0B` |
| Danger | `#EF4444` |

Display font: Lexend · Body font: Inter · Mono/data font: JetBrains Mono (loaded via Google Fonts in `index.html`).

## Adding a Fourth Tool Later

1. Add a mock engine in `src/utils/`.
2. Add a category dataset entry in `src/data/categories.js` if it needs product-aware output.
3. Create a page in `src/pages/` using `PageHeader`, `Card`, `Input`/`Select`, `Button`, and the result-card patterns already used in the three existing tool pages.
4. Register the route in `App.jsx` and add a nav item in `components/layout/Sidebar.jsx`.

## Notes on the Mock AI Engine

- No external APIs are called. All logic runs client-side.
- Outputs are **deterministic** (seeded by the input values), not random — the same product title, marketplace, and inputs always produce the same report, which reads as intelligent rather than arbitrary.
- Category detection scans the product title for keyword matches against 9 built-in categories, falling back to a believable generic category when nothing matches.
