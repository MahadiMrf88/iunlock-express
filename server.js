const express = require('express');
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

let orders = [];

app.get('/api/orders', (req, res) => {
    res.json(orders);
});

app.post('/api/orders', (req, res) => {
    const { model, imei, phone, trxId } = req.body;
    
    const newOrder = {
        model: model || 'iPhone 13 Pro',
        imei: imei || '123456789012345',
        phone: phone || '01712345678',
        trxId: trxId || 'TEST12345',
        status: 'Pending'
    };

    orders.unshift(newOrder);
    console.log('✅ New Order Received:', newOrder);
    res.status(201).json({ success: true, order: newOrder });
});

app.get('/admin', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
