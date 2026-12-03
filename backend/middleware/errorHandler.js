/**
 * Central error handler — must be registered LAST in Express middleware chain.
 * Catches all errors forwarded via next(err).
 */
const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500
  let message    = err.message    || 'Internal Server Error'

  // Mongoose: duplicate key (e.g. duplicate email)
  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0]
    message    = `A record with that ${field} already exists.`
    statusCode = 409
  }

  // Mongoose: cast error (invalid ObjectId)
  if (err.name === 'CastError') {
    message    = `Invalid ${err.path}: ${err.value}`
    statusCode = 400
  }

  // Mongoose: validation errors
  if (err.name === 'ValidationError') {
    message    = Object.values(err.errors).map(e => e.message).join('. ')
    statusCode = 422
  }

  // JWT errors (belt-and-suspenders; auth middleware also handles these)
  if (err.name === 'JsonWebTokenError')  { message = 'Invalid token.';  statusCode = 401 }
  if (err.name === 'TokenExpiredError')  { message = 'Token expired.';  statusCode = 401 }

  if (process.env.NODE_ENV === 'development') {
    console.error('💥 Error:', err)
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  })
}

module.exports = errorHandler
