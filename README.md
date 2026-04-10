# Vietnam Local AI Travel Planner

A web app that helps local travelers in Vietnam create a complete holiday travel plan — even with no prior planning experience. Provide a destination, date window, and optionally a budget and start city, and the app returns one best AI-generated itinerary.

**Core value:** Anyone can get a useful, complete Vietnam holiday plan quickly without needing prior planning experience.

---

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 15.x | Web framework (SSR, routing, server actions) |
| Node.js | 22 LTS | Runtime |
| PostgreSQL | 16.x | Primary relational store |
| Redis | 7.x | Cache and rate-limit counters |
| OpenAI Responses API | current | LLM generation and structured outputs |
| Prisma | 6.x | Type-safe DB access and migrations |
| Zod | 3.x | Runtime schema validation |

---

## Prerequisites

- [Node.js 22 LTS](https://nodejs.org/)
- [pnpm](https://pnpm.io/) — `npm install -g pnpm`
- [Docker Desktop](https://www.docker.com/products/docker-desktop/) — for local Postgres and Redis

---

## Quick Start

```bash
# 1. Clone
git clone <repo-url>
cd travel_planner

# 2. Install dependencies
pnpm install

# 3. Set up environment variables
cp .env.example .env.local
# Edit .env.local and fill in required values

# 4. Start local services (Postgres, Redis)
docker compose up -d

# 5. Run database migrations
pnpm prisma migrate dev

# 6. Start the dev server
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to use the app.

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

See [`.env.example`](.env.example) for all required and optional variables.

---

## Running Tests

```bash
# Unit tests
pnpm test

# Type check
pnpm typecheck

# E2E tests (requires dev server running)
pnpm dev &
pnpm test:e2e
```

---

## Project Structure

```
src/
├── app/                  # Next.js app directory (pages, layouts, API routes)
├── components/
│   └── planner/          # Planner UI components
└── lib/
    ├── planner/          # Trip planning contracts, schemas, generation
    ├── retrieval/        # Local destination context data
    ├── tools/            # External API integrations (weather, etc.)
    └── policy/           # Itinerary validation rules
.planning/                # Project roadmap, requirements, and phase plans
```

---

## Roadmap

See [`.planning/ROADMAP.md`](.planning/ROADMAP.md) for the full phase-by-phase plan.

Current progress:
- [x] Phase 1: Planner Foundation
- [x] Phase 2: Feasibility and Grounding
- [ ] Phase 3: Cost and Transparency Layer
- [ ] Phase 4: Plan Consumption Experience

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for development setup and contribution guidelines.

---

## License

[MIT](LICENSE)
