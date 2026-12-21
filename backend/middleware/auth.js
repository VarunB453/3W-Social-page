// Attaches req.user when a valid session exists; requireAuth guards private routes.
const User = require('../models/User');

async function attachUser(req, _res, next) {
  try {
    if (req.session?.userId) {
      req.user = await User.findById(req.session.userId);
      if (!req.user) {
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
