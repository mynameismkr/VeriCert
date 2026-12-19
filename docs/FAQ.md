# VeriCert — FAQ and Troubleshooting Guide

## 1. Frequently Asked Questions

### What is VeriCert?

VeriCert is a blockchain-based academic credential verification prototype that uses SHA-256 document hashing and Ethereum smart contracts to verify document integrity.

### Which blockchain does VeriCert use?

VeriCert operates on the Ethereum Sepolia test network.

- Network: Ethereum Sepolia
- Chain ID: 11155111
- Currency: Sepolia ETH
- Contract address: `0x33361728406A39c4C2964DfC80F000d4158C7679`

### Do I need MetaMask to verify a certificate?

Read-only certificate verification does not inherently require a wallet or transaction fee. MetaMask is required for signing registration, revocation and administrative transactions.

### Who can register certificates?

Only wallets with authorized issuer permissions can register certificates.

### Can anyone verify a certificate?

Yes. Certificate verification is designed to be publicly accessible.

### Are original certificates stored on the blockchain?

No. VeriCert generates a SHA-256 fingerprint of the document locally in the browser and registers the fingerprint instead of the original file.

### What happens if a certificate is modified?

Modifying a certificate is expected to generate a different SHA-256 fingerprint. The modified document will not match the original registered record.

### What does Registered and valid mean?

The document fingerprint matches a registered blockchain record that has not been revoked.

### What does Not registered mean?

The document fingerprint does not match an existing registered certificate record.

### What does Revoked mean?

The certificate was previously registered but has subsequently been marked as revoked.

### Does removing an issuer invalidate previous certificates?

No. Removing issuer permissions prevents future certificate issuance but does not automatically revoke previously registered certificates.

### Does VeriCert require real cryptocurrency?

No. The prototype uses Sepolia test ETH for blockchain write transactions.

### Is VeriCert an official academic verification service?

No. VeriCert is an educational prototype. Blockchain registration does not independently prove the authenticity of an academic qualification.

## 2. Common Problems and Solutions

### Problem 1: MetaMask is not detected

Possible causes:

- MetaMask is not installed.
- The browser extension is disabled.
- The browser does not have access to the wallet extension.

Solutions:

1. Install MetaMask from its official website.
2. Enable the browser extension.
3. Unlock MetaMask.
4. Refresh the VeriCert website.
5. Attempt to connect the wallet again.

### Problem 2: Incorrect blockchain network

Possible cause:

The connected wallet is using a network other than Sepolia.

Solutions:

1. Open MetaMask.
2. Enable test networks if necessary.
3. Select Ethereum Sepolia.
4. Confirm that the chain ID is 11155111.
5. Reconnect the wallet if required.

### Problem 3: Insufficient funds

Possible cause:

The wallet does not contain enough Sepolia ETH to pay transaction fees.

Solutions:

1. Check the wallet balance.
2. Obtain test ETH from a reputable Sepolia faucet.
3. Wait for the transfer to be confirmed.
4. Retry the transaction.

Never purchase real cryptocurrency solely to operate this academic prototype.

### Problem 4: Certificate registration fails

Possible causes:

- The wallet does not have issuer permissions.
- The document may already be registered.
- The wallet has insufficient test ETH.
- The wrong blockchain network is selected.

Solutions:

1. Confirm that the connected wallet is authorized.
2. Verify whether the document is already registered.
3. Check the selected blockchain network.
4. Check the wallet balance.
5. Review the transaction error before retrying.

### Problem 5: A registered certificate appears as Not registered

Possible causes:

- The selected document differs from the original file.
- The certificate was registered on a different blockchain network.
- The frontend is connected to a different contract.

Solutions:

1. Select the exact original certificate file.
2. Confirm that the application is using Sepolia.
3. Check the deployed contract address.
4. Retry certificate verification.

### Problem 6: A transaction remains pending

Possible causes:

- Blockchain network congestion.
- RPC provider delays.
- Transaction fee conditions.

Solutions:

1. Check the transaction status in MetaMask.
2. Open the transaction in Sepolia Etherscan.
3. Wait for blockchain confirmation.
4. Avoid submitting duplicate transactions unnecessarily.

### Problem 7: Administrator actions fail

Possible causes:

- The connected wallet does not have administrator permissions.
- The issuer wallet address is invalid.
- The wallet has insufficient test ETH.

Solutions:

1. Connect the authorized administrator wallet.
2. Verify the entered Ethereum wallet address.
3. Confirm the selected network.
4. Check the wallet balance.
5. Review the transaction error.

### Problem 8: Blockchain activity is not displayed

Possible causes:

- RPC provider connectivity issues.
- Network delays.
- Incorrect deployment configuration.

Solutions:

1. Click Refresh History.
2. Check the internet connection.
3. Refresh the application.
4. Confirm the deployed contract address.
5. Check relevant blockchain transactions through Sepolia Etherscan.

## 3. Developer Troubleshooting

### npm commands do not work in Windows PowerShell

If PowerShell execution policies prevent npm commands from running, use:

`npm.cmd install`

`npm.cmd run dev`

### Frontend dependencies are missing

Navigate to the frontend directory and run:

`npm install`

### Local frontend does not start

Check that Node.js and npm are installed.

Navigate to the frontend directory and run:

`npm run dev`

Open:

http://localhost:3000

### Frontend cannot connect to Sepolia

Check the public RPC configuration in `frontend/.env.local`.

`NEXT_PUBLIC_RPC_URL=https://ethereum-sepolia-rpc.publicnode.com`

Restart the development server after changing environment variables.

### Smart contract compilation fails

From the project root, run:

`npm install`

`npm run compile`

Review any compilation errors before proceeding.

### How can developers check for dependency vulnerabilities?

Run:

`npm audit`

Review the reported vulnerabilities before applying dependency updates.

## 4. Useful Resources

- GitHub repository: https://github.com/mynameismkr/VeriCert
- Live application: https://veri-cert-a5v2zbnbr-team-23-bb88.vercel.app
- Sepolia Etherscan: https://sepolia.etherscan.io
- MetaMask: https://metamask.io
- Ethereum documentation: https://ethereum.org/developers/
- Hardhat documentation: https://hardhat.org/docs
- Next.js documentation: https://nextjs.org/docs

## 5. Security Reminders

- Never share private keys or wallet recovery phrases.
- Never commit sensitive environment files.
- Use dedicated testnet wallets.
- Use fictional certificates for demonstrations.
- Verify transaction details before confirming.
- Report suspected security vulnerabilities privately.
- Do not publish confidential student information.

## 6. Reporting Issues

When reporting an application issue, include:

- A clear description of the problem.
- Steps to reproduce the issue.
- Expected behavior.
- Actual behavior.
- Browser and operating system information.
- Screenshots with sensitive information removed.
- Transaction hash, if applicable.

Never include private keys, recovery phrases or confidential credentials in an issue report.

## 7. Conclusion

This guide helps users and developers identify and resolve common problems encountered while operating VeriCert.

Proper wallet configuration, network selection and document handling are essential for reliable certificate verification.

---

**VeriCert — Trust the record. Verify the document.**

Developed by Team 23.
