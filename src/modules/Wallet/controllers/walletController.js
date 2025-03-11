const walletService = require('../services/walletService');
const { validateTransferWallet } = require('../validators/walletvalidation');

class WalletController {
  async createWallet(req, res) {
    try {
      const wallet = await walletService.createWallet(req.body);
      res.status(201).json(wallet);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async transferWallet(req, res) {
    const { error } = await validateTransferWallet(req.body);
    if (error) {
      return res.status(400).json({ error: error.details });
    }

    try {
      const { source_wallet_id, destination_wallet_id, unit, balance } = req.body;
      const transferResult = await walletService.walletToWalletTransfer( source_wallet_id, destination_wallet_id, unit, balance);
      res.status(400).json({data : { soruce: source_wallet_id, destination: destination_wallet_id, unit: unit, Balance: balance}})

    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async createWalletUser(req, res) {
    try {
      const wallets = await walletService.createWalletForEachUser();
      res.status(200).json(wallets);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getAllWallets(req, res) {
    try {
      const {page, pageSize} = req.query;
      const wallets = await walletService.getAllWallets(page, pageSize);
      res.status(200).json(wallets);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getWalletById(req, res) {
    try {
      const wallet = await walletService.getWalletById(req.params.walletId);
      if (wallet) {
        res.status(200).json(wallet);
      } else {
        res.status(404).json({ error: 'Wallet not found' });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async updateWallet(req, res) {
    try {
      const updatedWallet = await walletService.updateWallet(req.params.walletId, req.body);
      if (updatedWallet) {
        res.status(200).json(updatedWallet);
      } else {
        res.status(404).json({ error: 'Wallet not found' });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async deleteWallet(req, res) {
    try {
      const deleted = await walletService.deleteWallet(req.params.walletId);
      if (deleted) {
        res.status(204).send();
      } else {
        res.status(404).json({ error: 'Wallet not found' });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getWalletByUser(req, res) {
    try {
      let userId = req.params.userId;
      const wallets = await walletService.getWalletByUserId(userId);
      res.status(200).json({result: true, data : wallets});
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
}

module.exports = new WalletController();