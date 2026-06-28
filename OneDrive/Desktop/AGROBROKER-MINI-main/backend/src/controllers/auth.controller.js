import { PrismaClient } from '@prisma/client';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';

const prisma = new PrismaClient();

/**
 * Controller handling standard administrative identity creation workflows
 */
export const register = async (req, res, next) => {
  try {
    const { email, password, name, role } = req.body;

    // Verify system accounts isolation barrier to block duplicate profiles
    const existingUser = await prisma.user.findUnique({
      where: { email }
    });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: 'Account Registration Rejected: Email resource pointer is already allocated to a system operator.'
      });
    }

    // Hash user passwords using robust cryptography parameters
    const saltRounds = 10;
    const hashedPassword = await bcryptjs.hash(password, saltRounds);

    // Write persistence records securely into backend database
    const newUser = await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        name,
        role: role || 'BROKER'
      },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true
      }
    });

    return res.status(201).json({
      success: true,
      message: 'System account registration completed successfully.',
      data: newUser
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Controller driving stateful authentication and token issuance mechanics
 */
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Isolate targeting parameters against structural table entries
    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Authentication Failure: Invalid access credentials provided.'
      });
    }

    // Verify incoming verification hashes match the original database entry
    const isPasswordValid = await bcryptjs.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: 'Authentication Failure: Invalid access credentials provided.'
      });
    }

    // Calculate cryptographic authentication tokens with defined lifespans
    const jwtSecret = process.env.JWT_SECRET || 'AGRO_BROKER_SUPER_SECURE_PRODUCTION_JWT_SECRET_STRING_2026';
    const tokenExpires = process.env.JWT_EXPIRES_IN || '8h';
    
    const accessToken = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      jwtSecret,
      { expiresIn: tokenExpires }
    );

    return res.status(200).json({
      success: true,
      message: 'Identity validation passed. Cryptographic token session activated.',
      data: {
        token: accessToken,
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role
        }
      }
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Retrieves the profile of the currently authenticated session operator
 */
export const getProfile = async (req, res, next) => {
  try {
    // Rely strictly on active request execution pipeline state
    const profile = await prisma.user.findUnique({
      where: { id: req.user.id },
      select: {
        id: true,
        email: true,
        name: true,
        role: true,
        createdAt: true,
        updatedAt: true
      }
    });

    return res.status(200).json({
      success: true,
      message: 'Active profile information retrieved successfully.',
      data: profile
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * Handles security operations to modify system authorization passwords
 */
export const updatePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await prisma.user.findUnique({
      where: { id: req.user.id }
    });

    // Authenticate authorization context validity prior to rewriting security bounds
    const isCurrentValid = await bcryptjs.compare(currentPassword, user.password);
    if (!isCurrentValid) {
      return res.status(400).json({
        success: false,
        message: 'Security Violation: Provided current validation password does not match records.'
      });
    }

    const saltRounds = 10;
    const hashedNewPassword = await bcryptjs.hash(newPassword, saltRounds);

    await prisma.user.update({
      where: { id: req.user.id },
      data: { password: hashedNewPassword }
    });

    return res.status(200).json({
      success: true,
      message: 'Security credentials updated successfully.'
    });
  } catch (error) {
    return next(error);
  }
};

export const forgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await prisma.user.findUnique({
      where: { email }
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Email not found."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Password reset request accepted."
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error"
    });
  }
};