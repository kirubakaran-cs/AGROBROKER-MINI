import { Router } from 'express';
import { 
  getAllTransactions, 
  createTransaction, 
  cancelTransaction 
} from '../controllers/transaction.controller.js';
import { transactionCreateValidator } from '../middleware/validator.js';
import { authenticate } from '../middleware/auth.js';
import { authorize } from '../middleware/role.js';

const router = Router();

// Core trading floor execution routing channels
router.use(authenticate);

router.get('/', getAllTransactions);
router.post('/', transactionCreateValidator, createTransaction);

// Only structural managers with explicitly elevated privileges can execute reversals/cancellations
router.put('/:id/cancel', authorize('ADMIN', 'BROKER'), cancelTransaction);

export default router;