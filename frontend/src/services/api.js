// In production (Vercel), call the deployed backend directly via VITE_API_URL.
// In development, use relative URLs so Vite's proxy handles /api and /uploads;
// that keeps requests same-origin and avoids CORS / third-party cookie issues.
const API_ORIGIN = import.meta.env.PROD
  ? (import.meta.env.VITE_API_URL || '').replace(/\/+$/, '')
  : '';

export const API_BASE = API_ORIGIN ? `${API_ORIGIN}/api` : '/api';

if (import.meta.env.PROD && !API_ORIGIN) {
  console.error('[api] VITE_API_URL is not set, so API requests will hit the frontend origin instead of the backend.');
}

export function mediaUrl(path) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  return API_ORIGIN ? `${API_ORIGIN}${path}` : path;
}

class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
    this.name = 'ApiError';
  }
}

async function request(endpoint, options = {}) {
  const url = `${API_BASE}${endpoint}`;
  const config = {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Request failed' }));
      throw new ApiError(errorData.message || `HTTP ${response.status}`, response.status);
    }

    return await response.json();
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(error.message || 'Network error', 0);
  }
}

export const authAPI = {
  async signup(data) {
    return request('/auth/signup', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async login(data) {
    return request('/auth/login', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },

  async logout() {
    return request('/auth/logout', {
      method: 'POST',
    });
  },

  async me() {
    return request('/auth/me');
  },
};

export const postAPI = {
  async getPosts(page = 1, limit = 10) {
    return request(`/posts?page=${page}&limit=${limit}`);
  },

  async createPost(formData) {
    return request('/posts', {
      method: 'POST',
      headers: {}, // Let browser set Content-Type for FormData
      body: formData,
    });
  },

  async likePost(postId) {
    return request(`/posts/${postId}/like`, {
      method: 'POST',
    });
  },

  async addComment(postId, text) {
    return request(`/posts/${postId}/comments`, {
      method: 'POST',
      body: JSON.stringify({ text }),
    });
  },
};

export { ApiError };
