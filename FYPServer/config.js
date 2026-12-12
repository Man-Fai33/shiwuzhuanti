// JWT signing key. Set JWT_SECRET in the environment (see .env.example).
// No secret is shipped in source.
const key = process.env.JWT_SECRET;
if (!key || key.trim().length < 32) {
  throw new Error('Set JWT_SECRET to a unique, randomly generated value of at least 32 characters before starting the API.');
}
exports.KEY = key;
exports.TimeOut = process.env.JWT_EXPIRES_IN || '1h';
