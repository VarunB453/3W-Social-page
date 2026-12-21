import { useState, useRef } from 'react';
import { useAuth } from '../contexts/auth-context';
import { usePosts } from '../contexts/post-context';
import './Compose.css';

function Compose() {
  const { user } = useAuth();
  const { createPost } = usePosts();
  const [text, setText] = useState('');
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const fileInputRef = useRef(null);

  function handleImageSelect(e) {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setError('Image must be less than 5MB');
        return;
      }
      setImage(file);
      setPreview(URL.createObjectURL(file));
      setError('');
    }
  }

  function removeImage() {
    setImage(null);
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }

  async function handlePost() {
    if (!text.trim() && !image) {
      setError('Please write something or add an image');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const formData = new FormData();
      if (text.trim()) formData.append('text', text.trim());
      if (image) formData.append('image', image);

      await createPost(formData);
      setText('');
      removeImage();
    } catch (err) {
      setError(err.message || 'Failed to create post');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="compose-card">
      <div className="compose-header">
        <div className="compose-avatar">{user?.initials || 'JD'}</div>
        <textarea
          className="compose-input"
          placeholder="What's on your mind?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          maxLength={2000}
          rows={3}
        />
      </div>

      {preview && (
        <div className="compose-preview">
          <img src={preview} alt="Preview" />
          <button
            className="remove-preview"
            onClick={removeImage}
            aria-label="Remove image"
          >
            ×
          </button>
        </div>
      )}

      {error && <p className="compose-error">{error}</p>}

      <div className="compose-actions">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageSelect}
          hidden
        />
        <button
          className="btn-add-image"
          onClick={() => fileInputRef.current?.click()}
          disabled={loading}
        >
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z" />
          </svg>
          Add Image
        </button>
        <button
          className="btn-post"
          onClick={handlePost}
          disabled={loading || (!text.trim() && !image)}
        >
          {loading ? 'Posting...' : 'Post'}
        </button>
      </div>
    </div>
  );
}

export default Compose;
