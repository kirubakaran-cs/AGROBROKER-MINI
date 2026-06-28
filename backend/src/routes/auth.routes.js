import { Router } from 'express';
import { register, login, getProfile, updatePassword } from '../controllers/auth.controller.js';
import { authRegisterValidator, authLoginValidator, changePasswordValidator } from '../middleware/validator.js';
import { authenticate } from '../middleware/auth.js';
import { authorize } from '../middleware/role.js';

const router = Router();

// Public routes
router.post('/register', authRegisterValidator, register);
router.post('/login', authLoginValidator, login);

// Authenticated session context routes
router.get('/profile', authenticate, getProfile);
router.put('/change-password', authenticate, changePasswordValidator, updatePassword);

export default router;