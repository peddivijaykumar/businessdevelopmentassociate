const mongoose = require('mongoose');

const LeadSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: true,
  },
  contactName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  phone: {
    type: String,
    required: true,
  },
  industry: {
    type: String,
    enum: ['Automotive', 'Electronics', 'Machinery', 'Metal Fabrication', 'Other'],
    required: true,
  },
  estimatedValue: {
    type: Number,
    required: true,
  },
  status: {
    type: String,
    enum: ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Negotiation', 'Closed Won', 'Closed Lost'],
    default: 'New',
  },
  source: {
    type: String,
    enum: ['Direct Contact', 'Referral', 'Website', 'Trade Show', 'Cold Call', 'Other'],
    required: true,
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Urgent'],
    default: 'Medium',
  },
  assignedTo: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
  },
  description: {
    type: String,
  },
  lastContactedDate: {
    type: Date,
  },
  followUpDate: {
    type: Date,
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

module.exports = mongoose.model('Lead', LeadSchema);
