const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcryptjs = require('bcryptjs');

// Mock users for development (when MongoDB is unavailable)
const mockUsers = {
  'test@company.com': {
    _id: '507f1f77bcf86cd799439011',
    name: 'Test User',
    email: 'test@company.com',
    password: null, // Will be set below
    role: 'BDA',
  },
  'john@company.com': {
    _id: '507f1f77bcf86cd799439012',
    name: 'John Doe',
    email: 'john@company.com',
    password: null, // Will be set below
    role: 'BDA',
  },
};

// Initialize mock users with hashed passwords
(async () => {
  for (const email in mockUsers) {
    const salt = await bcryptjs.genSalt(10);
    mockUsers[email].password = await bcryptjs.hash('password123', salt);
  }
})();

// Register
exports.register = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body;

    if (!email || !password || !name) {
      return res.status(400).json({ message: 'Email, name, and password are required' });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const trimmedPassword = String(password).trim();

    // Check mock users first
    if (mockUsers[normalizedEmail]) {
      return res.status(400).json({ message: 'User already exists' });
    }

    let user = null;
    try {
      user = await User.findOne({ email: normalizedEmail });
      if (user) {
        return res.status(400).json({ message: 'User already exists' });
      }

      // Attempt to save to database
      const newUser = new User({
        name,
        email: normalizedEmail,
        password: trimmedPassword,
        phone,
        role: role || 'BDA',
      });
      user = await newUser.save();
      console.log('User registered in DB:', normalizedEmail);
    } catch (dbError) {
      // Fall back to mock user registration
      console.log('DB registration failed, creating mock user for', normalizedEmail);
      const salt = await bcryptjs.genSalt(10);
      const hashedPassword = await bcryptjs.hash(trimmedPassword, salt);
      
      mockUsers[normalizedEmail] = {
        _id: 'mock_' + Date.now(),
        name,
        email: normalizedEmail,
        password: hashedPassword,
        role: role || 'BDA',
      };
      user = mockUsers[normalizedEmail];
    }

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Login
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const normalizedEmail = String(email).toLowerCase().trim();
    const trimmedPassword = String(password).trim();

    console.log('Login attempt received:', { rawEmail: email, normalizedEmail, passwordLength: String(password).length });

    let user = null;

    // Try to fetch from database first
    try {
      user = await User.findOne({ email: normalizedEmail });
      if (user) {
        console.log('Found user in DB for', normalizedEmail);
      } else {
        console.log('No DB user found for', normalizedEmail, '- checking mock users');
        user = mockUsers[normalizedEmail] || null;
        if (user) console.log('Found mock user for', normalizedEmail);
      }
    } catch (dbError) {
      // Fall back to mock users if MongoDB is unavailable
      console.log('MongoDB unavailable, using mock users for development');
      user = mockUsers[normalizedEmail] || null;
      if (user) console.log('Found mock user for', normalizedEmail);
    }

    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Compare password
    let isPassword = false;
    console.log('Comparing password for', normalizedEmail, 'user type:', user.matchPassword ? 'DB' : 'Mock');
    if (user.matchPassword) {
      // Real database user
      isPassword = await user.matchPassword(trimmedPassword);
      console.log('DB password match result:', isPassword);
    } else {
      // Mock user
      console.log('Mock user password:', user.password ? 'exists' : 'missing');
      console.log('Input password (trimmed):', trimmedPassword);
      isPassword = await bcryptjs.compare(trimmedPassword, user.password);
      console.log('bcryptjs.compare result:', isPassword);
    }

    if (!isPassword) {
      console.log('Password mismatch for', normalizedEmail);
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    console.log('Password match successful for', normalizedEmail);

    const token = jwt.sign(
      { id: user._id, email: user.email, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user profile
exports.getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
