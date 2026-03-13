// server/routes/documentRoutes.js

const express = require('express');
const { body } = require('express-validator');
const {
  getDocuments,
  getDocument,
  createDocument,
  updateDocument,
  archiveDocument,
  deleteDocument,
  getExpiringDocuments,
} = require('../controllers/documentController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { ROLE_GROUPS } = require('../constants/roles');

const router = express.Router();

// ─── Validation ────────────────────────────────────────────────────────────────

const documentValidation = [
  body('project')
    .notEmpty().withMessage('Project is required')
    .isMongoId().withMessage('Invalid project ID'),

  body('name')
    .trim()
    .notEmpty().withMessage('Document name is required')
    .isLength({ max: 200 }).withMessage('Name cannot exceed 200 characters'),

  body('category')
    .notEmpty().withMessage('Category is required')
    .isIn([
      'architectural', 'structural', 'mep', 'approval',
      'legal', 'contract', 'report', 'estimation', 'other'
    ])
    .withMessage('Invalid category'),

  body('version')
    .optional()
    .isLength({ max: 20 }).withMessage('Version string cannot exceed 20 characters'),

  body('expiryDate')
    .optional()
    .isISO8601().withMessage('Invalid expiry date'),
];

// ─── Routes ────────────────────────────────────────────────────────────────────

// Expiring documents — before /:id
router.get(
  '/expiring',
  protect,
  authorize(...ROLE_GROUPS.MANAGEMENT),
  getExpiringDocuments
);

// Main CRUD
router.route('/')
  .get(protect, getDocuments)
  .post(protect, authorize(...ROLE_GROUPS.INTERNAL), documentValidation, createDocument);

router.route('/:id')
  .get(protect, getDocument)
  .put(protect, authorize(...ROLE_GROUPS.INTERNAL), updateDocument)
  .delete(protect, authorize(...ROLE_GROUPS.ADMIN_ONLY), deleteDocument);

// Archive (soft delete)
router.put(
  '/:id/archive',
  protect,
  authorize(...ROLE_GROUPS.MANAGEMENT),
  archiveDocument
);

module.exports = router;
