function notFound(_req, res) {
  res.status(404).json({ message: 'Route not found' });
}

// eslint-disable-next-line no-unused-vars
function errorHandler(error, req, res, _next) {
  if (error.code === 11000) {
    return res.status(409).json({ message: 'Email is already registered' });
  }

  if (error.name === 'ValidationError') {
    const message = Object.values(error.errors).map((e) => e.message).join(', ');
    return res.status(400).json({ message });
  }

  if (error.name === 'MulterError') {
    const message = error.code === 'LIMIT_FILE_SIZE' ? 'Image must be 5MB or smaller' : error.message;
    return res.status(400).json({ message });
  }

  if (error.message === 'Only image files are allowed') {
    return res.status(400).json({ message: error.message });
  }

  console.error(error);
  res.status(error.status || 500).json({ message: error.message || 'Internal server error' });
}

module.exports = { notFound, errorHandler };
