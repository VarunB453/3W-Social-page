const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const { requireAuth } = require('../middleware/auth');
const { signToken } = require('../utils/token');

const router = express.Router();

function publicUser(user) {
  return {
    id: user._id,
    username: user.username,
    email: user.email,
    initials: user.initials,
    createdAt: user.createdAt,
  };
}

function validEmail(email) {
  return /^\S+@\S+\.\S+$/.test(email);
}

router.post('/signup', async (req, res, next) => {
  try {
    const { username, email, password, confirmPassword } = req.body || {};

    if (!username || !email || !password) {
      return res.status(400).json({ message: 'Username, email and password are required' });
    }
    if (String(username).trim().length < 2) {
      return res.status(400).json({ message: 'Username must be at least 2 characters' });
    }
    if (!validEmail(email)) {
      return res.status(400).json({ message: 'Please provide a valid email address' });
    }
    if (String(password).length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: 'Passwords do not match' });
    }

    const existing = await User.findOne({ email: String(email).toLowerCase() });
    if (existing) {
      return res.status(409).json({ message: 'Email is already registered' });
    }

    const passwordHash = await bcrypt.hash(String(password), 12);
    const user = await User.create({ username: String(username).trim(), email, passwordHash });

    req.session.userId = user._id;
    return res.status(201).json({ user: publicUser(user), token: signToken(user._id) });
  } catch (error) {
    next(error);
  }
});

router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await User.findOne({ email: String(email).toLowerCase() }).select('+passwordHash');
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const ok = await bcrypt.compare(String(password), user.passwordHash);
    if (!ok) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    req.session.userId = user._id;
    return res.json({ user: publicUser(user), token: signToken(user._id) });
  } catch (error) {
    next(error);
  }
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out' });
  });
});

router.get('/me', requireAuth, (req, res) => {
  res.json({ user: publicUser(req.user), token: signToken(req.user._id) });
});

module.exports = router;
