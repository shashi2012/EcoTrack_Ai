# 🌍 EcoTrack AI

Track your impact. Save the planet. A full-stack sustainability and carbon
footprint tracker built for a hackathon — clean code, fast setup, beautiful UI.

**Measure → Understand → Improve → Sustain**

## Features

- **Carbon Calculator** — transport, food, electricity, and water inputs produce a transparent daily footprint in kg CO₂.
- **Consequences Engine** — turns high-impact habits (heavy car use, high electricity, excess water) into plain-language environmental consequences.
- **Product Carbon Impact Checker** — search everyday products (iPhone, Jeans, Refrigerator...) and see their footprint + a real-world equivalent.
- **AI Sustainability Assistant** — a Gemini-powered chat that answers sustainability questions, grounded in the user's own footprint data.
- **Eco Challenges** — five daily challenges that award points, track carbon/water saved, and build a streak.
- **Dashboard** — Eco Score (0–100), badge (Eco Hero / Sustainable / Needs Improvement / High Impact), weekly + monthly Recharts trends.
- **Clerk Authentication** — sign up, sign in, protected routes, and a full user profile page.

## Tech Stack

Next.js 15 (App Router) · TypeScript · Tailwind CSS · MongoDB Atlas + Mongoose
· Clerk · Google Gemini API · Recharts · Framer Motion · React Hook Form

## Project Structure

```
ecotrack-ai/
├── app/
│   ├── page.tsx                  # Landing page
│   ├── layout.tsx                # Root layout (Clerk, fonts, Navbar/Footer)
│   ├── globals.css
│   ├── sign-in/[[...sign-in]]/   # Clerk sign-in
│   ├── sign-up/[[...sign-up]]/   # Clerk sign-up
│   ├── calculator/               # Carbon calculator + consequences
│   ├── product-checker/          # Product impact search
│   ├── assistant/                # Gemini chat assistant
│   ├── challenges/                # Daily eco challenges
│   ├── dashboard/                # Protected stats + charts
│   ├── profile/                  # Clerk UserProfile
│   └── api/
│       ├── calculate/route.ts        # POST → save + return footprint
│       ├── products/route.ts         # GET  → list/search products
│       ├── chat/route.ts             # POST → Gemini assistant reply
│       ├── challenges/route.ts       # GET  → today's completions
│       ├── challenges/complete/route.ts  # POST → complete a challenge
│       ├── dashboard/route.ts        # GET  → aggregated dashboard data
│       └── user/route.ts             # GET/POST → sync Clerk user to Mongo
├── components/                   # Navbar, Footer, CarbonCard, ImpactCard,
│                                  # ChallengeCard, DashboardStats, ProductSearch,
│                                  # ChatInterface, Charts, EarthVisual, SyncUser
├── lib/                          # mongodb.ts, carbon.ts, consequences.ts,
│                                  # gemini.ts, challenges-data.ts, product-seed.ts
├── models/                       # User, Activity, Challenge, Product (Mongoose)
├── scripts/seed-products.ts      # Seeds the products collection
├── middleware.ts                 # Clerk route protection
└── tailwind.config.ts
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Copy `.env.example` to `.env.local` and fill in your keys:

```bash
cp .env.example .env.local
```

| Variable | Where to get it |
|---|---|
| `MONGODB_URI` | [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) → Connect → Drivers |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` / `CLERK_SECRET_KEY` | [Clerk Dashboard](https://dashboard.clerk.com) → API Keys |
| `GEMINI_API_KEY` | [Google AI Studio](https://aistudio.google.com/app/apikey) |

### 3. Seed sample products

```bash
npm run seed
```

This populates the `products` collection with iPhone, Laptop, T-shirt, Jeans,
Shoes, Refrigerator, Air Conditioner, Plastic Bottle, and Coffee Cup. (The
product checker also has a built-in fallback to static data if you skip this
step, so the demo still works.)

### 4. Run the dev server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## How the Carbon Math Works

Kept intentionally simple and transparent (`lib/carbon.ts`):

- **Transport** (kg CO₂/km): Walking 0 · Bicycle 0 · Motorcycle 0.1 · Car 0.2 · Bus 0.08 · Train 0.04 · Flight 0.25
- **Food** (kg CO₂/day): Vegan 2 · Vegetarian 4 · Non-Vegetarian 8
- **Electricity**: `0.85 × units/month`
- **Water**: `0.002 × litres/day`
- **Eco Score**: `100 − (dailyFootprint × 4)`, clamped to 0–100
  - 90–100 → Eco Hero · 70–89 → Sustainable · 40–69 → Needs Improvement · 0–39 → High Impact

## Notes for Judges / Reviewers

- All Mongoose schemas are intentionally minimal — no over-engineering.
- The product checker and dashboard both degrade gracefully (static fallback
  data / empty states) so the demo never shows a blank error screen.
- Chat history is stored in `localStorage` per the spec; footprint context is
  fetched server-side from the user's latest `Activity` and injected into the
  Gemini prompt.
- Dark, glassmorphism UI with a custom "contour ring" animated Earth signature
  element instead of a generic 3D globe asset.

## Environment Variables Reference

```env
MONGODB_URI=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
GEMINI_API_KEY=
```

---

Built with 🌱 for a hackathon. Priority: beautiful UI > complex logic.
