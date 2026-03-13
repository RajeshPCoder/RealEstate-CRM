// server/controllers/complianceController.js

const asyncHandler = require('express-async-handler');
const { validationResult } = require('express-validator');
const Compliance = require('../models/complianceModel');
const Project = require('../models/projectModel');
const Document = require('../models/documentModel');
const { ROLES } = require('../constants/roles');
const { evaluateExpiryAlerts, refreshProjectApprovals } = require('../utils/complianceHelper');
const { runComplianceCheck } = require('../utils/complianceScheduler');

const PROJECT_SCOPED_ROLES = [ROLES.PROJECT_MANAGER, ROLES.SITE_COORDINATOR, ROLES.SITE_ENGINEER, ROLES.SITE_SUPERVISOR];

const applyScopedProjectFilter = async (req, query) => {
  if (!PROJECT_SCOPED_ROLES.includes(req.user.role)) return query;

  const assignedProjects = await Project.find({
    $or: [
      { projectManager: req.user._id },
      { siteCoordinator: req.user._id },
      { 'teamMembers.user': req.user._id }
    ]
  }).select('_id').lean();

  query.project = { $in: assignedProjects.map((project) => project._id) };
  return query;
};

exports.getComplianceItems = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 20,
    search,
    status,
    category,
    type,
    project,
    expiryBefore,
    sortBy = 'expiryDate'
  } = req.query;

  const query = {};
  if (status) query.status = status;
  if (category) query.category = category;
  if (type) query.type = type;
  if (project) query.project = project;
  if (search) query.$text = { $search: search };
  if (expiryBefore) query.expiryDate = { $lte: new Date(expiryBefore) };

  await applyScopedProjectFilter(req, query);

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const [items, total] = await Promise.all([
    Compliance.find(query)
      .populate('project', 'projectCode name status approvals')
      .populate('document', 'name category fileUrl expiryDate')
      .populate('assignedTo', 'name email role')
      .populate('createdBy', 'name email')
      .sort(sortBy)
      .limit(parseInt(limit))
      .skip(skip),
    Compliance.countDocuments(query)
  ]);

  res.status(200).json({
    success: true,
    count: items.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: parseInt(page),
    data: items
  });
});

exports.getComplianceItem = asyncHandler(async (req, res) => {
  const item = await Compliance.findById(req.params.id)
    .populate('project', 'projectCode name status approvals client')
    .populate('document', 'name category fileUrl fileName expiryDate')
    .populate('assignedTo', 'name email role')
    .populate('createdBy', 'name email')
    .populate('notes.createdBy', 'name');

  if (!item) {
    res.status(404);
    throw new Error('Compliance record not found');
  }

  res.status(200).json({ success: true, data: item });
});

exports.createComplianceItem = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array().map((error) => error.msg).join(', '));
  }

  const project = await Project.findById(req.body.project);
  if (!project) {
    res.status(404);
    throw new Error('Project not found');
  }

  if (req.body.document) {
    const document = await Document.findById(req.body.document);
    if (!document) {
      res.status(404);
      throw new Error('Linked document not found');
    }
  }

  const item = await Compliance.create({
    ...req.body,
    createdBy: req.user._id
  });

  await refreshProjectApprovals(item.project);

  const populated = await Compliance.findById(item._id)
    .populate('project', 'projectCode name status approvals')
    .populate('document', 'name category expiryDate')
    .populate('assignedTo', 'name email role');

  res.status(201).json({ success: true, data: populated });
});

exports.updateComplianceItem = asyncHandler(async (req, res) => {
  const item = await Compliance.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error('Compliance record not found');
  }

  if (req.user.role === ROLES.PROJECT_MANAGER) {
    const project = await Project.findById(item.project);
    if (!project || project.projectManager?.toString() !== req.user._id.toString()) {
      res.status(403);
      throw new Error('Not authorized to update this compliance record');
    }
  }

  const updated = await Compliance.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  )
    .populate('project', 'projectCode name status approvals')
    .populate('document', 'name category expiryDate')
    .populate('assignedTo', 'name email role');

  await refreshProjectApprovals(updated.project._id || updated.project);

  res.status(200).json({ success: true, data: updated });
});

exports.deleteComplianceItem = asyncHandler(async (req, res) => {
  const item = await Compliance.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error('Compliance record not found');
  }

  const projectId = item.project;
  await item.deleteOne();
  await refreshProjectApprovals(projectId);

  res.status(200).json({ success: true, message: 'Compliance record deleted' });
});

exports.submitComplianceItem = asyncHandler(async (req, res) => {
  const item = await Compliance.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error('Compliance record not found');
  }

  item.status = 'submitted';
  item.submittedDate = req.body.submittedDate || new Date();
  await item.save();
  await refreshProjectApprovals(item.project);

  res.status(200).json({ success: true, data: item });
});

exports.approveComplianceItem = asyncHandler(async (req, res) => {
  const item = await Compliance.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error('Compliance record not found');
  }

  item.status = 'approved';
  item.approvedDate = req.body.approvedDate || new Date();
  if (req.body.issueDate) item.issueDate = req.body.issueDate;
  if (req.body.expiryDate) item.expiryDate = req.body.expiryDate;
  await item.save();
  await refreshProjectApprovals(item.project);

  res.status(200).json({ success: true, data: item });
});

exports.rejectComplianceItem = asyncHandler(async (req, res) => {
  const { reason } = req.body;
  const item = await Compliance.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error('Compliance record not found');
  }

  item.status = 'rejected';
  if (reason) {
    item.notes.push({ content: `Rejected: ${reason}`, createdBy: req.user._id });
  }
  await item.save();
  await refreshProjectApprovals(item.project);

  res.status(200).json({ success: true, data: item });
});

exports.renewComplianceItem = asyncHandler(async (req, res) => {
  const item = await Compliance.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error('Compliance record not found');
  }

  item.status = 'renewal-in-progress';
  item.renewalStartedAt = new Date();
  if (req.body.expiryDate) item.expiryDate = req.body.expiryDate;
  await item.save();
  await refreshProjectApprovals(item.project);

  res.status(200).json({ success: true, data: item });
});

exports.addComplianceNote = asyncHandler(async (req, res) => {
  const { content } = req.body;
  if (!content || !content.trim()) {
    res.status(400);
    throw new Error('Note content is required');
  }

  const item = await Compliance.findById(req.params.id);
  if (!item) {
    res.status(404);
    throw new Error('Compliance record not found');
  }

  item.notes.push({ content: content.trim(), createdBy: req.user._id });
  await item.save();

  const updated = await Compliance.findById(item._id).populate('notes.createdBy', 'name');
  res.status(201).json({ success: true, data: updated.notes });
});

exports.getComplianceAlerts = asyncHandler(async (req, res) => {
  const { days = 60 } = req.query;
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() + parseInt(days));

  const items = await Compliance.find({
    required: true,
    expiryDate: { $lte: cutoff }
  })
    .populate('project', 'projectCode name status')
    .populate('document', 'name category fileUrl')
    .sort('expiryDate')
    .lean();

  const alerts = evaluateExpiryAlerts(items);

  res.status(200).json({
    success: true,
    count: alerts.length,
    data: alerts
  });
});

exports.getComplianceOverview = asyncHandler(async (req, res) => {
  const [statusStats, categoryStats, alertsRaw, projectStats] = await Promise.all([
    Compliance.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Compliance.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
    Compliance.find({ required: true, expiryDate: { $lte: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000) } })
      .populate('project', 'projectCode name status')
      .sort('expiryDate')
      .lean(),
    Project.find()
      .select('projectCode name status approvals')
      .sort('name')
      .lean()
  ]);

  const alerts = evaluateExpiryAlerts(alertsRaw);
  const summary = {
    totalComplianceItems: statusStats.reduce((sum, item) => sum + item.count, 0),
    expiredCount: alerts.filter((item) => item.reminderBand === 'expired').length,
    criticalCount: alerts.filter((item) => item.reminderBand === 'critical').length,
    warningCount: alerts.filter((item) => item.reminderBand === 'warning').length,
    watchCount: alerts.filter((item) => item.reminderBand === 'watch').length,
    approvalPendingProjects: projectStats.filter((project) => project.status === 'approval-pending').length,
    approvedProjects: projectStats.filter((project) => project.status === 'approved').length
  };

  res.status(200).json({
    success: true,
    data: {
      summary,
      byStatus: statusStats,
      byCategory: categoryStats,
      alerts,
      projects: projectStats
    }
  });
});

exports.runComplianceNotifications = asyncHandler(async (req, res) => {
  const result = await runComplianceCheck();
  res.status(200).json({ success: true, data: result });
});
