# Contributing to LUXA Explorer

Thank you for contributing to open-source, zero-backend infrastructure for the **LUXA Network (`luxa-1`)** and the broader Cosmos ecosystem. We welcome contributions from frontend engineers, validator operators, RPC/LCD providers, and technical writers.

---

## Ways to Contribute

### 1. Register Public Endpoints or Add Networks (`chains.json`)

- Add or update CORS-enabled LCD (`https://...`) and CometBFT RPC (`https://...`) endpoints in `chains.json`.
- Conform to the `Chain` and `Asset` interfaces defined in `src/types/chain.ts`.
- Place square, transparent PNG or SVG logos (`128x128` or `256x256`) inside `public/logos/<network-id>.png`.
- Set `"type"` accurately to `"mainnet"` or `"testnet"`.
- Ensure endpoints return valid `Access-Control-Allow-Origin` headers, as all queries execute directly from the user's browser.

### 2. TypeScript Migration & Code Modernization

- Help migrate remaining legacy `.js` / `.jsx` modules (`src/lib.js`, `src/keplr.jsx`, `src/pages.jsx`, `src/ui.jsx`) to strict `.ts` / `.tsx` using the shared types in `src/types/chain.ts`.
- Preserve `BigInt` precision when handling raw on-chain amounts (supporting both 6-decimal and 18-decimal chains) and use `fmtCompact` for summary UI cards.

### 3. Implement Roadmap Features

- **CosmWasm Contracts:** Code ID browser, contract state/query explorer, and execution history.
- **Governance Improvements:** Expand proposal details, deposit information, vote breakdowns, and support for additional Cosmos SDK governance versions.
- **Internationalization (i18n):** Multi-language UI support (English, Arabic, French, Spanish, Russian, and Turkish), including RTL layout support where applicable.
- **Validator Analytics:** Voting-power history charts, uptime/missed-blocks tracking, and commission breakdown.

### 4. UI/UX Polish & Resilience

- Improve mobile responsiveness and layout consistency across high-decimal networks.
- Enhance timeout/error handling and fallback behavior when public LCD endpoints are degraded.
- Expand universal search parsing (`block height`, `64-char tx hash`, account addresses `luxa1...`, and operator addresses `luxavaloper1...`).

---

## Local Development Workflow

1. **Fork & Clone**

   ```bash
   git clone https://github.com/<your-username>/luxa-explorer.git
   cd luxa-explorer
   npm install
   ```

2. **Create a Feature Branch**

   ```bash
   git checkout -b feat/your-feature-name
   ```

3. **Run the Development Server**

   ```bash
   npm run dev
   ```

4. **Run Pre-PR Checks (Required)**

   Before opening a Pull Request, verify that TypeScript types, the production build, and `chains.json` validation all pass locally:

   ```bash
   npm run typecheck
   npm run build
   python scripts/validate_chains.py
   ```

## Pull Request Standards

- **Focused Scope:** Keep each PR dedicated to a single network addition, bug fix, or feature.
- **Commit Messages:** Use clear, descriptive prefixes such as `feat:`, `fix:`, `chore:`, `docs:`, or `ci:`.
- **No Heavy Runtime Dependencies:** Keep the client bundle fast and dependency-light; avoid introducing backend servers or unnecessary UI frameworks.
- **Visual Verification:** For UI/CSS changes, attach before-and-after screenshots (desktop and mobile) in the PR description.
- **Endpoint Verification:** For `chains.json` updates, confirm that both `rpc` and `lcd` URLs are live, HTTPS-secured, and CORS-enabled.

## Need Help or Want to Coordinate?

- Browse open issues labeled **`good first issue`** or **`help wanted`** in the repository.
- Open a GitHub Issue before starting large architectural or multi-page features so we can align on design and scope
