/**
 * Role-Based Access Control Middleware
 * Restricts route invocation to permitted system roles
 * @param {...string} allowedRoles - The explicit roles authorized to access the execution route
 */
export const authorize = (...allowedRoles) => {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized: Authentication runtime execution context is missing.'
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        message: `Forbidden Access: Your security profile [${req.user.role}] lacks clearance for this operation.`
      });
    }

    return next();
  };
};