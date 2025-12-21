function notFound(req, res, next) {
  res.status(404).json({ message: 'Resource not found' });
}

function errorHandler(err, req, res, next) {
  const statusCode = err.status || 500;
  const payload = {
    message: err.message || 'Internal server error'
  };

  if (process.env.NODE_ENV !== 'production' && err.details) {
    payload.details = err.details;
  }

  if (process.env.NODE_ENV !== 'production') {
    console.error(err);
  }

  res.status(statusCode).json(payload);
}

module.exports = {
  notFound,
  errorHandler
};
