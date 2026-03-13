// server/controllers/leadController.js

const asyncHandler = require('express-async-handler');
const { validationResult } = require('express-validator');
const Lead = require('../models/leadModel');
const Client = require('../models/clientModel');

/**
 * @desc    Get all leads
 * @route   GET /api/leads
 * @access  Private
 */
exports.getLeads = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    search,
    stage,
    priority,
    assignedTo,
    projectType,
    sortBy = '-createdAt'
  } = req.query;

  const query = {};

  // Search
  if (search) {
    query.$text = { $search: search };
  }

  // Filters
  if (stage) query.stage = stage;
  if (priority) query.priority = priority;
  if (assignedTo) query.assignedTo = assignedTo;
  if (projectType) query.projectType = projectType;

  // Role-based filtering
  if (req.user.role === 'sales_executive') {
    query.assignedTo = req.user._id;
  }

  const skip = (page - 1) * limit;

  const [leads, total] = await Promise.all([
    Lead.find(query)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email')
      .populate('clientId', 'clientCode name')
      .sort(sortBy)
      .limit(parseInt(limit))
      .skip(skip)
      .lean(),
    Lead.countDocuments(query)
  ]);

  res.status(200).json({
    success: true,
    count: leads.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: parseInt(page),
    data: leads
  });
});

/**
 * @desc    Get single lead
 * @route   GET /api/leads/:id
 * @access  Private
 */
exports.getLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id)
    .populate('assignedTo', 'name email phone')
    .populate('createdBy', 'name email')
    .populate('clientId', 'clientCode name contacts')
    .populate('interactions.createdBy', 'name')
    .populate('notes.createdBy', 'name');

  if (!lead) {
    res.status(404);
    throw new Error('Lead not found');
  }

  res.status(200).json({
    success: true,
    data: lead
  });
});

/**
 * @desc    Create new lead
 * @route   POST /api/leads
 * @access  Private
 */
exports.createLead = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array().map(err => err.msg).join(', '));
  }

  // Check for duplicate lead (same phone number)
  const existingLead = await Lead.findOne({ 
    phone: req.body.phone,
    convertedToClient: false 
  });

  if (existingLead) {
    res.status(400);
    throw new Error('Lead with this phone number already exists');
  }

  // Auto-assign lead score based on budget and project type
  let score = 50; // Default
  if (req.body.projectDetails?.estimatedBudget) {
    const budget = req.body.projectDetails.estimatedBudget;
    if (budget > 10000000) score = 90; // > 1 Cr
    else if (budget > 5000000) score = 75; // > 50 lakhs
    else if (budget > 1000000) score = 60; // > 10 lakhs
  }

  const lead = await Lead.create({
    ...req.body,
    score,
    createdBy: req.user._id
  });

  res.status(201).json({
    success: true,
    data: lead
  });
});

/**
 * @desc    Update lead
 * @route   PUT /api/leads/:id
 * @access  Private
 */
exports.updateLead = asyncHandler(async (req, res) => {
  let lead = await Lead.findById(req.params.id);

  if (!lead) {
    res.status(404);
    throw new Error('Lead not found');
  }

  // Check ownership for sales executives
  if (req.user.role === 'sales_executive' && 
      lead.assignedTo && lead.assignedTo.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this lead');
  }

  lead = await Lead.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  ).populate('assignedTo', 'name email');

  res.status(200).json({
    success: true,
    data: lead
  });
});

/**
 * @desc    Delete lead
 * @route   DELETE /api/leads/:id
 * @access  Private (Admin, Manager only)
 */
exports.deleteLead = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    res.status(404);
    throw new Error('Lead not found');
  }

  if (lead.convertedToClient) {
    res.status(400);
    throw new Error('Cannot delete converted lead');
  }

  await lead.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Lead deleted successfully'
  });
});

/**
 * @desc    Add interaction to lead
 * @route   POST /api/leads/:id/interactions
 * @access  Private
 */
exports.addInteraction = asyncHandler(async (req, res) => {
  const { type, subject, description, outcome, nextFollowUpDate } = req.body;

  if (!type || !subject) {
    res.status(400);
    throw new Error('Interaction type and subject are required');
  }

  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    res.status(404);
    throw new Error('Lead not found');
  }

  lead.interactions.push({
    type,
    subject,
    description,
    outcome,
    nextFollowUpDate,
    createdBy: req.user._id
  });

  if (nextFollowUpDate) {
    lead.nextFollowUpDate = nextFollowUpDate;
  }

  await lead.save();

  const updatedLead = await Lead.findById(req.params.id)
    .populate('interactions.createdBy', 'name');

  res.status(200).json({
    success: true,
    data: updatedLead.interactions
  });
});

/**
 * @desc    Add note to lead
 * @route   POST /api/leads/:id/notes
 * @access  Private
 */
exports.addLeadNote = asyncHandler(async (req, res) => {
  const { content } = req.body;

  if (!content) {
    res.status(400);
    throw new Error('Note content is required');
  }

  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    res.status(404);
    throw new Error('Lead not found');
  }

  lead.notes.push({
    content,
    createdBy: req.user._id
  });

  await lead.save();

  const updatedLead = await Lead.findById(req.params.id)
    .populate('notes.createdBy', 'name');

  res.status(200).json({
    success: true,
    data: updatedLead.notes
  });
});

/**
 * @desc    Convert lead to client
 * @route   POST /api/leads/:id/convert
 * @access  Private
 */
exports.convertToClient = asyncHandler(async (req, res) => {
  const lead = await Lead.findById(req.params.id);

  if (!lead) {
    res.status(404);
    throw new Error('Lead not found');
  }

  if (lead.convertedToClient) {
    res.status(400);
    throw new Error('Lead already converted to client');
  }

  // Create client from lead data
  const clientData = {
    name: lead.name,
    companyName: lead.companyName,
    contacts: [{
      name: lead.name,
      email: lead.email,
      phone: lead.phone,
      isPrimary: true,
      designation: req.body.designation || 'Primary Contact'
    }],
    source: lead.source,
    referredBy: lead.referredBy,
    assignedTo: lead.assignedTo,
    leadId: lead._id,
    category: req.body.category || 'regular',
    type: req.body.type || 'individual',
    gstNumber: req.body.gstNumber,
    panNumber: req.body.panNumber,
    address: req.body.address,
    createdBy: req.user._id
  };

  // Add additional contacts if provided
  if (req.body.additionalContacts && req.body.additionalContacts.length > 0) {
    clientData.contacts.push(...req.body.additionalContacts);
  }

  // Create client
  const client = await Client.create(clientData);

  // Update lead
  lead.convertedToClient = true;
  lead.clientId = client._id;
  lead.convertedDate = new Date();
  lead.stage = 'won';
  
  await lead.save();

  // Populate client data
  const populatedClient = await Client.findById(client._id)
    .populate('assignedTo', 'name email')
    .populate('leadId', 'leadCode');

  res.status(201).json({
    success: true,
    message: 'Lead converted to client successfully',
    data: {
      client: populatedClient,
      lead: lead
    }
  });
});

/**
 * @desc    Get lead pipeline stats
 * @route   GET /api/leads/stats/pipeline
 * @access  Private
 */
exports.getLeadPipeline = asyncHandler(async (req, res) => {
  const query = {};

  // Filter by assigned user for sales executives
  if (req.user.role === 'sales_executive') {
    query.assignedTo = req.user._id;
  }

  const pipeline = await Lead.aggregate([
    { $match: query },
    {
      $group: {
        _id: '$stage',
        count: { $sum: 1 },
        totalEstimatedValue: { $sum: '$projectDetails.estimatedBudget' }
      }
    },
    {
      $project: {
        stage: '$_id',
        count: 1,
        totalEstimatedValue: 1,
        _id: 0
      }
    }
  ]);

  const priorityDistribution = await Lead.aggregate([
    { $match: query },
    {
      $group: {
        _id: '$priority',
        count: { $sum: 1 }
      }
    }
  ]);

  const sourceDistribution = await Lead.aggregate([
    { $match: query },
    {
      $group: {
        _id: '$source',
        count: { $sum: 1 }
      }
    }
  ]);

  res.status(200).json({
    success: true,
    data: {
      pipeline,
      priorityDistribution,
      sourceDistribution
    }
  });
});

/**
 * @desc    Get overdue follow-ups
 * @route   GET /api/leads/follow-ups/overdue
 * @access  Private
 */
exports.getOverdueFollowUps = asyncHandler(async (req, res) => {
  const query = {
    nextFollowUpDate: { $lt: new Date() },
    stage: { $nin: ['won', 'lost'] },
    convertedToClient: false
  };

  // Filter by assigned user for sales executives
  if (req.user.role === 'sales_executive') {
    query.assignedTo = req.user._id;
  }

  const overdueLeads = await Lead.find(query)
    .populate('assignedTo', 'name email')
    .sort('nextFollowUpDate')
    .select('leadCode name phone stage priority nextFollowUpDate lastContactedDate');

  res.status(200).json({
    success: true,
    count: overdueLeads.length,
    data: overdueLeads
  });
});
