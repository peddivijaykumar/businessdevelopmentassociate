const mongoose = require('mongoose');

const CommunicationSchema = new mongoose.Schema({
  leadId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lead',
    required: true,
  },
  communicationType: {
    type: String,
    enum: ['Email', 'Phone Call', 'Meeting', 'SMS', 'Video Call'],
    required: true,
  },
  subject: {
    type: String,
    required: true,
  },
  message: {
    type: String,
    required: true,
  },
  communicatedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
  },
  duration: {
    type: Number, // in minutes
  },
  outcome: {
    type: String,
    enum: ['Interested', 'Not Interested', 'Needs Follow-up', 'Scheduled Meeting', 'No Response'],
  },
  nextFollowUp: {
    type: Date,
  },
  attachments: [String], // File URLs
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Communication', CommunicationSchema);
