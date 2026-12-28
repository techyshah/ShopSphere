
const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');

// Create a new order securely
const createOrder = async (req, res) => {
  const session = await mongoose.startSession();

  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod,
    } = req.body;

    // Validate order items
    if (!Array.isArray(orderItems) || orderItems.length === 0) {
      return res.status(400).json({
        message: 'No order items found.',
      });
    }

    // Validate shipping details
    const requiredAddressFields = [
      'address',
      'city',
      'postalCode',
      'country',
    ];

    if (
      !shippingAddress ||
      requiredAddressFields.some(
        (field) =>
          typeof shippingAddress[field] !== 'string' ||
          !shippingAddress[field].trim()
      )
    ) {
      return res.status(400).json({
        message: 'Please provide complete shipping details.',
      });
    }

    if (
      typeof paymentMethod !== 'string' ||
      !paymentMethod.trim()
    ) {
      return res.status(400).json({
        message: 'Please provide a valid payment method.',
      });
    }

    // Validate product IDs and quantities
    const quantityMap = new Map();

    for (const item of orderItems) {
      const productId = item.product;
      const quantity = Number(item.quantity);

      if (
        !mongoose.Types.ObjectId.isValid(productId) ||
        !Number.isInteger(quantity) ||
        quantity < 1
      ) {
        return res.status(400).json({
          message: 'Invalid product or quantity in your order.',
        });
      }

      const id = productId.toString();

      quantityMap.set(
        id,
        (quantityMap.get(id) || 0) + quantity
      );
    }

    let createdOrder;

    // Use a transaction so stock changes and order creation
    // succeed or fail together.
    await session.withTransaction(async () => {
      const productIds = [...quantityMap.keys()];

      const products = await Product.find({
        _id: { $in: productIds },
      }).session(session);

      if (products.length !== productIds.length) {
        throw new Error('One or more products are no longer available.');
      }

      const productMap = new Map(
        products.map((product) => [
          product._id.toString(),
          product,
        ])
      );

      const verifiedOrderItems = [];
      let calculatedTotal = 0;

      for (const [productId, quantity] of quantityMap) {
        const product = productMap.get(productId);

        if (product.stock < quantity) {
          throw new Error(
            `Insufficient stock for ${product.name}. Available: ${product.stock}.`
          );
        }

        const price = Number(product.price);

        if (!Number.isFinite(price) || price < 0) {
          throw new Error(
            `Invalid price for ${product.name}.`
          );
        }

        verifiedOrderItems.push({
          name: product.name,
          quantity,
          image: product.image,
          price,
          product: product._id,
        });

        calculatedTotal += price * quantity;
      }

      // Reduce stock only when sufficient stock remains.
      for (const [productId, quantity] of quantityMap) {
        const updatedProduct = await Product.findOneAndUpdate(
          {
            _id: productId,
            stock: { $gte: quantity },
          },
          {
            $inc: { stock: -quantity },
          },
          {
            new: true,
            session,
          }
        );

        if (!updatedProduct) {
          throw new Error(
            'Stock changed while placing your order. Please try again.'
          );
        }
      }

      const orders = await Order.create(
        [
          {
            user: req.user._id,
            orderItems: verifiedOrderItems,
            shippingAddress: {
              address: shippingAddress.address.trim(),
              city: shippingAddress.city.trim(),
              postalCode: shippingAddress.postalCode.trim(),
              country: shippingAddress.country.trim(),
            },
            paymentMethod: paymentMethod.trim(),
            totalPrice: calculatedTotal,
            status: 'Order Placed',
          },
        ],
        { session }
      );

      createdOrder = orders[0];
    });

    res.status(201).json(createdOrder);
  } catch (error) {
    console.error('Order creation error:', error.message);

    res.status(400).json({
      message: error.message || 'Order creation failed.',
    });
  } finally {
    await session.endSession();
  }
};

// Get logged-in user's orders
const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      user: req.user._id,
    }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch orders.',
    });
  }
};

// Admin: Get all customer orders
const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch all orders.',
    });
  }
};

// Get a single order
const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: 'Order not found.',
      });
    }

    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        message: 'Not authorized to view this order.',
      });
    }

    res.json(order);
  } catch (error) {
    res.status(500).json({
      message: 'Unable to fetch order.',
    });
  }
};

// Admin: Update delivery status
const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const allowedStatuses = [
      'Order Placed',
      'Processing',
      'Shipped',
      'Out for Delivery',
      'Delivered',
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Invalid delivery status.',
      });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        message: 'Order not found.',
      });
    }

    order.status = status;
    order.isDelivered = status === 'Delivered';

    if (order.isDelivered && !order.deliveredAt) {
      order.deliveredAt = new Date();
    }

    if (!order.isDelivered) {
      order.deliveredAt = undefined;
    }

    const updatedOrder = await order.save();

    res.json({
      message: 'Order status updated successfully.',
      order: updatedOrder,
    });
  } catch (error) {
    res.status(500).json({
      message: 'Unable to update order status.',
      error: error.message,
    });
  }
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
};