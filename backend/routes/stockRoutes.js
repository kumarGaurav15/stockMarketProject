const express = require('express');
const router = express.Router();
const { getQuote, getHistory } = require('../controllers/stockController');
const { protect } = require('../middleware/authMiddleware');

router.get('/:symbol', protect, getQuote);
router.get('/:symbol/history', protect, getHistory);

module.exports = router;
