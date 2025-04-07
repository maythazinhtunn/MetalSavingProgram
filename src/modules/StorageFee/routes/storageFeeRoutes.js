const express = require('express');
const router = express.Router();
const storageFeeConfigurationController = require('../controllers/storageFeeController');
const authMiddleware = require('../../../middleware/authMiddleware')


router.use(authMiddleware)

router.post('/', storageFeeConfigurationController.create);
router.post('/collect', storageFeeConfigurationController.collect); // collected storage fees
router.post('/execute', storageFeeConfigurationController.execute); // exectue storage fees
router.post('/revertStorageFee/:wallet_id', storageFeeConfigurationController.revertStorageFee);
router.get('/', storageFeeConfigurationController.getAll);
router.get('/:wallet_id', storageFeeConfigurationController.getOne);
router.put('/:wallet_id', storageFeeConfigurationController.update);
router.delete('/:wallet_id', storageFeeConfigurationController.delete);

module.exports = router;