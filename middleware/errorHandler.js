/**
 * Wraps async route handlers so thrown errors are passed to next().
 */
function asyncHandler(fn) {
  return (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
}

/**
 * Global error handler. Sends consistent JSON error responses.
 */
function errorHandler(err, req, res, next) {
  let status = err.statusCode || err.status || 500;
  let message = err.message || "Internal server error";

  if (err.name === "ValidationError") {
    status = 400;
    message = Object.values(err.errors || {})
      .map((e) => e.message)
      .join("; ") || message;
  }
  if (err.code === 11000) {
    status = 409;
    message = "Resource already exists (e.g. email already registered)";
  }

  const response = { error: message };
  if (err.response?.data && process.env.NODE_ENV === "development") {
    response.details = err.response.data;
  }
  res.status(status).json(response);
}

module.exports = { asyncHandler, errorHandler };
