// server/routes/complianceRoutes.js

const express = require('express');
const { body } = require('express-validator');
const {
  getComplianceItems,
  getComplianceItem,
  createComplianceItem,
  updateComplianceItem,
  deleteComplianceItem,
  submitComplianceItem,
  approveComplianceItem,
  rejectComplianceItem,
  renewComplianceItem,
  addComplianceNote,
  getComplianceAlerts,
  getComplianceOverview,
  runComplianceNotifications
} = require('../controllers/complianceController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { ROLE_GROUPS } = require('../constants/roles');

const router = express.Router();

const complianceValidation = [
  body('project')
    .notEmpty().withMessage('Project is required')
    .isMongoId().withMessage('Invalid project ID'),
  body('title')
    .trim()
    .notEmpty().withMessage('Compliance title is required')
    .isLength({ max: 150 }).withMessage('Title cannot exceed 150 characters'),
  body('type')
    .notEmpty().withMessage('Compliance type is required')
    .isIn([
      'building-plan-approval', 'fire-noc', 'labour-license', 'insurance',
      'rera-registration', 'gst-registration', 'environmental-clearance',
      'electrical-clearance', 'structural-stability', 'occupancy-certificate',
      'contract', 'other'
    ])
    .withMessage('Invalid compliance type'),
  body('category')
    .notEmpty().withMessage('Compliance category is required')
    .isIn(['approval', 'legal', 'license', 'insurance', 'tax', 'certification', 'contract', 'other'])
    .withMessage('Invalid compliance category'),
  body('document')
    .optional()
    .isMongoId().withMessage('Invalid document ID'),
  body('assignedTo')
    .optional()
    .isMongoId().withMessage('Invalid assigned user ID'),
  body('expiryDate')
    .optional()
    .isISO8601().withMessage('Invalid expiry date')
];

router.get('/overview', protect, authorize(...ROLE_GROUPS.MANAGEMENT), getComplianceOverview);
router.get('/alerts', protect, authorize(...ROLE_GROUPS.INTERNAL), getComplianceAlerts);
router.post('/notifications/run', protect, authorize(...ROLE_GROUPS.MANAGEMENT), runComplianceNotifications);

router.route('/')
  .get(protect, authorize(...ROLE_GROUPS.INTERNAL), getComplianceItems)
  .post(protect, authorize(...ROLE_GROUPS.MANAGEMENT), complianceValidation, createComplianceItem);

router.route('/:id')
  .get(protect, authorize(...ROLE_GROUPS.INTERNAL), getComplianceItem)
  .put(protect, authorize(...ROLE_GROUPS.PROJECTS, ...ROLE_GROUPS.MANAGEMENT), updateComplianceItem)
  .delete(protect, authorize(...ROLE_GROUPS.MANAGEMENT), deleteComplianceItem);

router.post('/:id/submit', protect, authorize(...ROLE_GROUPS.PROJECTS, ...ROLE_GROUPS.MANAGEMENT), submitComplianceItem);
router.post('/:id/approve', protect, authorize(...ROLE_GROUPS.MANAGEMENT), approveComplianceItem);
router.post('/:id/reject', protect, authorize(...ROLE_GROUPS.MANAGEMENT), rejectComplianceItem);
router.post('/:id/renew', protect, authorize(...ROLE_GROUPS.PROJECTS, ...ROLE_GROUPS.MANAGEMENT), renewComplianceItem);
router.post('/:id/notes', protect, authorize(...ROLE_GROUPS.INTERNAL), addComplianceNote);

module.exports = router;
