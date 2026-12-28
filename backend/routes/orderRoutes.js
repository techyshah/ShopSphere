
const express = require('express');
const router = express.Router();

const {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
} = require('../controllers/orderController');

const {
  protect,
  admin,
} = require('../middleware/authMiddleware');

// Create a new order
router.post('/', protect, createOrder);

// Get logged-in user's orders
router.get('/myorders', protect, getMyOrders);

// Admin: Get all customer orders
router.get('/admin/all', protect, admin, getAllOrders);

// Admin: Update delivery status
router.put('/:id/status', protect, admin, updateOrderStatus);

// Get a single order
router.get('/:id', protect, getOrderById);

module.exports = router;
