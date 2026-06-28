import { Router } from 'express';
import { getSummaryMetrics } from '../controllers/dashboard.controller.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// Dashboard analytical endpoints require active user session verification
router.get('/metrics', authenticate, getSummaryMetrics);

export default router;