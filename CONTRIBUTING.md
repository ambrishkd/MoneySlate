# Contributing to MoneySlate

Thank you for your interest in contributing to **MoneySlate**! We value clean, minimalist UX, precision engineering, and zero-bloat code.

## Branching Workflow

MoneySlate uses a two-branch release model:

- **`dev` (Beta):** Default integration branch (`moneyslate-beta.vercel.app`). **All contributor PRs must target `dev`.**
- **`main` (Production):** Stable production releases (`moneyslate.vercel.app`), promoted from `dev` by maintainers.

## Local Development Setup

1. **Fork and clone** the repository, then switch to `dev`:
   ```bash
   git checkout dev
   git checkout -b feat/your-feature-name
   ```
2. **Backend setup (`server/`):**
   ```bash
   cd server
   npm ci
   cp .env.example .env
   # Fill in your local MongoDB URI and JWT_SECRET in server/.env
   npm run dev
   ```
3. **Frontend setup (`client/`):**
   ```bash
   cd client
   npm ci
   npm run dev
   ```

## Quality Checks (Run Before Opening a PR)

Every PR is automatically checked by GitHub Actions CI. Run these locally first:

```bash
# Backend tests & security audit
cd server && npm test && npm audit --audit-level=high

# Frontend build & security audit
cd client && npm run build && npm audit --audit-level=high
```

## Commit Style

We follow [Conventional Commits](https://www.conventionalcommits.org/):

- `feat(client): ...` / `feat(server): ...` — new user-facing features
- `fix(client): ...` / `fix(server): ...` — bug fixes
- `test(server): ...` — adding or updating tests
- `docs: ...` — documentation updates
- `chore: ...` — tooling, dependencies, CI, or config changes

## Pull Request Guidelines

- Target the **`dev`** branch.
- Keep PRs focused on one issue or feature.
- Never commit `.env` files, secrets, or `node_modules/`.
- Include screenshots or short screen recordings for UI changes.
