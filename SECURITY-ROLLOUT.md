# Credential rotation before deployment

Historical credentials in public commits must be considered exposed. Do not reuse them or send them in messages. Merging source changes does not revoke anything.

1. Identify the actual deployment from your provider or hosting console. If still live, create a scoped database user (or rotate the old user's password) on that cluster. Use a separate random JWT_SECRET for each app, e.g. 32 bytes encoded in hex. Set secrets in the deployment environment, not the repository or image.
2. Deploy the frontend/backend pair together on Node 24, install from the npm lockfiles (npm ci), and test login, uploads and database access. A JWT change logs out existing sessions. Confirm whether other services use the database username before deleting it.
3. Revoke the old database credential and old JWT key anywhere they were reused. If the apps are retired, revoke old credentials directly. Do not preserve old key compatibility in JWT verification.
4. Check provider connection/audit records for unexpected use. Only consider rewriting Git history after rotation and coordination.

See https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/removing-sensitive-data-from-a-repository and https://www.mongodb.com/docs/atlas/security-add-mongodb-users/.

The Compose database is private to the container network by default. Remove old host publications and firewall rules if applicable; use a separately planned migration to add database authentication or upgrade existing MongoDB 6.0 volumes (CI uses a fresh MongoDB 8.0). Do not jump an existing volume directly from 6.0 to 8.0. The deployed .env must set a newly generated JWT_SECRET; both images ignore environment files. Do not expose CRA's developer server; production uses the static nginx image. Existing CRA audit advisories are not resolved by this change.
