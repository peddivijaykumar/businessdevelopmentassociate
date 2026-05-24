const Sale = require('../models/Sale');
const Lead = require('../models/Lead');

// Create sale
exports.createSale = async (req, res) => {
  try {
    const { leadId, orderNumber, amount, products, closedDate, expectedDelivery, notes } = req.body;

    const lead = await Lead.findById(leadId);
    if (!lead) {
      return res.status(404).json({ message: 'Lead not found' });
    }

    const sale = new Sale({
      leadId,
      orderNumber,
      amount,
      products,
      closedDate,
      expectedDelivery,
      notes,
      createdBy: req.user.id,
    });

    await sale.save();
    
    // Update lead status
    lead.status = 'Closed Won';
    await lead.save();

    res.status(201).json({ message: 'Sale created successfully', sale });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get all sales
exports.getSales = async (req, res) => {
  try {
    const { status, createdBy, search } = req.query;
    let filter = {};

    if (status) filter.status = status;
    if (createdBy) filter.createdBy = createdBy;
    if (search) {
      filter.$or = [
        { orderNumber: { $regex: search, $options: 'i' } },
      ];
    }

    const sales = await Sale.find(filter)
      .populate('leadId', 'companyName contactName')
      .populate('createdBy', 'name email');
    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single sale
exports.getSale = async (req, res) => {
  try {
    const sale = await Sale.findById(req.params.id)
      .populate('leadId')
      .populate('createdBy', 'name email');
    if (!sale) {
      return res.status(404).json({ message: 'Sale not found' });
    }
    res.json(sale);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update sale
exports.updateSale = async (req, res) => {
  try {
    const sale = await Sale.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!sale) {
      return res.status(404).json({ message: 'Sale not found' });
    }
    res.json({ message: 'Sale updated successfully', sale });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete sale
exports.deleteSale = async (req, res) => {
  try {
    const sale = await Sale.findByIdAndDelete(req.params.id);
    if (!sale) {
      return res.status(404).json({ message: 'Sale not found' });
    }
    res.json({ message: 'Sale deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
