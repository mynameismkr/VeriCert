# VeriCert
Academic prototype for exact-file credential verification. No real student data. The administrator authorizes issuer wallets; the registry stores SHA-256 hashes, issuer addresses, timestamps and revocation status. Removal of issuer permissions blocks future issuance but does not invalidate previous credentials automatically; administrator can revoke them. A registered file is not proof of the underlying academic claim.

## Windows PowerShell
From repository root: `npm install`, `npm run compile`, `npm test`. Keep `npm run node` running in terminal A. In terminal B run `npm run deploy:local`. This generates frontend/app/deployment.json. In terminal C run `cd frontend`, `npm install`, `Copy-Item .env.example .env.local`, `npm run dev`. Open http://localhost:3000. Add MetaMask network RPC http://127.0.0.1:8545, chain ID 31337, ETH. Import the first printed Hardhat account private key into a dedicated test wallet ONLY. Never use these public keys on real networks. Download original.pdf and modified.pdf from http://localhost:3000/original.pdf and /modified.pdf. Register original, verify original, verify modified, revoke original, verify original again. Test unauthorized wallet too.

## Sepolia
Create a dedicated test wallet, obtain faucet ETH, copy .env.example to .env and fill RPC URL, private key and Etherscan API key locally. Run `npm run deploy:sepolia`. Verify using `npx hardhat verify --network sepolia ADDRESS`. Replace frontend/.env.local RPC with a browser-compatible Sepolia RPC URL. Do not expose private keys or secret RPC credentials in NEXT_PUBLIC variables. Upload only fictional original.pdf to IPFS using Pinata; copy CID into NEXT_PUBLIC_SAMPLE_IPFS_CID. Restart frontend and test. Run `npm run build` inside frontend. Commit generated deployment.json and lockfiles, not .env files. Import GitHub repo into Vercel, root directory frontend, set public RPC and sample CID environment variables. Test hosted site. Record actual URLs below.

- Contract address: pending
- Explorer URL: pending
- Live demo: pending
- IPFS CID: pending
- Test results: pending

## Architecture
```mermaid
flowchart TD
 A[Browser Next.js] --> B[Local SHA-256 hashing]
 B --> C[Viem RPC reads]
 A --> D[MetaMask signed transactions]
 C --> E[CertificateRegistry on Sepolia]
 D --> E
 E --> F[Event history in browser]
 A --> G[IPFS fictional sample only]
```
## Security
No funds handled. AccessControl restricts issuance and issuer management. Admin can revoke any certificate; active original issuer can revoke its own. Duplicate and zero hashes rejected. PDF exact bytes matter; re-exporting a visually identical PDF may fail verification. Public hashes and wallet addresses are not confidential. RPC failures are not evidence of invalid credentials. Admin compromise remains a risk; production would require stronger governance. Event scanning is intended for a small demo registry, not production scale.

## Team
Six members should own real changes and commit under their own accounts: registry, permissions, UI, wallet/events, tests/deployment, IPFS/docs/pitch. Do not fabricate commit history.
