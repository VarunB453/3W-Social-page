# Mini Social App

A real-time mini social network: sign up, share text/image posts, like and comment, and see updates appear instantly for everyone viewing the public feed.

## Features

- **Auth** — email/password signup, login, logout with session cookies (MongoDB-backed) and bcrypt hashing.
- **Posts** — create text and/or image posts (5MB image limit), newest first, paginated feed.
- **Likes & comments** — like/unlike (no duplicate likes) and comment on posts; counts update immediately.
- **Real-time public feed** — Server-Sent Events push new posts, likes, and comments to all open clients without reloads.
- **Responsive UI** — React + Vite interface with mobile bottom navigation.

## Tech Stack

| Side | Stack |
|------|-------|
| Backend | Node.js, Express, MongoDB (Mongoose), express-session, connect-mongo, multer, dotenv |
| Frontend | React 19, Vite 8, Context API, Fetch API, SSE (`EventSource`) |

## Project Structure

```
mini-social-app/
├── backend/
│   ├── config/db.js          # MongoDB connection
│   ├── middleware/           # Auth + error handling
│   ├── models/               # User, Post (likes/comments embedded)
│   ├── routes/               # auth.js, posts.js
│   ├── realtime.js           # SSE hub for live feed events
│   └── server.js             # Express entry point
└── frontend/
    ├── src/components/       # AuthView, AppView, Header, Compose, Feed, Post, BottomNav
    ├── src/contexts/         # AuthContext, PostContext (SSE listener)
    ├── src/services/api.js   # API client
    └── vite.config.js        # Ports + proxy from .env
```

## Quick Start

### Prerequisites
- Node.js 22.24.0 (pinned in `.nvmrc` / `.node-version`)
- MongoDB (local or Atlas). For Atlas, whitelist your current IP.

### 1. Backend

```bash
cd backend
npm install
```

Create `backend/.env`:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/mini_social_app
SESSION_SECRET=your_long_random_secret
FRONTEND_URL=http://localhost:5173
```

Generate a secret if needed:
```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

Start:
```bash
npm run dev
```
Backend: **http://localhost:3000**

### 2. Frontend

In a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Optional `frontend/.env` (defaults shown):
```env
VITE_PORT=5173
VITE_API_URL=http://localhost:3000
```

Frontend: **http://localhost:5173**

> Keep ports aligned: backend `PORT` must match frontend `VITE_API_URL`, and backend `FRONTEND_URL` must match frontend `VITE_PORT`.

## API

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/signup` | Register user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Current user |
| GET | `/api/posts?page=1&limit=10` | Paginated feed |
| POST | `/api/posts` | Create post (`multipart/form-data`: `text`, optional `image`) |
| POST | `/api/posts/:id/like` | Like / unlike |
| POST | `/api/posts/:id/comments` | Add comment (`{ text }`) |
| GET | `/api/events` | SSE stream: `post:created`, `post:updated` |
| GET | `/api/health` | Health check |

Post create/like/comment endpoints require an authenticated session.

## Database

Exactly two MongoDB collections:
- **users** — `username`, `email` (unique), `passwordHash`, `createdAt`
- **posts** — `author`, `authorUsername`, `text`, `imagePath`, `likes[]`, embedded `comments[]`, `createdAt`

## Testing

```bash
cd backend
npm run check   # syntax check
node test-api.js  # API test suite (backend must be running)
```

Open two browsers/profiles as different users to verify real-time feed updates.

## Notes

- Uploads are served from `/uploads` (cached 7 days).
- `FRONTEND_URL` supports comma-separated origins for multiple deployments.
- In development, frontend requests go through Vite's `/api` and `/uploads` proxy to avoid CORS/cookie issues.

## License

MIT
