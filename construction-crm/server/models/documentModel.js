// server/models/documentModel.js

const mongoose = require('mongoose');

const documentSchema = new mongoose.Schema(
  {
    // ── Relationships ──────────────────────────────────────────────────────────
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Project',
      required: [true, 'Project is required']
    },

    // ── Metadata ───────────────────────────────────────────────────────────────
    name: {
      type: String,
      required: [true, 'Document name is required'],
      trim: true,
      maxlength: [200, 'Name cannot exceed 200 characters']
    },
    category: {
      type: String,
      enum: [
        'architectural',  // Drawings, floor plans, elevations
        'structural',     // Structural drawings, calculations
        'mep',            // Mechanical, electrical, plumbing
        'approval',       // Building plan approval, NOCs
        'legal',          // Title deed, sale agreement, RERA
        'contract',       // Client agreements, vendor contracts
        'report',         // Progress reports, inspection reports
        'estimation',     // BOQ, material estimates
        'other'
      ],
      required: [true, 'Document category is required']
    },
    description: {
      type: String,
      trim: true
    },
    tags: [String],

    // ── File info (populated after upload — Phase 9 adds Multer/Cloudinary) ───
    fileUrl: {
      type: String,
      trim: true
    },
    fileName: {
      type: String,
      trim: true
    },
    fileSize: {
      type: Number,   // bytes
      min: 0
    },
    fileType: {
      type: String,   // MIME type e.g. "application/pdf"
      trim: true
    },

    // ── Version control ────────────────────────────────────────────────────────
    version: {
      type: String,
      trim: true,
      default: 'v1.0'
    },

    // ── Compliance / expiry ────────────────────────────────────────────────────
    expiryDate: {
      type: Date,   // Used for approvals, NOCs, licences
    },
    isApprovalDocument: {
      type: Boolean,
      default: false
    },

    // ── Soft delete ────────────────────────────────────────────────────────────
    isArchived: {
      type: Boolean,
      default: false
    },
    archivedAt: Date,
    archivedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },

    // ── Audit ──────────────────────────────────────────────────────────────────
    uploadedBy: {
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
documentSchema.index({ project: 1, category: 1 });
documentSchema.index({ project: 1, isArchived: 1 });
documentSchema.index({ expiryDate: 1 });

// ─── Virtuals ──────────────────────────────────────────────────────────────────

// Days until document expires (null if no expiry set)
documentSchema.virtual('daysUntilExpiry').get(function () {
  if (!this.expiryDate) return null;
  const today = new Date();
  const diff  = this.expiryDate - today;
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
});

// True if document has expired
documentSchema.virtual('isExpired').get(function () {
  if (!this.expiryDate) return false;
  return this.expiryDate < new Date();
});

module.exports = mongoose.model('Document', documentSchema);
