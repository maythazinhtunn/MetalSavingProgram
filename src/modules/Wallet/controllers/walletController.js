const walletService = require('../services/walletService');
const { validateTransferWallet } = require('../validators/walletvalidation');
const transactionService = require("../../Transactions/services/transactionService");
const authService = require('../../Auth/services/authService');
const { con } = require('../../LivePrice/liveprice');
const { number } = require('joi');

class WalletController {
  async createWallet(req, res) {
    try {
      const wallet = await walletService.createWallet(req.body);
      res.status(201).json(wallet);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async transferOwnWallet(req, res) {
    const { error } = await validateTransferWallet(req.body);
    if (error) {
      return res.status(400).json({ error: error.details });
    }

    try {
      const { source_wallet_id, destination_wallet_id, amount, gsc_id } = req.body;
      
      const source_wallet = await walletService.getWalletById(source_wallet_id);
      const destination_wallet = await walletService.getWalletById(destination_wallet_id);
    
      const walletToWalletResult = await walletService.walletToWalletTransfer( source_wallet_id, 
                                                                              destination_wallet_id, 
                                                                              source_wallet.unit, 
                                                                              amount);
      
      
      const transactionResult = await transactionService.createTransactionForWtoW(source_wallet_id, 
                                                        destination_wallet_id, 
                                                        source_wallet.unit, 
                                                        destination_wallet.unit,
                                                        amount,
                                                        gsc_id )
      
      res.status(200).json({data : { walletToWalletResult , transactionResult}})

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

  async addFundToWallet(req, res) {
    try {
      const addFundWallet = await walletService.addFundToWallet(req.params.walletId, req.body);
      if (addFundWallet) {
        res.status(200).json(addFundWallet);
      } else {
        res.status(404).json({ error: 'Wallet not found' });
      }
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async verifyAddFundOTP(req, res) {
    try {
      const { email, otp, source_wallet_id, destination_wallet_id, amount } = req.body;
      const source_wallet = await walletService.getWalletById(source_wallet_id);
      const destination_wallet = await walletService.getWalletById(destination_wallet_id);
      const Unit = source_wallet.unit;
      
      let walletToWalletResult = null; // 🔧 use let instead of const
      let transactionResult = null;
      const { message, user } = await walletService.verifyAddFundOTP(email, otp, source_wallet_id, destination_wallet_id);
  
      if (user && message === "OTP verified successfully") {
        walletToWalletResult = await walletService.walletToWalletTransfer(source_wallet_id, destination_wallet_id, Unit, amount);
        transactionResult = await transactionService.createTransactionForAddFundToW(
          source_wallet_id, 
          destination_wallet_id,
          amount,
          source_wallet.gsc_id,
          destination_wallet.gsc_id )
      }
  
      if (!user) {
        return res.status(400).json({ error: "Invalid OTP or user not found" });
      }
  
      res.status(200).json({ message, user, walletToWalletResult, transactionResult });
    } catch (err) {
      res.status(400).json({ error: err.message });
    }
  }
  
}

module.exports = new WalletController();