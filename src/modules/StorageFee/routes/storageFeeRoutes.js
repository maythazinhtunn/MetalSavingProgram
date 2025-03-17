const express = require('express');
const router = express.Router();
const storageFeeConfigurationController = require('../controllers/storageFeeController');
const authMiddleware = require('../../../middleware/authMiddleware')


router.use(authMiddleware)

router.post('/', storageFeeConfigurationController.create);
router.post('/storage-fees/collect', storageFeeConfigurationController.collect); // collected storage fees
router.get('/', storageFeeConfigurationController.getAll);
router.get('/:walletId/:unit', storageFeeConfigurationController.getById);
router.put('/:walletId/:unit', storageFeeConfigurationController.update);
router.delete('/:walletId/:unit', storageFeeConfigurationController.delete);

module.exports = router;