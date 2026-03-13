// server/models/projectModel.js

const mongoose = require('mongoose');
const Counter = require('./counterModel');

// ─── Milestone sub-document ────────────────────────────────────────────────────
const milestoneSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Milestone name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    phase: {
      type: String,
      enum: [
        'pre-construction',
        'foundation',
        'superstructure',
        'roofing',
        'mep',
        'plastering',
        'flooring',
        'finishing',
        'handover'
      ],
      required: [true, 'Phase is required']
    },
    description: {
      type: String,
      trim: true
    },
    plannedStartDate: Date,
    plannedEndDate:   Date,
    actualStartDate:  Date,
    actualEndDate:    Date,
    status: {
      type: String,
      enum: ['not-started', 'in-progress', 'completed', 'delayed', 'on-hold'],
      default: 'not-started'
    },
    progress: {
      type: Number,
      min: 0,
      max: 100,
      default: 0
    },
    completionNotes: {
      type: String,
      trim: true
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    }
  },
  { _id: true, timestamps: true }
);

// ─── Project schema ────────────────────────────────────────────────────────────
const projectSchema = new mongoose.Schema(
  {
    projectCode: {
      type: String,
      unique: true,
      uppercase: true
    },

    // ── Basic info ──────────────────────────────────────────────────────────────
    name: {
      type: String,
      required: [true, 'Project name is required'],
      trim: true,
      maxlength: [150, 'Name cannot exceed 150 characters']
    },
    type: {
      type: String,
      enum: ['residential', 'commercial', 'industrial', 'infrastructure', 'interior', 'renovation', 'other'],
      required: [true, 'Project type is required']
    },
    status: {
      type: String,
      enum: [
        'planning',
        'design-review',
        'approval-pending',
        'approved',
        'in-progress',
        'on-hold',
        'completed',
        'cancelled'
      ],
      default: 'planning'
    },
    description: {
      type: String,
      trim: true
    },

    // ── Relationships ──────────────────────────────────────────────────────────
    client: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Client',
      required: [true, 'Client is required']
    },
    lead: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lead'
    },

    // ── Location ───────────────────────────────────────────────────────────────
    location: {
      address: {
        type: String,
        trim: true
      },
      city: {
        type: String,
        trim: true
      },
      state: {
        type: String,
        trim: true
      },
      pincode: {
        type: String,
        match: [/^[0-9]{6}$/, 'Please provide a valid 6-digit pincode']
      },
      plotNumber: {
        type: String,
        trim: true
      },
      surveyNumber: {
        type: String,
        trim: true
      }
    },

    // ── Technical specifications ───────────────────────────────────────────────
    specifications: {
      builtUpArea: {
        type: Number,
        min: [0, 'Area cannot be negative']
      },
      plotArea: {
        type: Number,
        min: [0, 'Area cannot be negative']
      },
      floors: {
        type: Number,
        min: [0, 'Floors cannot be negative']
      },
      parkingSlots: {
        type: Number,
        min: [0, 'Parking slots cannot be negative'],
        default: 0
      },
      qualityLevel: {
        type: String,
        enum: ['economy', 'standard', 'premium', 'luxury'],
        default: 'standard'
      }
    },

    // ── Timeline ───────────────────────────────────────────────────────────────
    timeline: {
      estimatedStartDate: Date,
      estimatedEndDate:   Date,
      actualStartDate:    Date,
      actualEndDate:      Date
    },

    // ── Budget ─────────────────────────────────────────────────────────────────
    budget: {
      estimatedCost: {
        type: Number,
        min: [0, 'Cost cannot be negative']
      },
      approvedBudget: {
        type: Number,
        min: [0, 'Budget cannot be negative']
      },
      // Contingency as a percentage (e.g., 10 = 10%)
      contingency: {
        type: Number,
        min: [0, 'Contingency cannot be negative'],
        max: [50, 'Contingency cannot exceed 50%'],
        default: 10
      }
    },

    // ── Team ───────────────────────────────────────────────────────────────────
    projectManager: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    siteCoordinator: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    teamMembers: [
      {
        user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
        },
        role: {
          type: String,
          trim: true
        }
      }
    ],

    // ── Milestones ─────────────────────────────────────────────────────────────
    milestones: [milestoneSchema],

    // ── Compliance / approvals summary (maintained by Phase 4 compliance module)
    approvals: {
      overallStatus: {
        type: String,
        enum: ['not-started', 'in-progress', 'approved', 'attention-required'],
        default: 'not-started'
      },
      completionPercentage: {
        type: Number,
        min: 0,
        max: 100,
        default: 0
      },
      approvedCount: {
        type: Number,
        default: 0
      },
      pendingCount: {
        type: Number,
        default: 0
      },
      rejectedCount: {
        type: Number,
        default: 0
      },
      expiredCount: {
        type: Number,
        default: 0
      },
      totalRequired: {
        type: Number,
        default: 0
      },
      nextExpiryDate: Date,
      lastEvaluatedAt: Date
    },

    // ── Notes ──────────────────────────────────────────────────────────────────
    notes: [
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
      }
    ],

    // ── Audit ──────────────────────────────────────────────────────────────────
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    }
  },
  {
    timestamps: true,
    toJSON:   { virtuals: true },
    toObject: { virtuals: true }
  }
);

// ─── Indexes ───────────────────────────────────────────────────────────────────
projectSchema.index({ name: 'text', description: 'text' });
projectSchema.index({ client: 1 });
projectSchema.index({ projectManager: 1 });
projectSchema.index({ status: 1 });
projectSchema.index({ type: 1 });

// ─── Auto-generate project code (atomic, race-condition safe) ──────────────────
projectSchema.pre('save', async function (next) {
  if (!this.projectCode) {
    const year = new Date().getFullYear();
    const seq  = await Counter.nextSequence('project', year);
    this.projectCode = `PRJ-${year}-${String(seq).padStart(4, '0')}`;
  }
  next();
});

// ─── Virtuals ──────────────────────────────────────────────────────────────────

// Overall project progress: average of milestone progress values
projectSchema.virtual('overallProgress').get(function () {
  if (!this.milestones || this.milestones.length === 0) return 0;
  const total = this.milestones.reduce((sum, m) => sum + (m.progress || 0), 0);
  return Math.round(total / this.milestones.length);
});

// Total budget including contingency
projectSchema.virtual('totalBudgetWithContingency').get(function () {
  if (!this.budget || !this.budget.approvedBudget) return null;
  const contingencyAmount = (this.budget.approvedBudget * (this.budget.contingency || 0)) / 100;
  return this.budget.approvedBudget + contingencyAmount;
});

// Project duration in days (estimated)
projectSchema.virtual('estimatedDurationDays').get(function () {
  if (!this.timeline?.estimatedStartDate || !this.timeline?.estimatedEndDate) return null;
  const diff = this.timeline.estimatedEndDate - this.timeline.estimatedStartDate;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
});

module.exports = mongoose.model('Project', projectSchema);
