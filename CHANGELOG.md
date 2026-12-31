# Changelog

All notable changes to **MoneySlate** will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.1.0] - 2026-01-01

*Core Ergonomics & Global Precision — zero-decimal currencies, full transaction CRUD, keyboard-first autocomplete & shortcuts, privacy-first Slate Audit controls, and client unit tests in CI.*

### Added
- **Zero-Decimal & Multi-Currency Support (`#7`):**
    - Centralized currency metadata (`SUPPORTED_CURRENCIES`, `getCurrencyMeta`, `fromMinorUnits`) in `client/src/utils/currency.js` supporting `INR (₹)`, `USD ($)`, `EUR (€)`, `GBP (£)`, `JPY (¥, 0 decimals)`, and `KRW (₩, 0 decimals)`.
    - Made `toMinorUnits`, `formatMinorUnits`, `parseQuickEntry`, and `SetupModal` exponent-aware (`0` vs `2` decimals), and expanded `setupPreferencesSchema` on the server.
- **Edit / Update Transactions (Full CRUD):**
    - Added owner-scoped, Zod-validated `PATCH /api/v1/transactions/:id` (`updateTxSchema` + `updateTransaction` using Mongoose 9 `returnDocument: 'after'`), Guest Demo `PATCH` parity, and calm inline row editing (`✎`, `Enter` to save, `Esc` to cancel) for desktop and mobile.
- **Keyboard-First Tag Autocomplete & `?` Shortcut Overlay:**
    - Added `↑` / `↓` wrap-around navigation, `Tab` / `Enter` selection, and `Esc` dismissal to `#tag` autocomplete in `QuickEntryBar.jsx` with ARIA `listbox`/`option` semantics.
    - Added dismissible `ShortcutOverlay.jsx` modal toggled via global `?` shortcut and subtle footer trigger.
- **Rotating Calm Cold-Start Wake-Up Messages:**
    - Added `useWakeMessage` hook cycling reassuring micro-copy every `5s` (clamped at *"Almost there…"*) on the initial boot screen and auth submit button.
- **Slate Audit Privacy Toggle:**
    - Added unchecked-by-default **"Include entry descriptions"** checkbox in `AuditDrawer.jsx` (`Totals Only · Zero PII` by default; opting in unlocks Card #4 **Merchant & Habit Notes** with exact entry titles).
- **Client Unit Tests & Modernized CI:**
    - Added zero-dependency `node:test` suites (`client/tests/currency.test.js` and `client/tests/parseQuickEntry.test.js`, 12/12 passing) wired into `client-ci`.
    - Upgraded `actions/checkout` and `actions/setup-node` to `@v7` for native Node.js 24 support.
- **README Polish:** Added clickable silent looping MoneySlate hero animation banner.

### Changed
- **License:**: Relicensed MoneySlate from MIT to **GNU AGPLv3 (`AGPL-3.0-only`)** starting with `v1.1.0` to protect open-source reciprocity for hosted derivatives (`v1.0.0` remains under MIT).

### Fixed
- Defaulted `QuickEntryBar` `fallbackTime` to live local system time instead of a hardcoded `'14:30'`.
- Added global `window` `Escape` listener and `autoFocus` on inline transaction edit forms so keyboard `Esc` cancels reliably.
- Refined `AuthCard` registration placeholders (`Ambrish` / `ambrish@example.com`).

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
