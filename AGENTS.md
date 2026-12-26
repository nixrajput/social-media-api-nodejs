# AI agent guidelines

## Project

**social-media-api-nodejs** is a REST API for a social media app: sign-up with an email code, login, password reset and a post feed. It uses Express 5, Mongoose 9 and TypeScript (CommonJS output) on Node.js 26. Its README says that it is not ready for production.

| Path | What it does |
| --- | --- |
| `src/index.ts` | Starts the app |
| `src/app/` | Builds the Express app, mounts the routes, connects to MongoDB and listens |
| `src/config/` | Reads the environment. A missing variable stops the start with an error |
| `src/routes/` | The routes, with the OpenAPI comments that `/docs` shows in development |
| `src/controllers/`, `src/services/` | The request handlers and the database queries |
| `src/models/` | The Mongoose models. `User.ts` also creates the tokens and hashes the passwords |
| `src/middlewares/` | Login check, body parsers, security headers, CORS and request log |
| `src/emails/` | The HTML template of the OTP email |
| `test/security.test.ts` | All tests |
| `dist/` | The build. It is in Git on purpose, see below |

## Commands

Use Node.js 26 (`.nvmrc`) and the pnpm version in `packageManager`.

```bash
pnpm install --frozen-lockfile
pnpm dev        # http://localhost:4000, restarts after a change
pnpm lint
pnpm ts:check
pnpm build      # cleans and writes dist/
pnpm test
pnpm start      # runs dist/
```

Run lint, types, build and tests before you call a change done. CI runs the same ones. The tests need no settings and no database.

WARNING: `pnpm dev` and `pnpm start` use the database and the SendGrid account in `.env` and `.env.local`. Do not test with real ones.

## Things that are easy to break

- **Commit `dist/` with every source change.** `vercel.json` serves `dist/src/index.js` from Git and has no build step. Without the new `dist/`, a Vercel deployment runs the old code.
- **The build copies `src/emails/` into `dist/`.** `tsc` copies only code. Without the template, every OTP email fails.
- **`trust proxy` is on only on Vercel.** Elsewhere a client could forge `X-Forwarded-For` and pass the rate limit.
- **Keep the limiter on every public auth route.**
- **The password reset must not reveal if an email is registered.** For an unknown address, `/send-reset-password-otp` answers as if it sent the code, and `/reset-password` answers as if the code was wrong. One gap is open: if SendGrid refuses the mail, a registered address gets a 400 and an unknown one a 200.
- **Request data in a query must be a string.** An object could carry MongoDB operators.

## Dependencies and CI

- Pin every dependency to an exact version and commit `pnpm-lock.yaml`.
- `minimumReleaseAge` in `pnpm-workspace.yaml` refuses a package version that is younger than 7 days. For an urgent security fix, add the exact version to `minimumReleaseAgeExclude`.
- `build` and `version bumped` are required checks. Never rename those jobs.
- Pin each action to a full commit SHA, with the version in a comment.
- Give each workflow `permissions` and a `concurrency` group. Give each job `timeout-minutes`. A new run must never cancel a release.
- Set `persist-credentials: false` on each checkout. Never use `pull_request_target`.

## Conventions

- Write Conventional Commits. `.gitmessage` has the format.
- `master` changes only through a squash-merged PR. The PR title becomes the commit message. Never run the `push` script in `package.json`: it commits everything and pushes to `master`.
- Raise `version` in `package.json` in every PR and add an entry to `CHANGELOG.md`. After the merge, `release.yml` creates the tag and the GitHub release.
- Write one line per paragraph and per list item in Markdown. Never use an em dash.
- Write comments that explain why, not what.
