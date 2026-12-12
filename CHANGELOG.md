# Changelog

## 2026-12-12

Security remediation for the public repository. Package versions: `fypserver` 0.0.1, `website_client` 0.1.1.

### Security

- Database credentials and connection strings are read from the environment. `MONGODB_URI` is the application database. `REMOTE_MONGODB_URI` is required for `scripts/syncMongo.js`. See `.env.example`.
- Demo users created by `FYPServer/seed.js` and `FYPServer/seed_full_taiwan.js` take passwords from `SEED_ADMIN_PASSWORD` and `SEED_USER_PASSWORD`. The scripts no longer print those passwords.
- The JWT signing key is `JWT_SECRET`. The unmounted demo auth route reads `AUTH_DEMO_USER` and `AUTH_DEMO_PASSWORD`.
- Removed the unused `express-form-data` and direct `mongodb` dependencies (the driver now comes from Mongoose).
- CI workflow token is `contents: read`, plus `actions: write` on the job that uploads the frontend artifact. The deploy workflow already limited the token to `contents: read` and `packages: write`.

### Dependencies

- FYPServer: Express 4.22.3, body-parser 1.20.9, Mongoose 9.13.4 (MongoDB Node driver 7.9+), jsonwebtoken 9.0.3, lodash 4.18.1, uuid 11.1.1, nodemailer 10.1.4+, nodemon 3.1.14. `minimatch` is pinned to 11.0.12 (npm override and Yarn resolution) so the dev watcher does not pull a vulnerable release. `npm audit` reports no remaining vulnerabilities.
- website_client: react-scripts 5.0.1, direct PostCSS 8.5.35, and npm overrides plus Yarn resolutions for `brace-expansion` 1.1.22, `nth-check` 2.1.1, `serialize-javascript` 7.1.5, `uuid` 11.1.1, and `websocket-driver` 0.8.3. `legacy-peer-deps` is enabled so install still resolves `mui-image-slider` against React 17. Critical findings are cleared. Remaining highs are Create React App 5 toolchain packages and React Router 6, which have no compatible patched release.

Git history was not rewritten. Credentials that were committed earlier, including `FYPServer/.env`, are still recoverable from history and must be rotated.
