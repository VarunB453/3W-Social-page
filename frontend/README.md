# Mini Social App - React Frontend

A modern, responsive React frontend built with Vite for the Mini Social App.

## Features

- 🔐 **Authentication**: Sign up, login, and logout
- 📝 **Posts**: Create posts with text and images
- ❤️ **Likes**: Like and unlike posts
- 💬 **Comments**: Add comments to posts
- 📱 **Responsive**: Mobile-first design with bottom navigation
- ⚡ **Fast**: Built with Vite for lightning-fast development
- 🎨 **Modern UI**: Clean, professional design matching your mockups

## Tech Stack

- **React 19** - UI library
- **Vite 8** - Build tool
- **Context API** - State management
- **Fetch API** - HTTP requests
- **CSS3** - Styling

## Project Structure

```
frontend/
├── src/
│   ├── components/        # React components
│   │   ├── AuthView.jsx   # Login/Signup view
│   │   ├── AppView.jsx    # Main app view
│   │   ├── Header.jsx     # Top navigation
│   │   ├── Compose.jsx    # Create post composer
│   │   ├── Feed.jsx       # Posts feed
│   │   ├── Post.jsx       # Individual post
│   │   └── BottomNav.jsx  # Bottom navigation
│   ├── contexts/          # React contexts
│   │   ├── AuthContext.jsx
│   │   └── PostContext.jsx
│   ├── services/          # API services
│   │   └── api.js
│   ├── App.jsx            # Main app component
│   ├── main.jsx           # Entry point
│   └── index.css          # Global styles
├── index.html
├── vite.config.js
└── package.json
```

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment** (optional):
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` if you need custom ports:
   ```
   VITE_PORT=5173
   VITE_API_URL=http://localhost:3000
   ```
   
   See [CONFIGURATION.md](../CONFIGURATION.md) for detailed configuration options.

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

5. **Preview production build**:
   ```bash
   npm run preview
   ```

## API Integration

The frontend connects to the backend API using Vite's proxy configuration. The proxy automatically forwards API requests:

- `/api/*` → Backend API endpoint (default: `http://localhost:3000/api/*`)
- `/uploads/*` → Backend uploads (default: `http://localhost:3000/uploads/*`)

The backend URL is configured via the `VITE_API_URL` environment variable.

## Available Scripts

- `npm run dev` - Start development server (port 5173)
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Environment Variables

The frontend uses environment variables for configuration. See [CONFIGURATION.md](../CONFIGURATION.md) for details.

Create a `.env` file from `.env.example`:

```env
# Frontend port (default: 5173)
VITE_PORT=5173

# Backend API URL for proxy (default: http://localhost:3000)
VITE_API_URL=http://localhost:3000
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

The app uses:
- **Hot Module Replacement (HMR)** for instant updates
- **ESLint** for code quality
- **Vite DevTools** for debugging (optional)

## Components

### AuthView
Handles user authentication (login/signup) with form validation and error handling.

### AppView
Main application view that loads posts and displays the feed.

### Header
Top navigation bar with notifications and user avatar.

### Compose
Post creation interface with text and image upload support.

### Feed
Displays all posts with infinite scroll and load more functionality.

### Post
Individual post card with likes, comments, and social interactions.

### BottomNav
Mobile-friendly bottom navigation bar.

## State Management

Uses React Context API for:
- **AuthContext**: User authentication state
- **PostContext**: Posts, likes, and comments state

## Styling

- Mobile-first responsive design
- CSS modules for component styles
- Global styles in `index.css`
- Smooth animations and transitions

## License

MIT
