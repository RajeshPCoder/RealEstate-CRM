// server/models/counterModel.js
// Provides atomic, race-condition-safe sequence numbers for code generation.
// Uses MongoDB's findOneAndUpdate + $inc which is a single atomic operation.
//
// Counter documents are keyed as:  "lead_2026", "client_2026", "project_2026"
// This means sequences reset each calendar year automatically.

const mongoose = require('mongoose');

const counterSchema = new mongoose.Schema({
  _id: {
    type: String, // e.g. "lead_2026"
    required: true
  },
  sequence: {
    type: Number,
    default: 0
  }
});

/**
 * Returns the next sequence number for a given name + year.
 * Atomically increments the counter, creating it if it doesn't exist.
 *
 * @param {string} name  - e.g. 'lead', 'client', 'project'
 * @param {number} year  - e.g. 2026
 * @returns {Promise<number>}
 */
counterSchema.statics.nextSequence = async function (name, year) {
  const id = `${name}_${year}`;
  const counter = await this.findByIdAndUpdate(
    id,
    { $inc: { sequence: 1 } },
    { new: true, upsert: true }
  );
  return counter.sequence;
};

module.exports = mongoose.model('Counter', counterSchema);
