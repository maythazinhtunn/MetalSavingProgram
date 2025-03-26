const express = require('express');
const router = express.Router();
const ExchangeRateController = require('../controllers/ExchangeRateController');
const authMiddleware = require('../../../middleware/authMiddleware')


router.use(authMiddleware)
// Routes for exchange rates
router.get('/', ExchangeRateController.getAllExchangeRates);
router.get('/exchange-rate/:id', ExchangeRateController.getExchangeRateById);
router.post('/', ExchangeRateController.createExchangeRate);
router.patch('/:id', ExchangeRateController.updateExchangeRate);
router.delete('/:id', ExchangeRateController.deleteExchangeRate);
router.get('/assets', ExchangeRateController.getAllByAssetFromUnit);
router.get('/10am-price', ExchangeRateController.getLatestForAll);
module.exports = router;
