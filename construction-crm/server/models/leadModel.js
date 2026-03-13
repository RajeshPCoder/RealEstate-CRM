// server/models/leadModel.js

const mongoose = require('mongoose');
const Counter  = require('./counterModel');

const interactionSchema = new mongoose.Schema({
  type: {
    type: String,
    enum: ['call', 'email', 'meeting', 'site-visit', 'whatsapp', 'other'],
    required: true
  },
  subject: {
    type: String,
    required: [true, 'Interaction subject is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  outcome: {
    type: String,
    enum: ['positive', 'neutral', 'negative', 'follow-up-needed'],
    default: 'neutral'
  },
  nextFollowUpDate: Date,
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, { _id: true });

const leadSchema = new mongoose.Schema(
  {
    leadCode: {
      type: String,
      unique: true,
      uppercase: true
    },
    name: {
      type: String,
      required: [true, 'Lead name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Please provide a valid email'
      ]
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      match: [/^[0-9]{10}$/, 'Please provide a valid 10-digit phone number']
    },
    alternatePhone: {
      type: String,
      match: [/^[0-9]{10}$/, 'Please provide a valid 10-digit phone number']
    },
    companyName: {
      type: String,
      trim: true
    },
    source: {
      type: String,
      enum: ['website', 'referral', 'cold-call', 'walk-in', 'social-media', 'exhibition', 'advertisement', 'other'],
      required: [true, 'Lead source is required'],
      default: 'other'
    },
    referredBy: {
      type: String,
      trim: true
    },
    projectType: {
      type: String,
      enum: ['residential', 'commercial', 'industrial', 'infrastructure', 'interior', 'other'],
      required: [true, 'Project type is required']
    },
    projectDetails: {
      description: {
        type: String,
        trim: true
      },
      location: {
        type: String,
        trim: true
      },
      estimatedBudget: {
        type: Number,
        min: [0, 'Budget cannot be negative']
      },
      estimatedArea: {
        type: Number,
        min: [0, 'Area cannot be negative']
      },
      preferredStartDate: Date,
      requirements: {
        type: String,
        trim: true
      }
    },
    stage: {
      type: String,
      enum: ['new', 'contacted', 'qualified', 'proposal-sent', 'negotiation', 'won', 'lost'],
      default: 'new'
    },
    priority: {
      type: String,
      enum: ['hot', 'warm', 'cold'],
      default: 'warm'
    },
    score: {
      type: Number,
      min: 0,
      max: 100,
      default: 50
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    interactions: [interactionSchema],
    nextFollowUpDate: Date,
    lastContactedDate: Date,
    convertedToClient: {
      type: Boolean,
      default: false
    },
    clientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Client'
    },
    convertedDate: Date,
    lostReason: {
      type: String,
      trim: true
    },
    notes: [{
      content: String,
      createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
      },
      createdAt: {
        type: Date,
        default: Date.now
      }
    }],
    tags: [String],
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

// Auto-generate lead code before saving (atomic — race-condition safe)
leadSchema.pre('save', async function(next) {
  if (!this.leadCode) {
    const year = new Date().getFullYear();
    const seq  = await Counter.nextSequence('lead', year);
    this.leadCode = `LEAD-${year}-${String(seq).padStart(4, '0')}`;
  }
  next();
});

// Update lastContactedDate when interaction is added
leadSchema.pre('save', function(next) {
  if (this.isModified('interactions') && this.interactions.length > 0) {
    this.lastContactedDate = new Date();
  }
  next();
});

// Virtual: Days since last contact
leadSchema.virtual('daysSinceLastContact').get(function() {
  if (!this.lastContactedDate) return null;
  const today = new Date();
  const diffTime = Math.abs(today - this.lastContactedDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
});

// Virtual: Is follow-up overdue
leadSchema.virtual('isFollowUpOverdue').get(function() {
  if (!this.nextFollowUpDate) return false;
  return new Date() > this.nextFollowUpDate;
});

// Index for fast searching
leadSchema.index({ name: 'text', email: 'text', phone: 'text', leadCode: 'text' });
leadSchema.index({ stage: 1, priority: 1 });
leadSchema.index({ assignedTo: 1, stage: 1 });
leadSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Lead', leadSchema);
