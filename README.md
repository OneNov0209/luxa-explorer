<img width="1348" height="626" alt="image" src="https://github.com/user-attachments/assets/45e51a27-dfaf-4cc6-a4a4-aa2a91bd77a1" />


# LUXA Explorer (React)

Open-source, zero-backend block explorer for the **LUXA Network (`luxa-1`)** and the broader Cosmos ecosystem, built with React, Vite, TypeScript, and React Router. It reads directly from public Cosmos SDK LCD (REST) endpoints—no backend or indexer required.

**Supported Networks out of the box:** LUXA (`luxa-1`), Osmosis (`osmosis-1`), Cosmos Hub (`cosmoshub-4`), Celestia (`celestia`), Akash (`akashnet-2`), and Injective (`injective-1`).

**Key Features:**
- **Live Network Dashboard:** Chain metadata strip, live block height, average block time, active validators, total supply, bonded/not-bonded tokens (`K`/`M`/`B` compact formatting with full-precision tooltips), and real-time recent block stream.
- **Full Chain Inspection:** Blocks, transactions (messages, memos, gas, error logs), active validators with voting-power distribution bars, accounts (native & IBC-resolved balances, delegations), and live IBC channels with counterparty resolution.
- **Keplr Wallet Integration:** One-click chain suggestion (`experimentalSuggestChain`), wallet connection, balance preview, quick account lookup, and staking actions (delegate, undelegate, and claim rewards).
- **Governance:** Browse and filter proposals, review vote tallies, and submit votes through Keplr using the chain's available governance API.
- **Developer & CI Tooling:** Gradual TypeScript support (`src/types/chain.ts`) and an automated Python schema/logo/endpoint validator (`scripts/validate_chains.py`).

## Run locally

```bash
npm install
npm run dev
```

### Type-checking & Chain Validation

```bash
npm run typecheck                  # Verify TypeScript types (tsc --noEmit)
python scripts/validate_chains.py  # Validate chains.json schema, logos, and endpoints
```

## Build and deploy

```bash
npm run build   # output in dist/
```

Cloudflare Pages / Vercel / Netlify: build command `npm run build`, output directory `dist`.
The LCD server must send CORS headers (`Access-Control-Allow-Origin`) or the browser will block the requests.

## Add another network

Open `chains.json` and add a new object to the array. Make sure to separate entries with a comma and match the `Chain` interface in `src/types/chain.ts`:

```json
{
  "id": "network-id",
  "name": "Network Name",
  "chainId": "chain-id-1",
  "type": "mainnet",
  "prefix": "prefix",
  "denom": "ubase",
  "display": "SYMBOL",
  "decimals": 6,
  "lcd": "https://network-lcd-address",
  "rpc": "https://network-rpc-address",
  "logo": "/logos/network-id.png"
}
```

Replace the example values with the network's details and add its logo to `public/logos/`. Set `"type"` to `"testnet"` to show the network in the Testnet tab.

### Adding a Chain Logo

1. Place a square logo image (`PNG` or `SVG`, recommended `128x128` or `192x192`) inside `public/logos/` (e.g. `public/logos/osmosis.png`).
2. Set `"logo": "/logos/<filename>"` on your chain object in `chains.json`.
3. If `logo` is omitted or fails to load, the explorer automatically falls back to displaying the chain name.

## Roadmap

- [x] Home, blocks, transactions, validators, accounts, IBC channels
- [x] Governance proposals, vote tallies, and Keplr voting
- [x] Multi-chain directory (Mainnet/Testnet) & Keplr wallet integration
- [x] TypeScript interfaces (`src/types/chain.ts`) & Python `chains.json` CI validator
- [ ] Migrate remaining `.js`/`.jsx` modules (`lib.js`, `keplr.jsx`, `pages.jsx`) to TypeScript
- [ ] CosmWasm contracts viewer
- [ ] Six interface languages (i18n)
- [ ] Voting-power history chart

## Contributing & Validator Participation

`luxa-explorer` is built as an open-source, community-maintained explorer for **`luxa-1`** and the broader Cosmos ecosystem. Validators, RPC providers, and developers are invited to participate:

- **Add Your Public RPC/LCD Endpoints or Network:** Fork this repository, update `chains.json` with your CORS-enabled LCD/RPC endpoints (plus a logo in `public/logos/`), run `python scripts/validate_chains.py`, and open a Pull Request.
- **Host a Validator Mirror:** Deploy your own instance on Cloudflare Pages, Vercel, or Netlify (`npm run build` → `dist/`) and share your mirror URL in our community channels.
- **Build Roadmap Features & TypeScript Migrations:** Pick an open `good first issue` or a feature from the **Roadmap** above (TypeScript migration, CosmWasm contract viewer, multi-language i18n, or voting-power charts) and submit a PR.

See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup, CORS requirements, and Pull Request guidelines.

## License

Apache-2.0

## Ecosystem Contributors

Validators and community builders who contributed networks, RPC/LCD endpoints, or code to **LUXA Explorer**:

| Validator / Contributor | Role | Contribution |
| :--- | :--- | :--- |
| **Yassine Ouaadil** | Founder & Lead Architect (`luxa-1`) | Core Protocol, Explorer & Architecture |

> **Want to add your name?** Open a pull request editing [`public/contributors.json`](public/contributors.json). Add an entry with only `name`, `role`, `github` (your GitHub profile URL), and `contribution`..
