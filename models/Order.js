const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userEmail: { type: String, required: true },
    modelName: { type: String, required: true },
    imei: { type: String, required: true },
    lockMode: { type: String, required: true },
    phone: { type: String, required: true },
    paymentMethod: { type: String, required: true },
    senderNumber: { type: String, required: true },
    trxId: { type: String, required: true },
    amount: { type: String, required: true },
    status: { type: String, default: 'In Progress' },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Order', orderSchema);