import { Router } from 'express';
import { 
  getAllPayments, 
  createPayment, 
  getFarmerBalanceSummary 
} from '../controllers/payment.controller.js';
import { paymentCreateValidator } from '../middleware/validator.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// Ledger routes require active user session verification
router.use(authenticate);

router.get('/', getAllPayments);
router.post('/', paymentCreateValidator, createPayment);
router.get('/balances/:farmerId', getFarmerBalanceSummary);

export default router;