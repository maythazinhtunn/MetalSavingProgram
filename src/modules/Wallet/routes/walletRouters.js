const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');
const { validateWallet } = require('../validators/walletvalidation');
const authMiddleware = require('../../../middleware/authMiddleware')

// router.use(authMiddleware)

router.post('/', walletController.createWallet);
router.post('/own_wallet/transfer', walletController.transferOwnWallet);
router.get('/', walletController.getAllWallets);
router.get('/wallets/:walletId', walletController.getWalletById);
router.get('/user/:userId', walletController.getWalletByUser);
router.put('/:walletId', walletController.updateWallet);
router.put('/addFundToWallet/:walletId', walletController.addFundToWallet);
router.post("/addFundToWallet/verify-otp", walletController.verifyAddFundOTP);
router.delete('/:walletId', walletController.deleteWallet);

module.exports = router;