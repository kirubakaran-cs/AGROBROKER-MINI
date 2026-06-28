import jwt from 'jsonwebtoken';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

/**
 * Authentication Middleware
 * Validates the incoming Bearer token from the authorization headers
 */
export const authenticate = async (req, res, next) => {
  try {
    let token = null;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access Denied: Missing authentication token.'
      });
    }

    // Verify token validity against JWT secret
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'AGRO_BROKER_SUPER_SECURE_PRODUCTION_JWT_SECRET_STRING_2026');

    // Fetch user execution context from database
    const user = await prisma.user.findUnique({
      where: { id: decoded.id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true
      }
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Access Denied: The user account assigned to this token no longer exists.'
      });
    }

    // Bind current user contextual scope directly to Request Object
    req.user = user;
    return next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Access Denied: Invalid or expired security token.',
      errors: error.message
    });
  }
};