// server/routes/projectRoutes.js

const express = require('express');
const { body } = require('express-validator');
const {
  getProjects,
  getProject,
  createProject,
  updateProject,
  deleteProject,
  assignTeam,
  addMilestone,
  updateMilestone,
  deleteMilestone,
  addProjectNote,
  getProjectStats,
} = require('../controllers/projectController');
const { protect, authorize } = require('../middleware/authMiddleware');
const { ROLE_GROUPS } = require('../constants/roles');

const router = express.Router();

// ─── Validation ────────────────────────────────────────────────────────────────

const projectValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Project name is required')
    .isLength({ max: 150 }).withMessage('Name cannot exceed 150 characters'),

  body('type')
    .notEmpty().withMessage('Project type is required')
    .isIn(['residential', 'commercial', 'industrial', 'infrastructure', 'interior', 'renovation', 'other'])
    .withMessage('Invalid project type'),

  body('client')
    .notEmpty().withMessage('Client is required')
    .isMongoId().withMessage('Invalid client ID'),

  body('budget.estimatedCost')
    .optional()
    .isNumeric().withMessage('Budget must be a number')
    .isFloat({ min: 0 }).withMessage('Budget cannot be negative'),

  body('specifications.builtUpArea')
    .optional()
    .isNumeric().withMessage('Built-up area must be a number')
    .isFloat({ min: 0 }).withMessage('Area cannot be negative'),

  body('specifications.floors')
    .optional()
    .isInt({ min: 0 }).withMessage('Floors must be a non-negative integer'),
];

const milestoneValidation = [
  body('name')
    .trim()
    .notEmpty().withMessage('Milestone name is required')
    .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),

  body('phase')
    .notEmpty().withMessage('Phase is required')
    .isIn([
      'pre-construction', 'foundation', 'superstructure', 'roofing',
      'mep', 'plastering', 'flooring', 'finishing', 'handover'
    ])
    .withMessage('Invalid phase'),

  body('progress')
    .optional()
    .isInt({ min: 0, max: 100 }).withMessage('Progress must be between 0 and 100'),
];

// ─── Routes ────────────────────────────────────────────────────────────────────

// Stats route — must be before /:id
router.get(
  '/stats/overview',
  protect,
  authorize(...ROLE_GROUPS.MANAGEMENT),
  getProjectStats
);

// Main CRUD
router.route('/')
  .get(protect, getProjects)
  .post(protect, authorize(...ROLE_GROUPS.MANAGEMENT), projectValidation, createProject);

router.route('/:id')
  .get(protect, getProject)
  .put(protect, authorize(...ROLE_GROUPS.PROJECTS), updateProject)
  .delete(protect, authorize(...ROLE_GROUPS.ADMIN_ONLY), deleteProject);

// Team assignment
router.put(
  '/:id/team',
  protect,
  authorize(...ROLE_GROUPS.MANAGEMENT),
  assignTeam
);

// Milestones
router.post(
  '/:id/milestones',
  protect,
  authorize(...ROLE_GROUPS.PROJECTS),
  milestoneValidation,
  addMilestone
);

router.route('/:id/milestones/:milestoneId')
  .put(protect, authorize(...ROLE_GROUPS.SITE),     updateMilestone)
  .delete(protect, authorize(...ROLE_GROUPS.PROJECTS), deleteMilestone);

// Notes
router.post('/:id/notes', protect, authorize(...ROLE_GROUPS.INTERNAL), addProjectNote);

module.exports = router;
