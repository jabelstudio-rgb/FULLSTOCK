const express = require('express');
const Order = require('../models/Order');
const Product = require('../models/Product');

const router = express.Router();

const EXCHANGE_RATE_ETB_PER_USD = 60; // demo only

// POST /api/orders
router.post('/', async (req, res) => {
  try {
    const { items, customerName, customerEmail, customerPhone } = req.body;

    if (!Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Order must contain items' });
    }

    if (!customerName || !customerEmail || !customerPhone) {
      return res.status(400).json({ error: 'Missing customer info' });
    }

    const productIds = items.map((i) => i.productId);
    const dbProducts = await Product.find({ _id: { $in: productIds } });

    if (dbProducts.length !== items.length) {
      return res.status(400).json({ error: 'Some products not found' });
    }

    let totalUsd = 0;
    const normalizedItems = items.map((i) => {
      const product = dbProducts.find((p) => p._id.toString() === i.productId);
      const quantity = Number(i.quantity || 1);
      const priceUsdAtPurchase = product.priceUsd;

      totalUsd += priceUsdAtPurchase * quantity;

      return {
        product: product._id,
        quantity,
        priceUsdAtPurchase
      };
    });

    const totalEtb = totalUsd * EXCHANGE_RATE_ETB_PER_USD;

    const order = new Order({
      items: normalizedItems,
      totalUsd,
      totalEtb,
      exchangeRate: EXCHANGE_RATE_ETB_PER_USD,
      customerName,
      customerEmail,
      customerPhone
    });

    await order.save();

    res.status(201).json({
      message: 'Order created',
      orderId: order._id,
      totalUsd,
      totalEtb
    });
  } catch (err) {
    console.error('Error creating order', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/orders
router.get('/', async (req, res) => {
  try {
    const orders = await Order.find()
      .sort({ createdAt: -1 })
      .populate('items.product');
    res.json(orders);
  } catch (err) {
    console.error('Error fetching orders', err);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
