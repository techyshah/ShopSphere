
const User = require('../models/User');

// Get all registered users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({})
      .select('-password')
      .sort({ createdAt: -1 });

    res.status(200).json(users);
  } catch (error) {
    console.error('Get users error:', error.message);

    res.status(500).json({
      message: 'Unable to fetch customers.',
    });
  }
};

module.exports = {
  getAllUsers,
};
