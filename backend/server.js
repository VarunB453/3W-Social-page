require('dotenv').config();

const path = require('path');
const express = require('express');
const session = require('express-session');
const { MongoStore } = require('connect-mongo');

const connectDB = require('./config/db');
const { attachUser } = require('./middleware/auth');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const indexRoutes = require('./routes/index');
const authRoutes = require('./routes/auth');
const postRoutes = require('./routes/posts');
const { addClient } = require('./realtime');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const isProduction = process.env.NODE_ENV === 'production';

// Allowed frontend origins come only from .env (comma-separated for multiple origins).
const allowedOrigins = (process.env.FRONTEND_URL || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

// Cookies must be SameSite=None + Secure when the frontend is served from a
// different site (Vercel frontend -> Render backend). Derive it from the
// configured origins as well as NODE_ENV, so it also works when the host does
// not set NODE_ENV=production.
const isLocalOrigin = (origin) =>
  /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(origin);
const crossSiteDeployment =
  isProduction ||
  allowedOrigins.some((origin) => /^https:\/\//i.test(origin) && !isLocalOrigin(origin));

app.disable('x-powered-by');
app.set('trust proxy', 1);

// CORS middleware - Allow frontend origins from environment variable
app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (origin && allowedOrigins.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
    res.setHeader('Access-Control-Allow-Credentials', 'true');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  }

  // Handle preflight requests
  if (req.method === 'OPTIONS') {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

app.use(
  session({
    name: 'connect.sid',
    secret: process.env.SESSION_SECRET || 'dev-only-change-me',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: process.env.MONGODB_URI }),
    cookie: {
      httpOnly: true,
      sameSite: crossSiteDeployment ? 'none' : 'lax',
      secure: crossSiteDeployment,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  })
);

app.use(attachUser);

// API routes first (before static files)
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.get('/api/events', (req, res) => addClient(req, res, req.user?._id || null));
app.get('/api/health', (_req, res) => res.json({ ok: true }));
app.get('/api', (_req, res) => {
  res.json({
    message: 'Mini Social App API',
    version: '1.0.0',
    endpoints: {
      health: '/api/health',
      auth: {
        signup: 'POST /api/auth/signup',
        login: 'POST /api/auth/login',
        logout: 'POST /api/auth/logout',
        me: 'GET /api/auth/me',
      },
      posts: {
        list: 'GET /api/posts',
        create: 'POST /api/posts',
        like: 'POST /api/posts/:id/like',
        comment: 'POST /api/posts/:id/comments',
      },
    },
  });
});

// Static files
app.use('/uploads', express.static(path.join(__dirname, 'uploads'), { maxAge: '7d', immutable: true }));
app.use(express.static(path.join(__dirname, '..', 'frontend')));

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    if (allowedOrigins.length === 0) {
      console.warn('FRONTEND_URL is not set. Cross-origin requests from the frontend will be blocked.');
    }

    await connectDB();
    app.listen(PORT, () => {
      console.log(`Mini Social App running at http://localhost:${PORT}`);
      console.log(`Allowed frontend origins: ${allowedOrigins.join(', ') || '(none)'}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
}

start();
