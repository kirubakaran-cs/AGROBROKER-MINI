/**
 * Global Error Handling Middleware
 * Catch-all block to prevent system crashes and format clean JSON error payloads
 */
export const errorHandler = (err, req, res, next) => {
  console.error('--- System Error Stack Trace ---');
  console.error(err.stack);
  console.error('--------------------------------');

  // Handle Prisma Database Known Request Errors
  if (err.code && err.code.startsWith('P')) {
    if (err.code === 'P2002') {
      return res.status(409).json({
        success: false,
        message: 'Database Conflict: Unique constraint failed on one or more fields.',
        errors: err.meta?.target || null
      });
    }
    if (err.code === 'P2025') {
      return res.status(404).json({
        success: false,
        message: 'Record not found: The requested entity does not exist.',
        errors: null
      });
    }
    return res.status(400).json({
      success: false,
      message: `Database Execution Error: ${err.message}`,
      errors: err.code
    });
  }

  // Handle JWT errors
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({
      success: false,
      message: 'Invalid authorization token. Access denied.',
      errors: null
    });
  }

  if (err.name === 'TokenExpiredError') {
    return res.status(401).json({
      success: false,
      message: 'Authorization token has expired. Please authenticate again.',
      errors: null
    });
  }

  // Fallback structural server error response
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error. Please contact systems administrator.';

  return res.status(statusCode).json({
    success: false,
    message,
    errors: process.env.NODE_ENV === 'development' ? err.stack : null
  });
};