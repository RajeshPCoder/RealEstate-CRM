// server/models/complianceModel.js

const mongoose = require('mongoose');
const Counter = require('./counterModel');

const complianceNoteSchema = new mongoose.Schema(
  {
    content: {
      type: String,
      required: true,
      trim: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  { _id: true }
);

const complianceSchema = new mongoose.Schema(
  {
    complianceCode: {
      type: String,
      unique: true,
      uppercase: true
    },
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: [true, 'Project is required']
    },
    document: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Document'
    },
    title: {
      type: String,
      required: [true, 'Compliance title is required'],
      trim: true,
      maxlength: [150, 'Title cannot exceed 150 characters']
    },
    type: {
      type: String,
      enum: [
        'building-plan-approval',
        'fire-noc',
        'labour-license',
        'insurance',
        'rera-registration',
        'gst-registration',
        'environmental-clearance',
        'electrical-clearance',
        'structural-stability',
        'occupancy-certificate',
        'contract',
        'other'
      ],
      required: [true, 'Compliance type is required']
    },
    category: {
      type: String,
      enum: ['approval', 'legal', 'license', 'insurance', 'tax', 'certification', 'contract', 'other'],
      required: [true, 'Compliance category is required']
    },
    authority: {
      type: String,
      trim: true,
      maxlength: [120, 'Authority cannot exceed 120 characters']
    },
    referenceNumber: {
      type: String,
      trim: true,
      maxlength: [80, 'Reference number cannot exceed 80 characters']
    },
    status: {
      type: String,
      enum: ['pending', 'submitted', 'approved', 'rejected', 'expired', 'renewal-in-progress'],
      default: 'pending'
    },
    priority: {
      type: String,
      enum: ['low', 'medium', 'high', 'critical'],
      default: 'medium'
    },
    required: {
      type: Boolean,
      default: true
    },
    issueDate: Date,
    submittedDate: Date,
    approvedDate: Date,
    expiryDate: Date,
    renewalStartedAt: Date,
    reminderDays: {
      type: [Number],
      default: [60, 30, 15]
    },
    lastReminderSentAt: Date,
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    notes: [complianceNoteSchema],
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true }
  }
);

complianceSchema.index({ project: 1, status: 1 });
complianceSchema.index({ project: 1, type: 1 });
complianceSchema.index({ expiryDate: 1, status: 1 });
complianceSchema.index({ title: 'text', authority: 'text', referenceNumber: 'text' });

complianceSchema.pre('save', async function (next) {
  if (!this.complianceCode) {
    const year = new Date().getFullYear();
    const seq = await Counter.nextSequence('compliance', year);
    this.complianceCode = `CMP-${year}-${String(seq).padStart(4, '0')}`;
  }

  if (this.status === 'approved' && !this.approvedDate) {
    this.approvedDate = new Date();
  }

  if (this.status === 'submitted' && !this.submittedDate) {
    this.submittedDate = new Date();
  }

  if (this.expiryDate && this.expiryDate < new Date() && this.status !== 'expired') {
    this.status = 'expired';
  }

  next();
});

complianceSchema.virtual('daysUntilExpiry').get(function () {
  if (!this.expiryDate) return null;
  const diff = this.expiryDate - new Date();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
});

complianceSchema.virtual('isExpired').get(function () {
  return !!this.expiryDate && this.expiryDate < new Date();
});

module.exports = mongoose.model('Compliance', complianceSchema);
