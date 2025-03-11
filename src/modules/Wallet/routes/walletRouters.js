const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');
const { validateWallet } = require('../validators/walletvalidation');
const authMiddleware = require('../../../middleware/authMiddleware')

router.use(authMiddleware)

router.post('/', walletController.createWallet);
router.post('/transfer', walletController.transferWallet);
router.get('/', walletController.getAllWallets);
router.get('/wallets/:walletId', walletController.getWalletById);
router.get('/user/:userId', walletController.getWalletByUser);
router.put('/:walletId', walletController.updateWallet);
router.delete('/:walletId', walletController.deleteWallet);

module.exports = router;