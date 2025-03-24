const express = require('express');
const router = express.Router();
const ExchangeRateController = require('../controllers/ExchangeRateController');

// Routes for exchange rates
router.get('/', ExchangeRateController.getAllExchangeRates);
router.get('/exchange-rate/:id', ExchangeRateController.getExchangeRateById);
router.post('/', ExchangeRateController.createExchangeRate);
router.put('/:id', ExchangeRateController.updateExchangeRate);
router.delete('/:id', ExchangeRateController.deleteExchangeRate);
router.get('/assets', ExchangeRateController.getAllByAssetFromUnit);
router.get('/latest_live_price', ExchangeRateController.getLatestForAll);
module.exports = router;
