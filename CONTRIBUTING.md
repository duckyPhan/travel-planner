# Contributing

## Development Setup

### Prerequisites

- Node.js 22 LTS
- pnpm — `npm install -g pnpm`
- Docker Desktop (for local Postgres and Redis)

### First-Time Setup

```bash
# Clone the repo
git clone <repo-url>
cd travel_planner

# Install dependencies
pnpm install

# Copy and configure environment variables
cp .env.example .env.local
# Edit .env.local with your values

# Start local services
docker compose up -d

# Run database migrations
pnpm prisma migrate dev

# Start dev server
pnpm dev
```

---

## Branch Naming

| Type | Pattern | Example |
|------|---------|---------|
| Feature | `feat/<short-description>` | `feat/cost-engine` |
| Bug fix | `fix/<short-description>` | `fix/weather-cache-key` |
| Chore / housekeeping | `chore/<short-description>` | `chore/update-deps` |
| Documentation | `docs/<short-description>` | `docs/contributing-guide` |

---

## Commit Style

Use [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add directional cost breakdown per day
fix: correct WMO rain detection range to include 95-99
chore: update pnpm lockfile
docs: add setup instructions to README
```

---

## Before Pushing

Run these locally before opening a PR:

```bash
pnpm typecheck    # TypeScript type check
pnpm test         # Unit tests (Vitest)
```

For E2E tests (optional on feature branches, required before merging to main):

```bash
pnpm dev &
pnpm test:e2e
```

---

## Project Context

The `.planning/` directory contains the project roadmap, requirements, and phase-by-phase plans. Reading it before starting work on a new area gives useful context on why decisions were made:

- [`.planning/ROADMAP.md`](.planning/ROADMAP.md) — phases and goals
- [`.planning/PROJECT.md`](.planning/PROJECT.md) — requirements and key decisions
- [`.planning/phases/`](.planning/phases/) — per-phase plans and summaries

---

## Pull Request Process

1. Branch from `main`
2. Keep PRs focused — one feature or fix per PR
3. Fill in the PR description with what changed and why
4. Ensure `pnpm typecheck` and `pnpm test` pass
5. Request review from a maintainer
