# Mini Social App - Backend

Express.js REST API backend for the Mini Social App.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` file from `.env.example` and configure:
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` and set:
   ```
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=your_mongodb_connection_string
   SESSION_SECRET=your_session_secret
   FRONTEND_URL=http://localhost:5173
   ```
   
   See [CONFIGURATION.md](../CONFIGURATION.md) for detailed configuration options.

3. Start the server:
   ```bash
   npm run dev    # Development with nodemon
   npm start      # Production
   ```

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `POST /api/auth/logout` - Logout user
- `GET /api/auth/me` - Get current user

### Posts
- `GET /api/posts` - Get all posts (paginated)
- `POST /api/posts` - Create new post
- `GET /api/posts/:id` - Get single post
- `DELETE /api/posts/:id` - Delete post
- `POST /api/posts/:id/like` - Like/unlike post
- `POST /api/posts/:id/comments` - Add comment
- `DELETE /api/posts/:postId/comments/:commentId` - Delete comment

### Health
- `GET /api/health` - Health check

## Project Structure

```
backend/
├── config/          # Database configuration
├── middleware/      # Auth & error handling
├── models/          # Mongoose models
├── routes/          # API routes
├── uploads/         # User uploaded files
├── server.js        # Main server file
└── package.json
```
