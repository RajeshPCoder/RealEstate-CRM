// server/controllers/clientController.js

const asyncHandler = require('express-async-handler');
const { validationResult } = require('express-validator');
const Client = require('../models/clientModel');
const Lead = require('../models/leadModel');

const CLIENT_TYPE_VALUES = ['individual', 'company', 'partnership', 'trust', 'government'];
const CLIENT_CATEGORY_VALUES = ['high-value', 'medium', 'regular', 'vip'];

// Backward-compatibility normalizer for payloads coming from earlier frontend forms.
const normalizeClientPayload = (payload = {}) => {
  const normalized = { ...payload };

  // Older forms used `category` for business type (individual/company/etc.).
  if (normalized.category && CLIENT_TYPE_VALUES.includes(normalized.category) && !normalized.type) {
    normalized.type = normalized.category;
    normalized.category = 'regular';
  }

  // If category is unknown, keep model default instead of failing enum validation.
  if (normalized.category && !CLIENT_CATEGORY_VALUES.includes(normalized.category)) {
    delete normalized.category;
  }

  // Older forms sent billingAddress while model expects address.
  if (normalized.billingAddress && !normalized.address) {
    normalized.address = normalized.billingAddress;
  }
  delete normalized.billingAddress;

  return normalized;
};

/**
 * @desc    Get all clients
 * @route   GET /api/clients
 * @access  Private
 */
exports.getClients = asyncHandler(async (req, res) => {
  const {
    page = 1,
    limit = 10,
    search,
    status,
    category,
    assignedTo,
    sortBy = '-createdAt'
  } = req.query;

  const query = {};

  // Search
  if (search) {
    query.$text = { $search: search };
  }

  // Filters
  if (status) query.status = status;
  if (category) query.category = category;
  if (assignedTo) query.assignedTo = assignedTo;

  // Role-based filtering
  if (req.user.role === 'sales_executive') {
    query.assignedTo = req.user._id;
  }

  const skip = (page - 1) * limit;

  const [clients, total] = await Promise.all([
    Client.find(query)
      .populate('assignedTo', 'name email')
      .populate('createdBy', 'name email')
      .sort(sortBy)
      .limit(parseInt(limit))
      .skip(skip)
      .lean(),
    Client.countDocuments(query)
  ]);

  res.status(200).json({
    success: true,
    count: clients.length,
    total,
    totalPages: Math.ceil(total / limit),
    currentPage: parseInt(page),
    data: clients
  });
});

/**
 * @desc    Get single client
 * @route   GET /api/clients/:id
 * @access  Private
 */
exports.getClient = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.params.id)
    .populate('assignedTo', 'name email phone')
    .populate('createdBy', 'name email')
    .populate('leadId', 'leadCode source')
    .populate('notes.createdBy', 'name');

  if (!client) {
    res.status(404);
    throw new Error('Client not found');
  }

  res.status(200).json({
    success: true,
    data: client
  });
});

/**
 * @desc    Create new client
 * @route   POST /api/clients
 * @access  Private (Admin, Manager, Sales)
 */
exports.createClient = asyncHandler(async (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    res.status(400);
    throw new Error(errors.array().map(err => err.msg).join(', '));
  }

  req.body = normalizeClientPayload(req.body);

  // Ensure at least one primary contact
  if (req.body.contacts && req.body.contacts.length > 0) {
    const hasPrimary = req.body.contacts.some(c => c.isPrimary);
    if (!hasPrimary) {
      req.body.contacts[0].isPrimary = true;
    }
  }

  const client = await Client.create({
    ...req.body,
    createdBy: req.user._id
  });

  res.status(201).json({
    success: true,
    data: client
  });
});

/**
 * @desc    Update client
 * @route   PUT /api/clients/:id
 * @access  Private
 */
exports.updateClient = asyncHandler(async (req, res) => {
  let client = await Client.findById(req.params.id);

  if (!client) {
    res.status(404);
    throw new Error('Client not found');
  }

  req.body = normalizeClientPayload(req.body);

  // Check ownership for sales executives
  if (req.user.role === 'sales_executive' && 
      client.assignedTo && client.assignedTo.toString() !== req.user._id.toString()) {
    res.status(403);
    throw new Error('Not authorized to update this client');
  }

  client = await Client.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true }
  ).populate('assignedTo', 'name email');

  res.status(200).json({
    success: true,
    data: client
  });
});

/**
 * @desc    Delete client
 * @route   DELETE /api/clients/:id
 * @access  Private (Admin, Manager only)
 */
exports.deleteClient = asyncHandler(async (req, res) => {
  const client = await Client.findById(req.params.id);

  if (!client) {
    res.status(404);
    throw new Error('Client not found');
  }

  // Check if client has projects (uncomment when Project model is ready)
  // const projectCount = await Project.countDocuments({ client: client._id });
  // if (projectCount > 0) {
  //   res.status(400);
  //   throw new Error('Cannot delete client with active projects');
  // }

  await client.deleteOne();

  res.status(200).json({
    success: true,
    message: 'Client deleted successfully'
  });
});

/**
 * @desc    Add note to client
 * @route   POST /api/clients/:id/notes
 * @access  Private
 */
exports.addClientNote = asyncHandler(async (req, res) => {
  const { content } = req.body;

  if (!content) {
    res.status(400);
    throw new Error('Note content is required');
  }

  const client = await Client.findById(req.params.id);

  if (!client) {
    res.status(404);
    throw new Error('Client not found');
  }

  client.notes.push({
    content,
    createdBy: req.user._id
  });

  await client.save();

  const updatedClient = await Client.findById(req.params.id)
    .populate('notes.createdBy', 'name');

  res.status(200).json({
    success: true,
    data: updatedClient.notes
  });
});

/**
 * @desc    Get client stats
 * @route   GET /api/clients/stats/overview
 * @access  Private
 */
exports.getClientStats = asyncHandler(async (req, res) => {
  const stats = await Client.aggregate([
    {
      $facet: {
        totalStats: [
          {
            $group: {
              _id: null,
              total: { $sum: 1 },
              totalRevenue: { $sum: '$totalRevenue' },
              avgRevenue: { $avg: '$totalRevenue' }
            }
          }
        ],
        byStatus: [
          {
            $group: {
              _id: '$status',
              count: { $sum: 1 }
            }
          }
        ],
        byCategory: [
          {
            $group: {
              _id: '$category',
              count: { $sum: 1 },
              totalRevenue: { $sum: '$totalRevenue' }
            }
          }
        ],
        bySource: [
          {
            $group: {
              _id: '$source',
              count: { $sum: 1 }
            }
          }
        ]
      }
    }
  ]);

  res.status(200).json({
    success: true,
    data: stats[0]
  });
});
