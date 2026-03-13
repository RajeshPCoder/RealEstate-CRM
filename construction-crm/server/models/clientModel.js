// server/models/clientModel.js

const mongoose = require('mongoose');
const Counter  = require('./counterModel');

const contactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Contact name is required'],
    trim: true
  },
  designation: {
    type: String,
    trim: true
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
    required: [true, 'Contact phone is required'],
    match: [/^[0-9]{10}$/, 'Please provide a valid 10-digit phone number']
  },
  isPrimary: {
    type: Boolean,
    default: false
  }
}, { _id: true });

const clientSchema = new mongoose.Schema(
  {
    clientCode: {
      type: String,
      unique: true,
      uppercase: true
    },
    name: {
      type: String,
      required: [true, 'Client name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters']
    },
    type: {
      type: String,
      enum: ['individual', 'company', 'partnership', 'trust', 'government'],
      default: 'individual'
    },
    companyName: {
      type: String,
      trim: true,
      maxlength: [100, 'Company name cannot exceed 100 characters']
    },
    gstNumber: {
      type: String,
      trim: true,
      uppercase: true,
      match: [
        /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
        'Please provide a valid GST number'
      ]
    },
    panNumber: {
      type: String,
      trim: true,
      uppercase: true,
      match: [
        /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/,
        'Please provide a valid PAN number'
      ]
    },
    contacts: {
      type: [contactSchema],
      validate: {
        validator: function(contacts) {
          return contacts && contacts.length > 0;
        },
        message: 'At least one contact is required'
      }
    },
    address: {
      street: String,
      city: String,
      state: String,
      pincode: {
        type: String,
        match: [/^[0-9]{6}$/, 'Please provide a valid 6-digit pincode']
      },
      country: {
        type: String,
        default: 'India'
      }
    },
    category: {
      type: String,
      enum: ['high-value', 'medium', 'regular', 'vip'],
      default: 'regular'
    },
    source: {
      type: String,
      enum: ['website', 'referral', 'cold-call', 'walk-in', 'social-media', 'exhibition', 'other'],
      default: 'other'
    },
    referredBy: {
      type: String,
      trim: true
    },
    leadId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Lead'
    },
    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User'
    },
    status: {
      type: String,
      enum: ['active', 'inactive', 'blacklisted'],
      default: 'active'
    },
    creditLimit: {
      type: Number,
      default: 0
    },
    paymentTerms: {
      type: String,
      enum: ['advance', '30-days', '60-days', '90-days', 'custom'],
      default: 'advance'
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
    totalProjects: {
      type: Number,
      default: 0
    },
    totalRevenue: {
      type: Number,
      default: 0
    },
    lastProjectDate: Date,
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

// Auto-generate client code before saving (atomic — race-condition safe)
clientSchema.pre('save', async function(next) {
  if (!this.clientCode) {
    const year = new Date().getFullYear();
    const seq  = await Counter.nextSequence('client', year);
    this.clientCode = `CLN-${year}-${String(seq).padStart(4, '0')}`;
  }
  next();
});

// Virtual: Get primary contact
clientSchema.virtual('primaryContact').get(function() {
  return this.contacts.find(contact => contact.isPrimary) || this.contacts[0];
});

// Index for fast searching
clientSchema.index({ name: 'text', companyName: 'text', clientCode: 'text' });
clientSchema.index({ status: 1, category: 1 });
clientSchema.index({ assignedTo: 1 });

module.exports = mongoose.model('Client', clientSchema);
