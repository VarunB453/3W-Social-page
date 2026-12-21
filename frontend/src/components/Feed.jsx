import { usePosts } from '../contexts/post-context';
import Post from './Post';
import './Feed.css';

function Feed() {
  const { posts, pagination, loading, loadPosts } = usePosts();

  function handleLoadMore() {
    if (!loading && pagination.hasMore) {
      loadPosts(pagination.page + 1);
    }
  }

  if (loading && posts.length === 0) {
    return (
      <div className="feed-loading">
        <div className="spinner"></div>
        <p>Loading posts...</p>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="feed-empty">
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
        </svg>
        <h3>No posts yet</h3>
        <p>Be the first to share something!</p>
      </div>
    );
  }

  return (
    <div className="feed">
      <div className="feed-posts">
        {posts.map((post) => (
          <Post key={post.id} post={post} />
        ))}
      </div>
      {pagination.hasMore && (
        <button
          className="load-more-btn"
          onClick={handleLoadMore}
          disabled={loading}
        >
          {loading ? 'Loading...' : 'Load More'}
        </button>
      )}
    </div>
  );
}

export default Feed;
