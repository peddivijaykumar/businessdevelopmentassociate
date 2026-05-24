const mongoose = require('mongoose');

const PerformanceSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  month: {
    type: Date,
    required: true,
  },
  leadsGenerated: {
    type: Number,
    default: 0,
  },
  leadsContacted: {
    type: Number,
    default: 0,
  },
  leadsQualified: {
    type: Number,
    default: 0,
  },
  salesClosed: {
    type: Number,
    default: 0,
  },
  totalSalesValue: {
    type: Number,
    default: 0,
  },
  conversionRate: {
    type: Number,
    default: 0,
  },
  averageDealSize: {
    type: Number,
    default: 0,
  },
  communicationsLogged: {
    type: Number,
    default: 0,
  },
  targetMet: {
    type: Boolean,
    default: false,
  },
  notes: {
    type: String,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Performance', PerformanceSchema);
