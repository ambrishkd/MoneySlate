# Changelog

All notable changes to **MoneySlate** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-12-20

*First public open-source release of MoneySlate, promoted from the beta prototype into the permanent `MoneySlate` repository with a clean Conventional Commits history.*

### Added
- **Backend (Express 5 + Mongoose 9 + Zod):**
    - Trusted-email authentication with `httpOnly` JWT cookies and rate limiting.
    - Integer minor-unit transaction ledger API with single-pass `$facet` analytics.
    - Zero-DB `node:test` suites covering validators and security guards.
    - Environment variable template (`server/.env.example`).
- **Frontend (React 19 + Vite 6 + Tailwind CSS v4):**
    - Minimalist **Slate** ledger, **Quick-Entry Bar** with shorthand parser, and currency formatting.
    - **Flow & Rhythm** high-signal visual analytics.
    - Privacy-first **BYOK Gemini Audit Drawer** (browser-only API key).
    - Split-screen authentication, onboarding setup modal, and interactive **Guest Demo** mode.
    - Dynamic build-time version & environment badge () and branding tagline.
- **Deployment, CI & Open-Source Governance:**
    - Environment-driven `client/vercel.js` build-time API proxy for conflict-free `dev` (Beta) and `main` (Prod) deployments.
    - GitHub Actions CI workflow running `npm audit --audit-level=high`, backend tests, and frontend production builds on Node.js 22.
    - MIT `LICENSE`, `CONTRIBUTING.md`, `CHANGELOG.md`, launch-grade `README.md`, and GitHub Issue/PR templates.

### Fixed
- Restored `--color-line` CSS token mapping in `client/src/index.css`.
- Refined **Flow & Rhythm** subtitle copy to be user-friendly and jargon-free.

### Security
- Upgraded `mongoose` to v9 to resolve critical transitive `mongodb` driver vulnerabilities (`0 vulnerabilities` across both `server/` and `client/`).
