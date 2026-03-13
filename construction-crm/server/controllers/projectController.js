// server/controllers/projectController.js

const asyncHandler = require('express-async-handler');
const { validationResult } = require('express-validator');
const Project  = require('../models/projectModel');
const Document = require('../models/documentModel');
const { ROLES } = require('../constants/roles');

// Roles that can only see their own assigned projects
const PROJECT_SCOPED_ROLES = [
  ROLES.PROJECT_MANAGER,
  ROLES.SITE_COORDINATOR,
  ROLES.SITE_ENGINEER,
  ROLES.SITE_SUPERVISOR,
];

// Roles that can see all projects (read-only access handled in frontend)
const PROJECT_READ_ALL_ROLES = [
  ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER,
  ROLES.ACCOUNTS_MANAGER, ROLES.ACCOUNTS_EXECUTIVE,
  ROLES.PURCHASE_OFFICER, ROLES.ESTIMATION_ENGINEER,
  ROLES.SALES_EXECUTIVE, ROLES.DOCUMENT_CONTROLLER,
];

/**
 * @desc    Get all projects
 * @route   GET /api/projects
 * @access  Private
 */
exports.getProjects = asyncHandler(async (req, res) => {
  const {
    page      = 1,
    limit     = 10,
    search,
    status,
    type,
    projectManager,
    client,
    sortBy    = '-createdAt'
  } = req.query;

  const query = {};

  // Text search
  if (search) {
    query.$text = { $search: search };
  }

  // Filters
  if (status)         query.status         = status;
  if (type)           query.type           = type;
  if (projectManager) query.projectManager = projectManager;
  if (client)         query.client         = client;

  // Role-based scoping: project-scoped roles see only assigned projects
  if (PROJECT_SCOPED_ROLES.includes(req.user.role)) {
    query.$or = [
      { projectManager:            req.user._id },
      { siteCoordinator:           req.user._id },
      { 'teamMembers.user':        req.user._id },
    ];
  }

  // External clients only see their own projects
  if (req.user.role === ROLES.CLIENT) {
    res.status(403);
    throw new Error('Client portal is not yet available');
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const [projects, total] = await Promise.all([
    Project.find(query)
      .populate('client',         'clientCode name')
      .populate('projectManager', 'name email')
      .populate('siteCoordinator','name email')
      .populate('createdBy',      'name email')
      .sort(sortBy)
      .limit(parseInt(limit))
      .skip(skip)
      .lean(),
    Project.countDocuments(query)
  ]);

  res.status(200).json({
    success: true,
    count:       projects.length,
    total,
    totalPages:  Math.ceil(total / limit),
    currentPage: parseInt(page),
    data:        projects
  });
});

/**
 * @desc    Get single project
 * @route   GET /api/projects/:id
 * @access  Private
 */
exports.getProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id)
    .populate('client',                  'clientCode name type contacts address')
    .populate('lead',                    'leadCode name')
    .populate('projectManager',          'name email phone')
    .populate('siteCoordinator',         'name email phone')
    .populate('teamMembers.user',        'name email role')
    .populate('createdBy',               'name email')
    .populate('milestones.createdBy',    'name')
    .populate('milestones.updatedBy',    'name')
    .populate('notes.createdBy',         'name');

  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  // Project-scoped roles can only view assigned projects
  if (PROJECT_SCOPED_ROLES.includes(req.user.role)) {
    const isAssigned =
      project.projectManager?.toString() === req.user._id.toString() ||
      project.siteCoordinator?.toString() === req.user._id.toString() ||
      project.teamMembers.some(m => m.user?._id?.toString() === req.user._id.toString());

    if (!isAssigned) {
      res.status(403);
      throw new Error('Not authorized to view this project');
    }
  }

  res.status(200).json({
    success: true,
    data: project
  });
});

/**
 * @desc    Create new project
 * @route   POST /api/projects
 * @access  Private (Admin, Director, Admin Manager)
 */
exports.createProject = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array().map(e => e.msg).join(', '));
  }

  const project = await Project.create({
    ...req.body,
    createdBy: req.user._id
  });

  const populated = await Project.findById(project._id)
    .populate('client',         'clientCode name')
    .populate('projectManager', 'name email');

  res.status(201).json({
    success: true,
    data: populated
  });
});

/**
 * @desc    Update project
 * @route   PUT /api/projects/:id
 * @access  Private (Admin, Director, Admin Manager, Project Manager for own project)
 */
exports.updateProject = asyncHandler(async (req, res) => {
  let project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  // Project managers can only update their own assigned project
  if (req.user.role === ROLES.PROJECT_MANAGER) {
    if (project.projectManager?.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to update this project');
    }
    // Project managers cannot reassign projectCode, client, or createdBy
    delete req.body.projectCode;
    delete req.body.client;
    delete req.body.createdBy;
  }

  project = await Project.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  )
    .populate('client',         'clientCode name')
    .populate('projectManager', 'name email')
    .populate('siteCoordinator','name email');

  res.status(200).json({
    success: true,
    data: project
  });
});

/**
 * @desc    Delete project
 * @route   DELETE /api/projects/:id
 * @access  Private (Admin only)
 */
exports.deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);

  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  // Also archive all related documents
  await Document.updateMany(
    { project: project._id },
    { isArchived: true, archivedAt: new Date(), archivedBy: req.user._id }
  );

  await project.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Project deleted'
  });
});

// ─── Team assignment ───────────────────────────────────────────────────────────

/**
 * @desc    Assign / update team for a project
 * @route   PUT /api/projects/:id/team
 * @access  Private (Admin, Director, Admin Manager)
 */
exports.assignTeam = asyncHandler(async (req, res) => {
  const { projectManager, siteCoordinator, teamMembers } = req.body;

  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  if (projectManager  !== undefined) project.projectManager  = projectManager  || null;
  if (siteCoordinator !== undefined) project.siteCoordinator = siteCoordinator || null;
  if (teamMembers     !== undefined) project.teamMembers     = teamMembers;

  await project.save();

  const updated = await Project.findById(project._id)
    .populate('projectManager',   'name email role')
    .populate('siteCoordinator',  'name email role')
    .populate('teamMembers.user', 'name email role');

  res.status(200).json({
    success: true,
    data: updated
  });
});

// ─── Milestones ────────────────────────────────────────────────────────────────

/**
 * @desc    Add milestone to project
 * @route   POST /api/projects/:id/milestones
 * @access  Private (Projects group)
 */
exports.addMilestone = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  project.milestones.push({ ...req.body, createdBy: req.user._id });
  await project.save();

  const updated = await Project.findById(project._id)
    .populate('milestones.createdBy', 'name');

  res.status(201).json({
    success: true,
    data: updated.milestones
  });
});

/**
 * @desc    Update a milestone
 * @route   PUT /api/projects/:id/milestones/:milestoneId
 * @access  Private (Site group — site coordinators can update progress)
 */
exports.updateMilestone = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  const milestone = project.milestones.id(req.params.milestoneId);
  if (!milestone) {
    res.status(404);
    throw new Error('Milestone not found');
  }

  // Site coordinators can only update progress/status/notes, not planning fields
  if (req.user.role === ROLES.SITE_COORDINATOR) {
    const allowed = ['status', 'progress', 'actualStartDate', 'actualEndDate', 'completionNotes'];
    Object.keys(req.body).forEach(key => {
      if (allowed.includes(key)) milestone[key] = req.body[key];
    });
  } else {
    Object.assign(milestone, req.body);
  }

  milestone.updatedBy = req.user._id;

  // Auto-set status based on progress
  if (req.body.progress !== undefined) {
    if (req.body.progress === 100) milestone.status = 'completed';
    else if (req.body.progress > 0)  milestone.status = 'in-progress';
  }

  await project.save();

  const updated = await Project.findById(project._id)
    .populate('milestones.createdBy', 'name')
    .populate('milestones.updatedBy', 'name');

  res.status(200).json({
    success: true,
    data: updated.milestones
  });
});

/**
 * @desc    Delete a milestone
 * @route   DELETE /api/projects/:id/milestones/:milestoneId
 * @access  Private (Projects group)
 */
exports.deleteMilestone = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  const milestone = project.milestones.id(req.params.milestoneId);
  if (!milestone) {
    res.status(404);
    throw new Error('Milestone not found');
  }

  milestone.deleteOne();
  await project.save();

  res.status(200).json({
    success: true,
    message: 'Milestone removed'
  });
});

// ─── Notes ─────────────────────────────────────────────────────────────────────

/**
 * @desc    Add a note to project
 * @route   POST /api/projects/:id/notes
 * @access  Private (Internal staff)
 */
exports.addProjectNote = asyncHandler(async (req, res) => {
  const { content } = req.body;

  if (!content || !content.trim()) {
    res.status(400);
    throw new Error('Note content is required');
  }

  const project = await Project.findById(req.params.id);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  project.notes.push({ content: content.trim(), createdBy: req.user._id });
  await project.save();

  const updated = await Project.findById(project._id)
    .populate('notes.createdBy', 'name');

  res.status(201).json({
    success: true,
    data: updated.notes
  });
});

// ─── Stats ─────────────────────────────────────────────────────────────────────

/**
 * @desc    Get project overview statistics
 * @route   GET /api/projects/stats/overview
 * @access  Private (Management)
 */
exports.getProjectStats = asyncHandler(async (req, res) => {
  const [statusCounts, typeCounts, budgetTotals, recentProjects] = await Promise.all([
    // Count by status
    Project.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } },
      { $sort:  { _id: 1 } }
    ]),
    // Count by type
    Project.aggregate([
      { $group: { _id: '$type', count: { $sum: 1 } } },
      { $sort:  { count: -1 } }
    ]),
    // Budget totals
    Project.aggregate([
      {
        $group: {
          _id: null,
          totalEstimated: { $sum: '$budget.estimatedCost' },
          totalApproved:  { $sum: '$budget.approvedBudget' },
          projectCount:   { $sum: 1 }
        }
      }
    ]),
    // 5 most recent projects
    Project.find()
      .sort('-createdAt')
      .limit(5)
      .populate('client',         'name')
      .populate('projectManager', 'name')
      .select('projectCode name status type client projectManager createdAt')
      .lean()
  ]);

  const totals = budgetTotals[0] || { totalEstimated: 0, totalApproved: 0, projectCount: 0 };

  res.status(200).json({
    success: true,
    data: {
      byStatus:       statusCounts,
      byType:         typeCounts,
      totalProjects:  totals.projectCount,
      totalEstimated: totals.totalEstimated,
      totalApproved:  totals.totalApproved,
      recentProjects
    }
  });
});
