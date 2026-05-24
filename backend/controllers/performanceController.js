const Performance = require('../models/Performance');
const Sale = require('../models/Sale');
const Lead = require('../models/Lead');
const Communication = require('../models/Communication');

// Get performance metrics
exports.getPerformanceMetrics = async (req, res) => {
  try {
    const { userId, month } = req.query;
    let filter = {};

    if (userId) filter.userId = userId;
    if (month) {
      const startDate = new Date(month);
      const endDate = new Date(startDate.getFullYear(), startDate.getMonth() + 1, 1);
      filter.month = { $gte: startDate, $lt: endDate };
    }

    const performance = await Performance.find(filter).populate('userId', 'name email');
    res.json(performance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Calculate and update performance for a user
exports.calculatePerformance = async (req, res) => {
  try {
    const { userId } = req.params;
    const now = new Date();
    const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 1);

    const leads = await Lead.find({ assignedTo: userId, createdAt: { $gte: monthStart, $lt: monthEnd } });
    const contactedLeads = leads.filter(l => l.status !== 'New').length;
    const qualifiedLeads = leads.filter(l => ['Qualified', 'Proposal Sent', 'Negotiation', 'Closed Won'].includes(l.status)).length;
    
    const sales = await Sale.find({ createdBy: userId, createdAt: { $gte: monthStart, $lt: monthEnd } });
    const totalSalesValue = sales.reduce((sum, s) => sum + s.amount, 0);
    const communications = await Communication.find({ communicatedBy: userId, createdAt: { $gte: monthStart, $lt: monthEnd } });

    const performance = await Performance.findOneAndUpdate(
      { userId, month: monthStart },
      {
        userId,
        month: monthStart,
        leadsGenerated: leads.length,
        leadsContacted: contactedLeads,
        leadsQualified: qualifiedLeads,
        salesClosed: sales.length,
        totalSalesValue,
        conversionRate: leads.length > 0 ? ((sales.length / leads.length) * 100).toFixed(2) : 0,
        averageDealSize: sales.length > 0 ? (totalSalesValue / sales.length).toFixed(2) : 0,
        communicationsLogged: communications.length,
      },
      { new: true, upsert: true }
    );

    res.json({ message: 'Performance calculated successfully', performance });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single performance record
exports.getPerformance = async (req, res) => {
  try {
    const performance = await Performance.findById(req.params.id).populate('userId', 'name email');
    if (!performance) {
      return res.status(404).json({ message: 'Performance record not found' });
    }
    res.json(performance);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
