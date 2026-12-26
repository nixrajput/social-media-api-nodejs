# Changelog

All notable changes to the Social Media API are listed here, newest first. Versions follow [Semantic Versioning](https://semver.org).

## 2.2.0

- Run on Node.js 26 with pnpm 12 instead of Bun. `pnpm dev` and `pnpm start` read only `.env.local`.
- Fix the OTP emails of the built app. The build did not copy the email template.
- Fix the known vulnerabilities in `axios`, `cross-spawn` and `minimatch`, and update the other packages.

## 2.1.0

- Upgrade the dependencies and pin the GitHub Actions.

## 2.0.1

- Add the CI, release and security workflows.
