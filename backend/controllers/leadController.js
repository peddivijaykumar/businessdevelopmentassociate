const Lead = require('../models/Lead');

// CREATE LEAD
exports.createLead = async (req, res) => {
  try {
    const {
      companyName,
      contactName,
      email,
      phone,
      industry,
      estimatedValue,
      source,
      priority,
      description,
    } = req.body;

    const lead = new Lead({
      companyName,
      contactName,
      email,
      phone,
      industry,
      estimatedValue,
      source,
      priority: priority || 'Medium',
      description,
    });

    await lead.save();

    res.status(201).json({
      success: true,
      message: 'Lead created successfully',
      lead,
    });

  } catch (error) {
    console.error('Create Lead Error:', error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET ALL LEADS
exports.getLeads = async (req, res) => {
  try {
    const { status, assignedTo, search } = req.query;

    let filter = {};

    if (status) {
      filter.status = status;
    }

    if (assignedTo) {
      filter.assignedTo = assignedTo;
    }

    if (search) {
      filter.$or = [
        {
          companyName: {
            $regex: search,
            $options: 'i',
          },
        },
        {
          contactName: {
            $regex: search,
            $options: 'i',
          },
        },
        {
          email: {
            $regex: search,
            $options: 'i',
          },
        },
      ];
    }

    const leads = await Lead.find(filter);

    res.json(leads);

  } catch (error) {
    console.error('Get Leads Error:', error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// GET SINGLE LEAD
exports.getLead = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found',
      });
    }

    res.json(lead);

  } catch (error) {
    console.error('Get Lead Error:', error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE LEAD
exports.updateLead = async (req, res) => {
  try {
    const updatedLead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
      }
    );

    if (!updatedLead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found',
      });
    }

    res.json({
      success: true,
      message: 'Lead updated successfully',
      lead: updatedLead,
    });

  } catch (error) {
    console.error('Update Lead Error:', error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE LEAD
exports.deleteLead = async (req, res) => {
  try {
    const deletedLead = await Lead.findByIdAndDelete(req.params.id);

    if (!deletedLead) {
      return res.status(404).json({
        success: false,
        message: 'Lead not found',
      });
    }

    res.json({
      success: true,
      message: 'Lead deleted successfully',
    });

  } catch (error) {
    console.error('Delete Lead Error:', error);

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};