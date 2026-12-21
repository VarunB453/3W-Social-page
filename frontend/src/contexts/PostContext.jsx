import { createContext, useContext, useEffect, useState } from 'react';
import { API_BASE, postAPI } from '../services/api';
import { useAuth } from './AuthContext';

const PostContext = createContext(null);

export function PostProvider({ children }) {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, hasMore: true });
  const [loading, setLoading] = useState(false);

  // Subscribe to public real-time feed events (SSE). Reconnect when the
  // logged-in user changes so likedByMe is personalized per session.
  useEffect(() => {
    const source = new EventSource(`${API_BASE}/events`, { withCredentials: true });

    source.addEventListener('post:created', (event) => {
      const { post } = JSON.parse(event.data);
      if (!post) return;
      setPosts(prev => {
        const exists = prev.some(p => p.id === post.id);
        if (exists) {
          return prev.map(p => (p.id === post.id ? post : p));
        }
        return [post, ...prev];
      });
    });

    source.addEventListener('post:updated', (event) => {
      const { post } = JSON.parse(event.data);
      if (!post) return;
      setPosts(prev =>
        prev.map(p => (p.id === post.id ? post : p))
      );
    });

    return () => source.close();
  }, [user?.id]);

  async function loadPosts(page = 1) {
    setLoading(true);
    try {
      const data = await postAPI.getPosts(page, 10);
      if (page === 1) {
        setPosts(data.posts);
      } else {
        setPosts(prev => [...prev, ...data.posts]);
      }
      setPagination(data.pagination);
    } catch (error) {
      console.error('Failed to load posts:', error);
    } finally {
      setLoading(false);
    }
  }

  async function createPost(formData) {
    const data = await postAPI.createPost(formData);
    setPosts(prev => {
      if (prev.some(p => p.id === data.post.id)) {
        return prev.map(p => (p.id === data.post.id ? data.post : p));
      }
      return [data.post, ...prev];
    });
    return data;
  }

  async function likePost(postId) {
    try {
      const data = await postAPI.likePost(postId);
      setPosts(prev =>
        prev.map(post => (post.id === postId ? data.post : post))
      );
    } catch (error) {
      console.error('Failed to like post:', error);
      throw error;
    }
  }

  async function addComment(postId, text) {
    const data = await postAPI.addComment(postId, text);
    setPosts(prev =>
      prev.map(post => (post.id === postId ? data.post : post))
    );
    return data;
  }

  return (
    <PostContext.Provider
      value={{
        posts,
        pagination,
        loading,
        loadPosts,
        createPost,
        likePost,
        addComment,
      }}
    >
      {children}
    </PostContext.Provider>
  );
}

export function usePosts() {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error('usePosts must be used within PostProvider');
  }
  return context;
}
