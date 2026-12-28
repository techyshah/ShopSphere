
const express = require('express');
const router = express.Router();

const {
  registerUser,
  loginUser,
  getUserProfile,
} = require('../controllers/authController');

const { protect } = require('../middleware/authMiddleware');

// Register new user
router.post('/register', registerUser);

// Login existing user
router.post('/login', loginUser);

// Get logged-in user's profile
router.get('/profile', protect, getUserProfile);

module.exports = router;
