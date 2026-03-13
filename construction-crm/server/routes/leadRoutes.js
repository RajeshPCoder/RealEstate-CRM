// server/routes/leadRoutes.js

const express = require('express');
const { body } = require('express-validator');
const {
  getLeads,
  getLead,
  createLead,
  updateLead,
  deleteLead,
  addInteraction,
  addLeadNote,
  convertToClient,
  getLeadPipeline,
  getOverdueFollowUps
} = require('../controllers/leadController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { ROLE_GROUPS } = require('../constants/roles');

const router = express.Router();

// Validation rules
const leadValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Lead name is required')
    .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
  
  body('phone')
    .matches(/^[0-9]{10}$/).withMessage('Valid 10-digit phone number required'),
  
  body('email')
    .optional()
    .isEmail().withMessage('Valid email required'),
  
  body('source')
    .notEmpty().withMessage('Lead source is required')
    .isIn(['website', 'referral', 'cold-call', 'walk-in', 'social-media', 'exhibition', 'advertisement', 'other'])
    .withMessage('Invalid lead source'),
  
  body('projectType')
    .notEmpty().withMessage('Project type is required')
    .isIn(['residential', 'commercial', 'industrial', 'infrastructure', 'interior', 'other'])
    .withMessage('Invalid project type'),
  
  body('projectDetails.estimatedBudget')
    .optional()
    .isNumeric().withMessage('Budget must be a number')
    .isFloat({ min: 0 }).withMessage('Budget cannot be negative')
];

const interactionValidation = [
  body('type')
    .notEmpty().withMessage('Interaction type is required')
    .isIn(['call', 'email', 'meeting', 'site-visit', 'whatsapp', 'other'])
    .withMessage('Invalid interaction type'),
  
  body('subject')
    .trim()
    .notEmpty().withMessage('Subject is required')
];

// Stats routes (must be before /:id routes)
router.get('/stats/pipeline', protect, getLeadPipeline);
router.get('/follow-ups/overdue', protect, getOverdueFollowUps);

// Main CRUD routes
router.route('/')
  .get(protect, getLeads)
  .post(protect, authorize(...ROLE_GROUPS.SALES), leadValidation, createLead);

router.route('/:id')
  .get(protect, getLead)
  .put(protect, authorize(...ROLE_GROUPS.SALES), updateLead)
  .delete(protect, authorize(...ROLE_GROUPS.MANAGEMENT), deleteLead);

// Interaction routes
router.post('/:id/interactions', protect, interactionValidation, addInteraction);

// Notes route
router.post('/:id/notes', protect, addLeadNote);

// Convert to client
router.post('/:id/convert', protect, authorize(...ROLE_GROUPS.SALES), convertToClient);

module.exports = router;
