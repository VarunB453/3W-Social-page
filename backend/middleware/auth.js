// Attaches req.user when a valid bearer token or session exists;
// requireAuth guards private routes.
const User = require('../models/User');
const { verifyToken } = require('../utils/token');

function getBearerToken(req) {
  const header = req.headers.authorization || '';
  if (!header.toLowerCase().startsWith('bearer ')) return null;
  return header.slice(7).trim() || null;
}

async function attachUser(req, _res, next) {
  try {
    let userId = null;

    const token = getBearerToken(req);
    if (token) {
      const payload = verifyToken(token);
      if (payload?.userId) userId = payload.userId;
    }

    if (!userId && req.session?.userId) {
      userId = req.session.userId;
    }

    if (userId) {
      req.user = await User.findById(userId);
      if (!req.user && req.session?.userId) {
        req.session.destroy(() => {});
      }
    }

    next();
  } catch (error) {
    next(error);
  }
}

function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  next();
}

module.exports = { attachUser, requireAuth };
