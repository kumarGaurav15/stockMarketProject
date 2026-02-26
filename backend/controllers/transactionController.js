const Transaction = require('../models/Transaction');
const User = require('../models/User');

const submitBuyRequest = async (req, res) => {
    const { symbol, quantity, price } = req.body;
    const total = quantity * price;

    try {
        const user = await User.findById(req.user.id);
        if (user.balance < total) {
            return res.status(400).json({ message: 'Insufficient balance' });
        }

        const transaction = await Transaction.create({
            user: req.user.id,
            symbol,
            type: 'buy',
            quantity,
            price,
            total,
            status: 'pending'
        });

        res.status(201).json(transaction);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const submitSellRequest = async (req, res) => {
    const { symbol, quantity, price } = req.body;
    const total = quantity * price;

    try {
        const transaction = await Transaction.create({
            user: req.user.id,
            symbol,
            type: 'sell',
            quantity,
            price,
            total,
            status: 'pending'
        });

        res.status(201).json(transaction);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getUserTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getAllTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find().populate('user', 'name email').sort({ createdAt: -1 });
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateTransactionStatus = async (req, res) => {
    const { id } = req.params;
    const { status } = req.body;

    try {
        const transaction = await Transaction.findById(id);
        if (!transaction) return res.status(404).json({ message: 'Transaction not found' });

        if (transaction.status !== 'pending') {
            return res.status(400).json({ message: 'Transaction already processed' });
        }

        if (status === 'approved') {
            const user = await User.findById(transaction.user);
            if (transaction.type === 'buy') {
                user.balance -= transaction.total;
            } else if (transaction.type === 'sell') {
                user.balance += transaction.total;
            }
            await user.save();
        }

        transaction.status = status;
        await transaction.save();
        res.json(transaction);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { submitBuyRequest, submitSellRequest, getUserTransactions, getAllTransactions, updateTransactionStatus };
