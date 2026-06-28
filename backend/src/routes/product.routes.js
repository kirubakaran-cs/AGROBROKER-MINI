import { Router } from 'express';
import { 
  getAllProducts, 
  getProductById, 
  createProduct, 
  updateProduct, 
  deleteProduct 
} from '../controllers/product.controller.js';
import { productUpsertValidator } from '../middleware/validator.js';
import { authenticate } from '../middleware/auth.js';
import { authorize } from '../middleware/role.js';

const router = Router();

// Enforce standard middleware identity contexts across all commodity entries
router.use(authenticate);

router.get('/', getAllProducts);
router.get('/:id', getProductById);

// Standard broker and staff tiers can write or modify product lines; deletions require Admin rights
router.post('/', productUpsertValidator, createProduct);
router.put('/:id', productUpsertValidator, updateProduct);
router.delete('/:id', authorize('ADMIN'), deleteProduct);

export default router;