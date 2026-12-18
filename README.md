
VeriCert — Blockchain-Based Academic Credential Verification System

Trust the record. Verify the document.

VeriCert is a decentralized academic credential verification prototype built using Ethereum, Solidity, Next.js and SHA-256 cryptographic hashing.

The system enables authorized issuers to register academic credentials and allows users to verify document integrity through blockchain records without uploading the original documents to the blockchain.

1. Project Overview

Traditional academic credential verification can be time-consuming, expensive and vulnerable to document manipulation.

VeriCert addresses these challenges by using tamper-evident blockchain records to verify whether a document matches a previously registered credential.

2. Project Objectives

* Develop a blockchain-based academic credential verification system.
* Detect unauthorized document modifications using SHA-256 hashing.
* Enable authorized institutions to register credentials.
* Support certificate revocation.
* Implement role-based access control.
* Provide a user-friendly web interface.
* Demonstrate transparent and auditable blockchain transactions.

3. Live Deployment

Property	Details
Project	VeriCert
Blockchain	Ethereum Sepolia Testnet
Chain ID	11155111
Hosting	Vercel
Contract Address	0x33361728406A39c4C2964DfC80F000d4158C7679
Deployment Status	Deployed
IPFS CID	Not configured

Live Website:
https://veri-cert-a5v2zbnbr-team-23-bb88.vercel.app

Blockchain Explorer:
https://sepolia.etherscan.io/address/0x33361728406A39c4C2964DfC80F000d4158C7679

GitHub Repository:
https://github.com/mynameismkr/VeriCert

4. Key Features

Certificate Registration

Authorized issuers can register the SHA-256 fingerprint of an academic certificate on the Ethereum blockchain.

Certificate Verification

Users can select a certificate and verify whether its digital fingerprint matches a registered blockchain record.

Document Tampering Detection

Any modification to a registered document changes its cryptographic fingerprint, preventing it from matching the original registered record.

Certificate Revocation

Authorized parties can revoke certificates that are no longer considered valid.

Role-Based Access Control

The administrator can authorize and remove issuer permissions. Unauthorized wallets cannot issue certificates.

Blockchain Activity

The application provides blockchain activity records to improve transparency and auditability.

Privacy-Preserving Verification

Documents are hashed locally in the browser. The original document is not uploaded to the blockchain by the verification portal.

5. Technology Stack

Technology	Purpose
Ethereum	Blockchain infrastructure
Sepolia	Ethereum testing network
Solidity	Smart contract development
Hardhat	Compilation, testing and deployment
Next.js	Frontend framework
JavaScript	Application logic
CSS	User interface styling
SHA-256	Cryptographic document hashing
MetaMask	Wallet connection and transaction signing
Git and GitHub	Version control and collaboration
Vercel	Web application hosting
Etherscan	Blockchain transaction exploration

6. System Architecture

The system consists of four primary layers:

1. Presentation Layer: Next.js web application.
2. Cryptographic Layer: Local SHA-256 document hashing.
3. Wallet Integration Layer: MetaMask for transaction signing.
4. Blockchain Layer: Solidity CertificateRegistry smart contract deployed on Ethereum Sepolia.

System Workflow

User selects certificate → Browser generates SHA-256 fingerprint → Application queries smart contract → Blockchain returns credential status → Application displays verification result.

For registration and revocation, authorized users approve blockchain transactions through MetaMask.

7. User Roles

Role	Permissions
Administrator	Authorize issuers, remove issuer permissions and revoke credentials
Authorized Issuer	Register credentials and perform permitted revocation operations
Verifier	Check certificate registration and validity
Unauthorized User	Verify documents but cannot register credentials

Removing issuer permissions prevents future issuance but does not automatically invalidate previously registered credentials.

8. Repository Structure

* contracts/ — Solidity smart contracts.
* scripts/ — Blockchain deployment scripts.
* test/ — Automated smart contract tests.
* frontend/ — Next.js web application.
* frontend/app/ — Application components and deployment configuration.
* frontend/public/ — Fictional sample PDF certificates.
* docs/ — Project documentation.
* hardhat.config.js — Hardhat configuration.
* .env.example — Environment variable template.
* README.md — Project documentation.

9. Installation and Local Development

Prerequisites

* Node.js and npm
* Git
* MetaMask browser extension
* Visual Studio Code or another code editor

Clone the Repository

Run:

git clone https://github.com/mynameismkr/VeriCert.git

cd VeriCert

Repository access requires authorization because the repository is private.

Install Dependencies

npm install

Compile Smart Contracts

npm run compile

Run Automated Tests

npm test

Start Local Blockchain

In terminal A:

npm run node

Keep this terminal running.

In terminal B:

npm run deploy:local

This generates the frontend deployment configuration.

Start Frontend

In terminal C:

cd frontend

npm install

Copy-Item .env.example .env.local

npm run dev

Open http://localhost:3000 in a web browser.

Local MetaMask Configuration

* Network Name: Hardhat Local
* RPC URL: http://127.0.0.1:8545
* Chain ID: 31337
* Currency Symbol: ETH

Use a dedicated development wallet. Never use publicly known Hardhat private keys on real blockchain networks.

Windows users may substitute npm.cmd for npm if PowerShell execution policies prevent npm commands from running.

10. Sepolia Configuration

The shared VeriCert smart contract is already deployed on Sepolia. Group members do not need to redeploy it to use the existing hosted application.

For local frontend development against the existing Sepolia contract, retain the Sepolia deployment configuration and set the following variable in frontend/.env.local:

NEXT_PUBLIC_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com

Use MetaMask on the Sepolia network.

For a separate test deployment, configure the root .env file using .env.example and run:

npm run deploy:sepolia

Never commit private keys or secret environment variables to GitHub. Do not overwrite the shared production deployment configuration with a local contract address.

11. How to Use VeriCert

Register a Certificate

1. Open the live application.
2. Connect an authorized MetaMask wallet.
3. Select the Sepolia network.
4. Choose a fictional certificate PDF.
5. Click Register Certificate.
6. Confirm the transaction through MetaMask.
7. Wait for blockchain confirmation.

Verify a Certificate

1. Open the VeriCert application.
2. Select the certificate PDF.
3. Allow the application to calculate its SHA-256 fingerprint.
4. Click Verify Document.
5. Review the verification result.

Revoke a Certificate

1. Connect an appropriately authorized wallet.
2. Select the registered certificate.
3. Click Revoke Certificate.
4. Confirm the blockchain transaction.
5. Verify the certificate again to confirm its revoked status.

Manage Issuers

The administrator can enter an issuer’s wallet address and authorize or remove its issuance permissions.

12. Testing and Validation

Test Scenario	Result
Certificate registration	Passed
Registered certificate verification	Passed
Modified certificate detection	Passed
Certificate revocation	Passed
Unauthorized registration rejection	Passed
Issuer authorization	Passed
MetaMask integration	Passed
Blockchain activity display	Passed
Sepolia deployment	Successful
Next.js production build	Successful
Frontend npm security audit	0 vulnerabilities reported at time of testing
Vercel deployment	Successful
Automated smart contract test count	To be documented

Testing was conducted using an academic prototype and dedicated testnet wallets. Automated test output and transaction evidence should be retained separately.

13. Security and Privacy

* SHA-256 cryptographic document fingerprints.
* Role-based smart contract permissions.
* Wallet-based transaction authentication.
* Local document hashing.
* No original certificate files stored on-chain by the application.
* Environment variables excluded from Git version control.
* Fictional certificates used for demonstration.
* Dedicated testnet wallets used for blockchain testing.

A dependency audit reporting zero vulnerabilities does not constitute a comprehensive security audit.

14. Project Limitations

* The application operates on the Ethereum Sepolia testnet.
* Verification requires an exact match with the registered file.
* Formatting changes can alter a document’s cryptographic fingerprint.
* Blockchain registration does not independently prove the truth of the underlying academic qualification.
* The system relies on trusted administrators and authorized issuers.
* Blockchain write operations require testnet ETH.
* Network availability and RPC performance may affect the application.
* IPFS integration is not currently confirmed.
* The prototype has not undergone a formal independent security audit.

15. Future Improvements

* Institutional identity verification.
* QR-code-based credential verification.
* Decentralized identifiers and verifiable credentials.
* IPFS integration for appropriate non-sensitive documents.
* Institutional administration dashboard.
* Mobile application support.
* Multi-signature administrative controls.
* Independent smart contract security audit.
* Production network deployment following security and privacy assessments.

16. Project Team

Team 23

Team Member	Contribution
Raffy Md Mehedi Khan	Project development, blockchain integration and deployment
Islam Tanvir AL	Contribution to be documented

Additional members and individual contributions will be recorded according to their completed work and GitHub contribution history.

17. Academic Disclaimer

VeriCert is an academic blockchain prototype developed for educational and demonstration purposes. It is not an officially accredited credential verification service.

Only fictional or appropriately authorized documents should be used for testing.

⸻

VeriCert — Trust the record. Verify the document.

Developed by Team 23.
