const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    username: { type: String, required: true, trim: true },
    text: { type: String, required: true, trim: true, maxlength: 500 },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

const postSchema = new mongoose.Schema(
  {
    author: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    authorUsername: { type: String, required: true, trim: true, index: true },
    text: { type: String, default: '', trim: true, maxlength: 2000 },
    // Legacy path for posts created before images were stored in the document.
    imagePath: { type: String, default: '' },
    // Image bytes stored inline so they survive ephemeral hosting filesystems.
    // Raw bytes are kept in MongoDB (BSON binary); the API exposes them as a
    // base64 data URL in `imagePath`.
    imageData: { type: Buffer, default: null },
    imageMime: { type: String, default: '' },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    comments: [commentSchema],
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

postSchema.index({ createdAt: -1 });
postSchema.index({ likes: 1 });

postSchema.methods.toFeedJSON = function toFeedJSON(currentUserId) {
  const likedByMe = currentUserId
    ? this.likes.some((id) => id.toString() === currentUserId.toString())
    : false;

  let imagePath = this.imagePath || '';
  if (this.imageData && this.imageData.length > 0) {
    imagePath = `data:${this.imageMime || 'image/jpeg'};base64,${this.imageData.toString('base64')}`;
  }

  return {
    id: this._id,
    text: this.text,
    imagePath,
    author: {
      id: this.author,
      username: this.authorUsername,
    },
    createdAt: this.createdAt,
    likeCount: this.likes.length,
    likedByMe,
    commentCount: this.comments.length,
    comments: this.comments
      .slice()
      .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt))
      .map((comment) => ({
        id: comment._id,
        username: comment.username,
        text: comment.text,
        createdAt: comment.createdAt,
      })),
  };
};

module.exports = mongoose.model('Post', postSchema);
