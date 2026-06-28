import { validationResult, body, param, query } from 'express-validator';

/**
 * Universal request interceptor to evaluate sanitization and structural rules.
 * If validation violations exist, intercepts further execution and returns a 400 response.
 */
export const validateRequest = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Validation Failure: The client payload failed constraint verification.',
      errors: errors.array().map(err => ({ field: err.path, message: err.msg }))
    });
  }
  return next();
};

// --- AUTH VALIDATION SCHEMAS ---
export const authRegisterValidator = [
  body('email').isEmail().withMessage('Provide a valid email address.').normalizeEmail(),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long.'),
  body('name').notEmpty().withMessage('Name field is required.').trim(),
  body('role').optional().isIn(['ADMIN', 'BROKER', 'STAFF']).withMessage('Invalid system authorization profile.'),
  validateRequest
];

export const authLoginValidator = [
  body('email').isEmail().withMessage('Provide a valid login account email.').normalizeEmail(),
  body('password').notEmpty().withMessage('Security clearance password cannot be empty.'),
  validateRequest
];

export const changePasswordValidator = [
  body('currentPassword').notEmpty().withMessage('Current validation password is required.'),
  body('newPassword').isLength({ min: 6 }).withMessage('New password must be at least 6 characters long.'),
  validateRequest
];

// --- FARMER VALIDATION SCHEMAS ---
export const farmerUpsertValidator = [
  body('name').notEmpty().withMessage('Farmer name cannot be blank.').trim(),
  body('phone').isMobilePhone('any').withMessage('Provide a valid, verifiable telephone contact number.'),
  body('address').notEmpty().withMessage('Street address info is mandatory.').trim(),
  body('village').notEmpty().withMessage('Village coordinate context is required.').trim(),
  body('district').notEmpty().withMessage('Administrative district is required.').trim(),
  body('state').notEmpty().withMessage('Geographic state is required.').trim(),
  validateRequest
];

// --- PRODUCT VALIDATION SCHEMAS ---
export const productUpsertValidator = [
  body('name').notEmpty().withMessage('Product nomenclature identifier cannot be empty.').trim(),
  body('category').notEmpty().withMessage('Product category classification is required.').trim(),
  body('stock').isFloat({ min: 0 }).withMessage('Initial stock inventory metrics must be non-negative numbers.'),
  body('unit').notEmpty().withMessage('Unit of measurement scale designation is required.').trim().toUpperCase(),
  body('basePrice').isFloat({ min: 0 }).withMessage('Base acquisition price target metrics must be non-negative numbers.'),
  validateRequest
];

// --- TRANSACTION VALIDATION SCHEMAS ---
export const transactionCreateValidator = [
  body('farmerId').isInt({ min: 1 }).withMessage('A valid Integer Database primary key identifying a Farmer record is required.'),
  body('productId').isInt({ min: 1 }).withMessage('A valid Integer Database primary key identifying a Product record is required.'),
  body('quantity').isFloat({ min: 0.01 }).withMessage('Operational deal weight volume scale metrics must exceed zero.'),
  body('ratePerUnit').isFloat({ min: 0.01 }).withMessage('Trading floor market value assignment valuation per unit must exceed zero.'),
  body('brokerageRate').isFloat({ min: 0, max: 100 }).withMessage('Brokerage commission rates must exist safely between 0% and 100%.'),
  body('type').isIn(['BUY', 'SELL']).withMessage('Transaction workflow classification orientation context must be either BUY or SELL.'),
  validateRequest
];

// --- PAYMENT VALIDATION SCHEMAS ---
export const paymentCreateValidator = [
  body('farmerId').isInt({ min: 1 }).withMessage('Target entity connection validation requires a valid integer identifier for a Farmer.'),
  body('amount').isFloat({ min: 0.01 }).withMessage('Financial transactional velocity movement ledger transfers must exceed zero.'),
  body('type').isIn(['INBOUND', 'OUTBOUND']).withMessage('Financial settlement structural configuration paths must track explicitly via INBOUND or OUTBOUND.'),
  body('method').isIn(['CASH', 'BANK_TRANSFER', 'UPI', 'CHECK']).withMessage('Unrecognized standard system financial instrument transaction methodology.'),
  body('referenceNo').optional().trim(),
  body('remarks').optional().trim(),
  validateRequest
];