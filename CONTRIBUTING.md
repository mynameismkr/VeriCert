# Contributing to VeriCert

## 1. Introduction

Thank you for contributing to VeriCert, a blockchain-based academic credential verification prototype developed by Team 23.

This document establishes guidelines for effective collaboration, consistent code quality, project security and responsible development.

## 2. Types of Contributions

Team members can contribute through:

- Frontend development.
- Smart contract development.
- Software testing and validation.
- Bug fixes.
- Security improvements.
- Project documentation.
- User interface improvements.
- Architecture documentation.
- Performance optimization.
- User guides and troubleshooting documentation.

## 3. Getting Started

Before contributing, ensure that you have:

- A GitHub account.
- Access to the VeriCert repository.
- Git installed for local development.
- Node.js and npm for application development.
- MetaMask for blockchain transaction testing.

Clone the repository:

```bash
git clone https://github.com/mynameismkr/VeriCert.git
cd VeriCert
```

Install the project dependencies:

```bash
npm install
```

## 4. Branching Guidelines

Contributors should create a separate branch for each task instead of directly modifying the main branch.

Example branch names:

- `docs/user-guide`
- `docs/contributing`
- `feature/mobile-ui`
- `fix/wallet-connection`
- `test/certificate-verification`
- `security/dependency-update`

Create a new branch:

```bash
git checkout main
git pull origin main
git checkout -b docs/contributing
```

## 5. Making Changes

Contributors should follow these guidelines:

- Keep changes focused on the assigned task.
- Use clear and meaningful file names.
- Maintain consistent formatting.
- Avoid unnecessary changes to existing functionality.
- Document important technical decisions.
- Review changes before committing.
- Test affected functionality when modifying application code.

## 6. Commit Message Guidelines

Commit messages should clearly describe the changes made.

Examples:

| Commit Message | Purpose |
|---|---|
| Add VeriCert user guide | Documentation |
| Add contribution guidelines | Team collaboration |
| Improve mobile responsiveness | Frontend improvement |
| Fix wallet connection error | Bug fix |
| Add certificate verification tests | Testing |
| Update security documentation | Security |

Avoid unclear commit messages such as "Update", "Changes" or "Final".

Each contributor should use their own GitHub account and accurately represent their individual work.

## 7. Submitting Contributions

After completing and reviewing changes, stage and commit the relevant files.

```bash
git add CONTRIBUTING.md
git commit -m "Add contribution guidelines"
git push -u origin docs/contributing
```

Open a pull request through GitHub.

The pull request should include:

- A clear title.
- A description of the changes.
- The purpose of the contribution.
- Testing results, where applicable.
- Relevant screenshots, where appropriate.

The project administrator or another team member should review the pull request before merging.

## 8. Contributing Through GitHub

Documentation contributions can also be completed directly through the GitHub website.

1. Sign in to your GitHub account.
2. Open the VeriCert repository.
3. Create or edit the relevant file.
4. Review the changes.
5. Enter a descriptive commit message.
6. Create a new branch.
7. Submit a pull request.
8. Request a review before merging.

## 9. Testing Guidelines

Before submitting changes to application code, contributors should perform the relevant tests.

Compile smart contracts:

```bash
npm run compile
```

Run automated smart contract tests:

```bash
npm test
```

Check the frontend production build:

```bash
cd frontend
npm install
npm run build
```

Functional testing may include:

- Certificate registration.
- Certificate verification.
- Modified document detection.
- Certificate revocation.
- Unauthorized issuer rejection.
- Administrator permission management.
- Wallet connectivity.
- Blockchain activity display.

Only report tests as passed when they have actually been performed successfully.

## 10. Security Guidelines

All contributors must follow these security practices:

- Never commit private keys or wallet recovery phrases.
- Never commit sensitive environment variables.
- Use dedicated Sepolia testnet wallets.
- Use fictional academic certificates for testing.
- Do not publish confidential student information.
- Avoid unauthorized changes to smart contract permissions.
- Report security vulnerabilities privately.
- Review dependency updates before merging.

Refer to `SECURITY.md` for additional security and privacy guidelines.

## 11. Deployment Guidelines

The VeriCert frontend is hosted on Vercel, and the smart contract is deployed on Ethereum Sepolia.

Contributors should:

- Avoid unnecessary smart contract redeployment.
- Preserve the shared Sepolia deployment configuration.
- Never overwrite production configuration with local blockchain addresses.
- Test frontend changes before merging.
- Obtain administrator approval before modifying deployment settings.
- Check deployment results after merging application changes.

## 12. Code Review Guidelines

Reviewers should check:

- Accuracy and completeness.
- Code quality and readability.
- Security and privacy implications.
- Compatibility with existing functionality.
- Testing evidence.
- Documentation quality.

Feedback should be constructive, respectful and focused on improving the project.

## 13. Team Collaboration

All Team 23 members are encouraged to:

- Complete their assigned responsibilities.
- Communicate progress with the team.
- Participate in project discussions.
- Review other members' contributions.
- Report technical problems promptly.
- Maintain accurate records of individual contributions.
- Respect academic integrity requirements.

## 14. Academic Integrity

VeriCert is an academic group project.

Every team member should understand, review and take responsibility for their contributions. GitHub commits should reflect genuine work rather than artificial contribution counts.

External resources and third-party code should be appropriately acknowledged.

## 15. Conclusion

Following these contribution guidelines helps Team 23 maintain a secure, organized and collaborative development environment.

Every meaningful contribution supports the continued improvement of VeriCert.

---

**VeriCert — Trust the record. Verify the document.**

Developed by Team 23.
