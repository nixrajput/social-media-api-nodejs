# Changelog

All notable changes to the Social Media API are listed here, newest first. Versions follow [Semantic Versioning](https://semver.org).

## 2.2.2

- Update `glob` to 15.0.14, which fixes four advisories such as GHSA-hp5p-9wvv-f553.

## 2.2.1

- Update `minimatch` to 11.0.31, which fixes a slow compile of some patterns (GHSA-p9q2-3w37-w9wr).

## 2.2.0

- Run on Node.js 26 with pnpm 12 instead of Bun.
- `pnpm dev` and `pnpm start` read `.env` and then `.env.local`, and the second one wins. They no longer read `.env.<mode>` files, such as `.env.production`.
- `$NAME` inside a value of these files is no longer replaced. Write the full value.
- Remove the Vercel files and the committed build. Run `pnpm build` before `pnpm start`.
- Behind a reverse proxy, set the new variable `TRUST_PROXY_HOPS` to the number of proxies. The default 0 trusts none.
- Fix the OTP emails of the built app. The build did not copy the email template.
- Fix the known vulnerabilities in `axios`, `cross-spawn` and `minimatch`, and update the other packages.

## 2.1.0

- Upgrade the dependencies and pin the GitHub Actions.

## 2.0.1

- Add the CI, release and security workflows.
