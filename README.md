# FreshFlow

**Your kitchen, predicted.** — A premium food management platform for inventory tracking, meal planning, grocery lists, expiry alerts, and nutrition analytics.

![FreshFlow](https://images.unsplash.com/photo-1498837167922-ddd27525cd41?w=1200&h=400&fit=crop)

## Features

- **Smart Dashboard** — Freshness overview, expiry countdown rings, AI-style "cook tonight" suggestions
- **Inventory Manager** — Grid/list views, drag-to-reorder, filter/sort, quick-add modal
- **Meal Planner** — Drag-and-drop weekly calendar with flip-card nutrition info
- **Smart Grocery List** — Auto-generated from meal plans & low stock, swipe-to-delete, animated checkboxes
- **Recipe Discovery** — Masonry grid, filter chips, step-by-step cooking mode
- **Analytics** — Waste reduction charts, spending trends, category breakdowns
- **Settings** — Theme switcher (light/dark), notification toggles, profile management

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14, React 18, TypeScript, Tailwind CSS |
| Animation | Framer Motion |
| State | Zustand (persisted), TanStack React Query |
| Charts | Recharts |
| Backend | Next.js API Routes, Prisma ORM |
| Database | PostgreSQL |
| Auth | JWT + refresh tokens |
| Deploy | Docker, docker-compose |

## Design System

Warm editorial palette — terracotta, cream, deep charcoal, olive, amber accents.

- **Display font:** Fraunces (serif)
- **Body font:** DM Sans
- **Spacing:** 8pt grid
- **Radius:** 12–16px consistent rounding
- **Motion:** Custom cubic-bezier curves, spring physics, `prefers-reduced-motion` support

## Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL (or use Docker)

### Local Development

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env

# Start PostgreSQL (Docker)
docker compose up db -d

# Push schema & seed data
npm run db:push
npm run db:seed

# Start dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) for the landing page.

Open [http://localhost:3000/app/dashboard](http://localhost:3000/app/dashboard) for the app.

### Seed Credentials

| Email | Password |
|-------|----------|
| sarah@freshflow.app | password123 |

### Docker (Full Stack)

```bash
docker compose up --build
```

## Project Structure

```
src/
├── app/
│   ├── page.tsx              # Landing page
│   ├── app/                  # Authenticated app routes
│   │   ├── dashboard/
│   │   ├── inventory/
│   │   ├── meal-planner/
│   │   ├── grocery/
│   │   ├── recipes/
│   │   ├── analytics/
│   │   └── settings/
│   └── api/                  # REST API routes
│       ├── auth/
│       ├── inventory/
│       └── recipes/
├── components/
│   ├── ui/                   # Design system (Button, Card, Input, etc.)
│   ├── landing/              # Landing page sections
│   ├── app/                  # App shell (sidebar, header)
│   └── motion/               # Animation utilities
├── data/mock-data.ts         # Realistic seed/mock data
├── store/app-store.ts        # Zustand global state
├── lib/                      # Utils, auth, prisma
├── providers/                # Theme, React Query providers
└── types/                    # TypeScript interfaces
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/refresh` | Refresh access token |
| GET | `/api/inventory` | List inventory (auth required) |
| POST | `/api/inventory` | Add inventory item |
| GET | `/api/recipes` | List recipes |

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run db:push` | Push Prisma schema to DB |
| `npm run db:seed` | Seed database with sample data |
| `npm run db:studio` | Open Prisma Studio |

## License

MIT
