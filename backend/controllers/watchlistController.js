const User = require('../models/User');

const getWatchlist = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        res.json(user.watchlist);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addToWatchlist = async (req, res) => {
    const { symbol } = req.body;
    try {
        const user = await User.findById(req.user.id);
        if (user.watchlist.includes(symbol)) {
            return res.status(400).json({ message: 'Stock already in watchlist' });
        }
        user.watchlist.push(symbol);
        await user.save();
        res.json(user.watchlist);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const removeFromWatchlist = async (req, res) => {
    const { symbol } = req.params;
    try {
        const user = await User.findById(req.user.id);
        user.watchlist = user.watchlist.filter(s => s !== symbol);
        await user.save();
        res.json(user.watchlist);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getWatchlist, addToWatchlist, removeFromWatchlist };
