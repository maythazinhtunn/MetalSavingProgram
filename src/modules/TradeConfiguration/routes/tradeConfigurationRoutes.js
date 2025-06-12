const express = require('express');
const router = express.Router();
const tradeConfigurationController = require('../contollers/tradeConfigurationController');

router.get('/', tradeConfigurationController.getAllConfigurations);
router.get('/filter', tradeConfigurationController.getFilteredConfigurations);
router.post('/', tradeConfigurationController.createConfiguration);
router.put('/:id', tradeConfigurationController.updateConfiguration);
router.delete('/:id', tradeConfigurationController.deleteConfiguration);

module.exports = router;
