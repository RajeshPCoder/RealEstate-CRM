// server/routes/clientRoutes.js

const express = require('express');
const { body } = require('express-validator');
const {
  getClients,
  getClient,
  createClient,
  updateClient,
  deleteClient,
  addClientNote,
  getClientStats
} = require('../controllers/clientController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { ROLE_GROUPS } = require('../constants/roles');

const router = express.Router();

// Validation rules
const clientValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Client name is required')
    .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
  
  body('contacts')
    .isArray({ min: 1 }).withMessage('At least one contact is required'),
  
  body('contacts.*.name')
    .trim()
    .notEmpty().withMessage('Contact name is required'),
  
  body('contacts.*.phone')
    .matches(/^[0-9]{10}$/).withMessage('Valid 10-digit phone number required'),
  
  body('contacts.*.email')
    .optional()
    .isEmail().withMessage('Valid email required'),
  
  body('type')
    .optional()
    .isIn(['individual', 'company', 'partnership', 'trust', 'government'])
    .withMessage('Invalid client type'),
  
  body('gstNumber')
    .optional()
    .matches(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/)
    .withMessage('Invalid GST number format'),
  
  body('panNumber')
    .optional()
    .matches(/^[A-Z]{5}[0-9]{4}[A-Z]{1}$/)
    .withMessage('Invalid PAN number format')
];

// Stats route (must be before /:id route)
router.get(
  '/stats/overview',
  protect,
  authorize(...ROLE_GROUPS.MANAGEMENT),
  getClientStats
);

// Main CRUD routes
router.route('/')
  .get(protect, getClients)
  .post(protect, authorize(...ROLE_GROUPS.SALES), clientValidation, createClient);

router.route('/:id')
  .get(protect, getClient)
  .put(protect, authorize(...ROLE_GROUPS.SALES), updateClient)
  .delete(protect, authorize(...ROLE_GROUPS.EXECUTIVE), deleteClient);

// Notes route
router.post('/:id/notes', protect, addClientNote);

module.exports = router;
