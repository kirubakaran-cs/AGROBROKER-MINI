import { Router } from 'express';
import {
  register,
  login,
  forgotPassword,
  getProfile,
  updatePassword
} from '../controllers/auth.controller.js';

import {
  authRegisterValidator,
  authLoginValidator,
  changePasswordValidator
} from '../middleware/validator.js';

import { authenticate } from '../middleware/auth.js';

const router = Router();

// Public routes
router.post('/register', authRegisterValidator, register);
router.post('/login', authLoginValidator, login);
router.post('/forgot-password', forgotPassword);

// Protected routes
router.get('/profile', authenticate, getProfile);
router.put('/change-password', authenticate, changePasswordValidator, updatePassword);

export default router;