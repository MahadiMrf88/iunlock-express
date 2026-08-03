const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// নতুন অর্ডার সেভ করার API
router.post('/', async (req, res) => {
    try {
        const newOrder = new Order(req.body);
        await newOrder.save();
        res.status(201).json({ success: true, message: 'Order submitted successfully!', order: newOrder });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
});

// নির্দিষ্ট ইমেইলের সমস্ত অর্ডার গেট করার API
router.get('/:email', async (req, res) => {
    try {
        const orders = await Order.find({ userEmail: req.params.email }).sort({ createdAt: -1 });
        res.json({ success: true, orders });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
});

module.exports = router;