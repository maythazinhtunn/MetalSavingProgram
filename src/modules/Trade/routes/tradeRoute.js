const express = require('express');
const router = express.Router();
const tradeController = require('../controllers/tradeController');
// const authMiddleware = require('../../../middleware/authMiddleware'); // Assuming auth middleware exists
// const adminMiddleware = require('../../../middleware/adminMiddleware'); // Assuming admin middleware exists

// Public/User routes (require authentication)
router.post('/create', tradeController.createTrade); // Create a new trade
router.post('/buy/by-currency', tradeController.buyByCurrency); 
router.post('/buy/by-weight', tradeController.buyByWeight);// Create a new trade
router.post('/sell', tradeController.sellTrade); // Create a new trade
router.get('/history', tradeController.getTradeHistory); // Get user's trade history
router.get('/statistics', tradeController.getTradeStatistics); // Get user's trade statistics
router.get('/:tradeId', tradeController.getTradeById); // Get specific trade by ID
router.patch('/:tradeId/cancel', tradeController.cancelTrade); // Cancel a pending trade

// Admin routes (require admin authentication)
router.get('/admin/all', tradeController.getAllTrades); // Get all trades (admin only)
router.patch('/admin/:tradeId/status', tradeController.updateTradeStatus); // Update trade status (admin only)

module.exports = router; 