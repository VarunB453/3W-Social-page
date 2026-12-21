const express = require('express');

const router = express.Router();

router.get('/', (_req, res) => {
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

module.exports = router;
