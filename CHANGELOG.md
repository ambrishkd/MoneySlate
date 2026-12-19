# Changelog

All notable changes to **MoneySlate** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Open-source governance suite: MIT `LICENSE`, `CONTRIBUTING.md`, `CHANGELOG.md`, and GitHub Issue/PR templates.
- GitHub Actions CI workflow (`.github/workflows/ci.yml`) running `npm audit --audit-level=high`, backend `node:test` suites, and frontend production builds on Node.js 22.
- Launch-grade `README.md` documenting USPs, architecture, local setup, and branching workflow.

### Fixed
- Restored `--color-line` CSS token mapping in `client/src/index.css`.
- Refined **Flow & Rhythm** subtitle copy to be user-friendly and jargon-free.

## [1.0.0] - Pending Release

*Promoted from the initial beta prototype into the permanent open-source `MoneySlate` repository with a clean Conventional Commits history.*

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

### Security
- Upgraded `mongoose` to v9 to resolve critical transitive `mongodb` driver vulnerabilities (`0 vulnerabilities` across both `server/` and `client/`).
