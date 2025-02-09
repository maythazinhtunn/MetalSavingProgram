const express = require('express');
const router = express.Router();
const walletController = require('../controllers/walletController');
const { validateWallet } = require('../validators/walletvalidation');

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

router.put('/:walletId', (req, res, next) => {
  // const { error } = validateWallet(req.body);
  // if (error) {
  //   return res.status(400).json({ error: error.details });
  // }
  walletController.updateWallet(req, res);
});

router.delete('/:walletId', walletController.deleteWallet);

module.exports = router;