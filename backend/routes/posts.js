const express = require('express');
const multer = require('multer');
const Post = require('../models/Post');
const { requireAuth } = require('../middleware/auth');
const { broadcastPost } = require('../realtime');

const router = express.Router();

// Keep uploads in memory and store the bytes in the post document itself.
// Hosted filesystems (e.g. Render) are ephemeral, so files written to local
// disk disappear on restart/redeploy while MongoDB rows survive.
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter(_req, file, cb) {
    if (!file.mimetype.startsWith('image/')) {
      return cb(new Error('Only image files are allowed'));
    }
    cb(null, true);
  },
});

// Public feed: newest first, paginated. Auth optional so anonymous users can read.
router.get('/', async (req, res, next) => {
  try {
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 10, 1), 50);
    const skip = (page - 1) * limit;

    const [posts, total] = await Promise.all([
      Post.find({}).sort({ createdAt: -1 }).skip(skip).limit(limit),
      Post.countDocuments({}),
    ]);

    res.json({
      posts: posts.map((post) => post.toFeedJSON(req.user?._id)),
      pagination: { page, limit, total, hasMore: skip + posts.length < total },
    });
  } catch (error) {
    next(error);
  }
});

router.post('/', requireAuth, upload.single('image'), async (req, res, next) => {
  try {
    const text = String(req.body.text || '').trim();
    const hasImage = Boolean(req.file);

    if (!text && !hasImage) {
      return res.status(400).json({ message: 'Provide text, an image, or both' });
    }

    const post = await Post.create({
      author: req.user._id,
      authorUsername: req.user.username,
      text,
      imageData: hasImage ? req.file.buffer : null,
      imageMime: hasImage ? req.file.mimetype : '',
    });

    broadcastPost('post:created', post);
    res.status(201).json({ post: post.toFeedJSON(req.user._id) });
  } catch (error) {
    next(error);
  }
});

router.post('/:id/like', requireAuth, async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    const userId = req.user._id;
    const index = post.likes.findIndex((id) => id.toString() === userId.toString());
    if (index >= 0) {
      post.likes.splice(index, 1); // unlike
    } else {
      post.likes.push(userId); // like, duplicates prevented by array membership check
    }

    await post.save();
    broadcastPost('post:updated', post);
    res.json({ post: post.toFeedJSON(req.user._id) });
  } catch (error) {
    next(error);
  }
});

router.post('/:id/comments', requireAuth, async (req, res, next) => {
  try {
    const text = String(req.body.text || '').trim();
    if (!text) return res.status(400).json({ message: 'Comment text is required' });
    if (text.length > 500) return res.status(400).json({ message: 'Comment must be 500 characters or fewer' });

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ message: 'Post not found' });

    post.comments.push({ user: req.user._id, username: req.user.username, text });
    await post.save();

    broadcastPost('post:updated', post);
    res.status(201).json({ post: post.toFeedJSON(req.user._id) });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
