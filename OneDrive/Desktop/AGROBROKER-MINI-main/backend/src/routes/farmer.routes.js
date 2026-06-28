import { Router } from 'express';
import { 
  getAllFarmers, 
  getFarmerById, 
  createFarmer, 
  updateFarmer, 
  deleteFarmer 
} from '../controllers/farmer.controller.js';
import { farmerUpsertValidator } from '../middleware/validator.js';
import { authenticate } from '../middleware/auth.js';
import { authorize } from '../middleware/role.js';

const router = Router();

// All operational management vectors are gated by session authentication
router.use(authenticate);

router.get('/', getAllFarmers);
router.get('/:id', getFarmerById);
router.post('/', farmerUpsertValidator, createFarmer);
router.put('/:id', farmerUpsertValidator, updateFarmer);

// Restrict raw deletion capabilities strictly to the platform administrator profile
router.delete('/:id', authorize('ADMIN'), deleteFarmer);

export default router;