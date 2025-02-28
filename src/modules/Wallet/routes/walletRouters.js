const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');
const { validateWallet } = require('../validators/walletvalidation');
const authMiddleware = require('../../../middleware/authMiddleware')

router.use(authMiddleware)

router.post('/', (req, res, next) => {
  const { error } = validateWallet(req.body);
  if (error) {
    return res.status(400).json({ error: error.details });
  }
  walletController.createWallet(req, res);
});

router.post('/transfer', walletController.transferWallet);

router.get('/', walletController.getAllWallets);

router.get('/:walletId', walletController.getWalletById);

router.get('/user/:userId', walletController.getWalletByUser);

router.post('/createwalletuser', walletController.createWalletUser);

router.put('/:walletId', walletController.updateWallet);

router.delete('/:walletId', walletController.deleteWallet);

module.exports = router;