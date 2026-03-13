// server/controllers/documentController.js

const asyncHandler = require('express-async-handler');
const { validationResult } = require('express-validator');
const Document = require('../models/documentModel');
const Project  = require('../models/projectModel');
const { ROLES } = require('../constants/roles');

/**
 * @desc    Get all documents (optionally filtered by project)
 * @route   GET /api/documents
 * @access  Private
 */
exports.getDocuments = asyncHandler(async (req, res) => {
  const {
    page       = 1,
    limit      = 20,
    project,
    category,
    isArchived = 'false',
    expiryBefore,
    sortBy     = '-createdAt'
  } = req.query;

  const query = {};

  if (project)      query.project      = project;
  if (category)     query.category     = category;
  if (isArchived !== undefined) query.isArchived = isArchived === 'true';

  // Filter for documents expiring within a date range
  if (expiryBefore) {
    query.expiryDate = { $lte: new Date(expiryBefore) };
  }

  const skip = (parseInt(page) - 1) * parseInt(limit);

  const [documents, total] = await Promise.all([
    Document.find(query)
      .populate('project',    'projectCode name')
      .populate('uploadedBy', 'name email')
      .sort(sortBy)
      .limit(parseInt(limit))
      .skip(skip)
      .lean(),
    Document.countDocuments(query)
  ]);

  res.status(200).json({
    success: true,
    count:       documents.length,
    total,
    totalPages:  Math.ceil(total / limit),
    currentPage: parseInt(page),
    data:        documents
  });
});

/**
 * @desc    Get single document
 * @route   GET /api/documents/:id
 * @access  Private
 */
exports.getDocument = asyncHandler(async (req, res) => {
  const document = await Document.findById(req.params.id)
    .populate('project',    'projectCode name client')
    .populate('uploadedBy', 'name email')
    .populate('archivedBy', 'name');

  if (!document) {
    res.status(404);
    throw new Error('Document not found');
  }

  res.status(200).json({
    success: true,
    data: document
  });
});

/**
 * @desc    Create / register a document record
 * @route   POST /api/documents
 * @access  Private (Internal staff — file upload handled separately in Phase 9)
 */
exports.createDocument = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array().map(e => e.msg).join(', '));
  }

  // Verify the project exists
  const projectExists = await Project.exists({ _id: req.body.project });
  if (!projectExists) {
    res.status(404);
    throw new Error('Project not found');
  }

  // Auto-flag as approval/compliance document for relevant categories.
  req.body.isApprovalDocument = ['approval', 'legal', 'contract'].includes(req.body.category);

  const document = await Document.create({
    ...req.body,
    uploadedBy: req.user._id
  });

  const populated = await Document.findById(document._id)
    .populate('project',    'projectCode name')
    .populate('uploadedBy', 'name email');

  res.status(201).json({
    success: true,
    data: populated
  });
});

/**
 * @desc    Update document metadata
 * @route   PUT /api/documents/:id
 * @access  Private
 */
exports.updateDocument = asyncHandler(async (req, res) => {
  const document = await Document.findById(req.params.id);

  if (!document) {
    res.status(404);
    throw new Error('Document not found');
  }

  // Only the uploader or management can edit documents
  const isOwner      = document.uploadedBy.toString() === req.user._id.toString();
  const isManagement = [ROLES.ADMIN, ROLES.DIRECTOR, ROLES.ADMIN_MANAGER].includes(req.user.role);

  if (!isOwner && !isManagement) {
    res.status(403);
    throw new Error('Not authorized to edit this document');
  }

  // Keep compliance flag aligned with the category and prevent changing protected fields.
  delete req.body.project;
  delete req.body.uploadedBy;
  if (req.body.category) {
    req.body.isApprovalDocument = ['approval', 'legal', 'contract'].includes(req.body.category);
  }

  const updated = await Document.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  )
    .populate('project',    'projectCode name')
    .populate('uploadedBy', 'name email');

  res.status(200).json({
    success: true,
    data: updated
  });
});

/**
 * @desc    Archive a document (soft delete)
 * @route   PUT /api/documents/:id/archive
 * @access  Private
 */
exports.archiveDocument = asyncHandler(async (req, res) => {
  const document = await Document.findById(req.params.id);

  if (!document) {
    res.status(404);
    throw new Error('Document not found');
  }

  document.isArchived = true;
  document.archivedAt = new Date();
  document.archivedBy = req.user._id;
  await document.save();

  res.status(200).json({
    success: true,
    message: 'Document archived'
  });
});

/**
 * @desc    Permanently delete a document (Admin only)
 * @route   DELETE /api/documents/:id
 * @access  Private (Admin only)
 */
exports.deleteDocument = asyncHandler(async (req, res) => {
  const document = await Document.findById(req.params.id);

  if (!document) {
    res.status(404);
    throw new Error('Document not found');
  }

  await document.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Document permanently deleted'
  });
});

/**
 * @desc    Get expiring documents (within next N days)
 * @route   GET /api/documents/expiring
 * @access  Private (Management)
 */
exports.getExpiringDocuments = asyncHandler(async (req, res) => {
  const { days = 30 } = req.query;

  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() + parseInt(days));

  const documents = await Document.find({
    isApprovalDocument: true,
    isArchived:  false,
    expiryDate:  { $lte: cutoff, $gte: new Date() }
  })
    .populate('project',    'projectCode name')
    .populate('uploadedBy', 'name email')
    .sort('expiryDate')
    .lean();

  res.status(200).json({
    success: true,
    count:  documents.length,
    cutoff,
    data:   documents
  });
});
