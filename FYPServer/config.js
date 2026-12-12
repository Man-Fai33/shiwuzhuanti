// JWT signing key. Set JWT_SECRET in the environment (see .env.example).
// No secret is shipped in source.
exports.KEY = process.env.JWT_SECRET || '';
exports.TimeOut = process.env.JWT_EXPIRES_IN || '1h';
