const express = require('express');
const router = express.Router();
const { submitBuyRequest, submitSellRequest, getUserTransactions, getAllTransactions, updateTransactionStatus } = require('../controllers/transactionController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/adminMiddleware');

router.post('/buy', protect, submitBuyRequest);
router.post('/sell', protect, submitSellRequest);
router.get('/', protect, getUserTransactions);

router.get('/all', protect, admin, getAllTransactions);
router.put('/:id', protect, admin, updateTransactionStatus);

module.exports = router;
