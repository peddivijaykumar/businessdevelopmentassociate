const Communication = require('../models/Communication');

// Create communication
exports.createCommunication = async (req, res) => {
  try {
    const { leadId, communicationType, subject, message, duration, outcome, nextFollowUp } = req.body;

    const communication = new Communication({
      leadId,
      communicationType,
      subject,
      message,
      duration,
      outcome,
      nextFollowUp,
      communicatedBy: req.user.id,
    });

    await communication.save();
    res.status(201).json({ message: 'Communication logged successfully', communication });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get communications
exports.getCommunications = async (req, res) => {
  try {
    const { leadId, communicatedBy } = req.query;
    let filter = {};

    if (leadId) filter.leadId = leadId;
    if (communicatedBy) filter.communicatedBy = communicatedBy;

    const communications = await Communication.find(filter)
      .populate('leadId', 'companyName contactName')
      .populate('communicatedBy', 'name email');
    res.json(communications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single communication
exports.getCommunication = async (req, res) => {
  try {
    const communication = await Communication.findById(req.params.id)
      .populate('leadId')
      .populate('communicatedBy', 'name email');
    if (!communication) {
      return res.status(404).json({ message: 'Communication not found' });
    }
    res.json(communication);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update communication
exports.updateCommunication = async (req, res) => {
  try {
    const communication = await Communication.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!communication) {
      return res.status(404).json({ message: 'Communication not found' });
    }
    res.json({ message: 'Communication updated successfully', communication });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Delete communication
exports.deleteCommunication = async (req, res) => {
  try {
    const communication = await Communication.findByIdAndDelete(req.params.id);
    if (!communication) {
      return res.status(404).json({ message: 'Communication not found' });
    }
    res.json({ message: 'Communication deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
