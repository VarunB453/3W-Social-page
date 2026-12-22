// Stateless HMAC-signed bearer tokens. Used as the primary auth mechanism so
// the app works when the frontend and backend are on different sites (where
// browsers may block third-party session cookies).
const crypto = require('crypto');

const TOKEN_TTL_MS = 1000 * 60 * 60 * 24 * 7; // 7 days, same as session cookie

function getSecret() {
  return process.env.SESSION_SECRET || 'dev-only-change-me';
}

function signToken(userId, ttlMs = TOKEN_TTL_MS) {
  const payload = Buffer.from(
    JSON.stringify({ uid: String(userId), exp: Date.now() + ttlMs })
  ).toString('base64url');
  const signature = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${signature}`;
}

function verifyToken(token) {
  if (!token || typeof token !== 'string') return null;

  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [payload, signature] = parts;
  const expected = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  const providedBuf = Buffer.from(signature);
  const expectedBuf = Buffer.from(expected);

  if (providedBuf.length !== expectedBuf.length || !crypto.timingSafeEqual(providedBuf, expectedBuf)) {
    return null;
  }

  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!data || !data.uid || typeof data.exp !== 'number' || Date.now() > data.exp) {
      return null;
    }
    return { userId: data.uid };
  } catch {
    return null;
  }
}

module.exports = { signToken, verifyToken, TOKEN_TTL_MS };
