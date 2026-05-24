const mongoose = require('mongoose');

const SaleSchema = new mongoose.Schema({
  leadId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Lead',
    required: true,
  },
  orderNumber: {
    type: String,
    unique: true,
    required: true,
  },
  amount: {
    type: Number,
    required: true,
  },
  products: [{
    name: String,
    quantity: Number,
    unitPrice: Number,
    total: Number,
  }],
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Invoiced', 'Shipped', 'Delivered', 'Cancelled'],
    default: 'Pending',
  },
  closedDate: {
    type: Date,
    required: true,
  },
  expectedDelivery: {
    type: Date,
  },
  actualDelivery: {
    type: Date,
  },
  notes: {
    type: String,
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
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

module.exports = mongoose.model('Sale', SaleSchema);
