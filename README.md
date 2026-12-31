<!-- Will swap href to YouTube trailer URL once uploaded -->
<p align="center">
  <a href="https://moneyslate.vercel.app" title="Watch the MoneySlate v1.0.0 Launch Trailer">
    <img src="https://github.com/user-attachments/assets/41615278-5950-450f-bc65-7df7e6cc50f7" alt="MoneySlate — Personal finance at the speed of a command line" width="100%" />
  </a>
</p>

# MoneySlate

**Human-crafted finance. Built for calm, not clicks.**

[![CI](https://github.com/ambrishkd/MoneySlate/actions/workflows/ci.yml/badge.svg)](https://github.com/ambrishkd/MoneySlate/actions/workflows/ci.yml)
[![License: AGPL v3](https://img.shields.io/badge/License-AGPL_v3-blue.svg)](LICENSE)
[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Express 5](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![Node.js 22](https://img.shields.io/badge/Node.js-22-339933?logo=node.js&logoColor=white)](https://nodejs.org/)

MoneySlate is an open-source, minimalist personal finance ledger designed to replace cluttered dashboards and multi-click expense forms with fast shorthand entry, calm visual analytics, and privacy-first AI audits.

- **Production (`main`):** [moneyslate.vercel.app](https://moneyslate.vercel.app)
- **Beta / Staging (`dev`):** [moneyslate-beta.vercel.app](https://moneyslate-beta.vercel.app)
- **No account required to explore:** Try the interactive **Guest Demo** directly from the landing screen.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/slate-hero-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/slate-hero-light.png" />
    <img src="docs/assets/slate-hero-light.png" alt="MoneySlate — Minimalist Slate Ledger and Quick-Entry Bar" width="100%" />
  </picture>
</p>

<details>
<summary><strong>📸 More Screenshots: Flow &amp; Rhythm Analytics &amp; Privacy-First BYOK Audit (Light &amp; Dark Mode)</strong></summary>
<br />
<table>
  <tr>
    <td width="50%" valign="top">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/assets/flow-rhythm-dark.png" />
        <source media="(prefers-color-scheme: light)" srcset="docs/assets/flow-rhythm-light.png" />
        <img src="docs/assets/flow-rhythm-light.png" alt="Flow & Rhythm High-Signal Visual Analytics" />
      </picture>
      <p align="center"><em>Flow &amp; Rhythm — High-Signal Visuals</em></p>
    </td>
    <td width="50%" valign="top">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="docs/assets/byok-audit-dark.png" />
        <source media="(prefers-color-scheme: light)" srcset="docs/assets/byok-audit-light.png" />
        <img src="docs/assets/byok-audit-light.png" alt="Privacy-First BYOK Gemini Audit Drawer" />
      </picture>
      <p align="center"><em>BYOK Gemini Audit Drawer (Key Stays in Browser)</em></p>
    </td>
  </tr>
</table>
</details>

---

## ✨ Why MoneySlate?

- **⚡ Zero-Click Shorthand Entry:** Type natural shorthand directly into the Quick-Entry Bar instead of fighting 6-field forms and dropdowns.
- **🧘 Calm, Non-Overwhelming UX:** A distraction-free **Slate** ledger paired with **Flow & Rhythm** high-signal visuals — your income, spending, and daily rhythm distilled at a glance.
- **🔒 Privacy-First BYOK AI Audits:** Run personalized **Slate Audits** using your own Google Gemini API key (Bring Your Own Key). Your key stays strictly in your browser and is never stored on MoneySlate's servers.
- **🧮 Engineered for Financial Precision:**
  - **Integer minor-unit accounting** (paise/cents) eliminates floating-point rounding drift.
  - **Single-pass MongoDB `$facet` analytics** keeps insights fast without redundant database round-trips.
  - **Hardened authentication** using `httpOnly` JWT cookies, strict Zod validation, and rate limiting.
  - **Zero-DB `node:test` suites** for validators and security guards, verified on every PR via GitHub Actions.

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React 19, Vite 6, Tailwind CSS v4 |
| **Backend** | Node.js 22, Express 5, Mongoose 9, Zod |
| **Database** | MongoDB Atlas |
| **AI (Optional BYOK)** | Google Gemini API (client-side BYOK) |
| **Testing & CI** | Native `node:test`, GitHub Actions (`npm audit` + tests + build) |

---

## 🚀 Local Development Setup

### Prerequisites
- **Node.js 22+** and **npm**
- A **MongoDB** connection string (MongoDB Atlas M0 free tier or local instance)

### 1. Clone the Repository
```bash
git clone https://github.com/ambrishkd/MoneySlate.git
cd MoneySlate
git checkout dev
```

### 2. Start the Backend (`server/`)
```bash
cd server
npm ci
cp .env.example .env
```

Update `server/.env` with your local values:
```env
PORT=4000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_strong_local_secret
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/
MONGODB_DB_NAME=db-ms-local
```

Run the server:
```bash
npm run dev
```

### 3. Start the Frontend (`client/`)
In a separate terminal:
```bash
cd client
npm ci
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 🧪 Running Tests & Quality Checks

```bash
# Backend zero-DB test suite + security audit
cd server
npm test
npm audit --audit-level=high

# Frontend production build + security audit
cd client
npm run build
npm audit --audit-level=high
```

---

## 🌿 Branching & Contributing

MoneySlate follows a two-branch release model:
- **`dev` (Beta):** Active integration branch. **All Pull Requests must target `dev`.**
- **`main` (Production):** Stable releases promoted from `dev`.

Want to contribute? Read [CONTRIBUTING.md](CONTRIBUTING.md) for commit conventions, setup details, and PR guidelines.

---

## 📄 License

Released under the [GNU AGPLv3](LICENSE). Copyright © 2026-2027 Ambrish Dubey.
