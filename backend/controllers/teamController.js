const User = require('../models/User');

// Get all team members
exports.getTeamMembers = async (req, res) => {
  try {
    const users = await User.find({ isActive: true }).select('-password');
    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get single team member
exports.getTeamMember = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'Team member not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Update team member
exports.updateTeamMember = async (req, res) => {
  try {
    const { name, phone, role, department } = req.body;
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { name, phone, role, department, updatedAt: new Date() },
      { new: true }
    ).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'Team member not found' });
    }
    res.json({ message: 'Team member updated successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Deactivate team member
exports.deactivateTeamMember = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      { isActive: false, updatedAt: new Date() },
      { new: true }
    ).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'Team member not found' });
    }
    res.json({ message: 'Team member deactivated successfully', user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
