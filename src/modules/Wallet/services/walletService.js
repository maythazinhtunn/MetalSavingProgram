const walletRepository = require('../repositories/walletRepository');
const TransactionService = require('../../Transactions/services/transactionService');
// const UserServices = require("../../User/services/userServices");

class WalletService {
  async createWallet(data) {

    try {
      return await walletRepository.createWallet(data);
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        console.error(`Wallet creation failed: Wallet ID must be unique`);
        throw new Error('Wallet creation failed due to duplicate Wallet_ID');
      } else {
        console.error("Wallet creation error:", error);
        throw error;  // Rethrow other errors
      }
    }
  }

  async getAllWallets(page, pageSize) {
    return await walletRepository.getAllWallets(page, pageSize);
  }

  async getAllWalletsForExcel(){
    return await walletRepository.getAllWalletsForExcel();
  }

  async getWalletById(walletId) {
    return await walletRepository.getWalletById(walletId);
  }

  async updateWallet(walletId, data) {
    return await walletRepository.updateWallet(walletId, data);
  }

  async deleteWallet(walletId) {
    return await walletRepository.deleteWallet(walletId);
  }

  async getPrimaryWallet() {
   return await walletRepository.getPrimaryWallet();
  }

  // Add funds to a wallet
  async addFundToWallet(walletId, amount) {
    if (amount <= 0) {
        throw new Error('Amount must be greater than zero.');
    }

    const wallet = await walletRepository.getWalletById(walletId);
    if (!wallet) {
        throw new Error('Wallet not found.');
    }

    const updatedBalance = wallet.balance + amount;
    return await walletRepository.updateWallet(walletId, { balance: updatedBalance });
  }

  async walletToWalletTransfer(fromWalletId, toWalletId, Unit, Balance) {
    if (Balance <= 0) {
        throw new Error('Amount must be greater than zero.');
    }

    const fromWallet = await walletRepository.getWalletById(fromWalletId);
    const toWallet = await walletRepository.getWalletById(toWalletId);

    if(fromWallet.GSC_ID === toWallet.GSC_ID){
      throw new Error('Cannot transfer to the same User wallet right now.');
    }

    if (!fromWallet || !toWallet) {
        throw new Error('One or both wallets not found.');
    }

    const validTypes = ["USD", "SGD", "MYR", "XAU", "XAG", "XPT"];
    if (!validTypes.includes(Unit)) {
        throw new Error(`Invalid asset type: ${Unit}`);
    }

    if (fromWallet['Unit'] !== toWallet['Unit']) {
        throw new Error(`Wallets must support the ${Unit} asset for transfer.`);
    }

    if (fromWallet['Balance'] < Balance) {
        throw new Error(`Insufficient ${Unit} balance in the source wallet.`);
    }

    const updatedFromBalance = +fromWallet['Balance'] - Balance;
    const updatedToBalance = +toWallet['Balance'] + +Balance;

    await walletRepository.updateWallet(fromWalletId, { Balance: updatedFromBalance, Updated_at: new Date() });
    await walletRepository.updateWallet(toWalletId, { Balance: updatedToBalance, Updated_at: new Date() });

    // await TransactionService.createTransactionForWtoW(fromWalletId, toWalletId, amount, type, 1, 2);

    return { fromWalletId, toWalletId, Unit, Balance };
}


  async createWalletForEachUser() {
    let users = await UserServices.getAllUsers();


    for (let user of users) {
      await this.createWallet({
        GSC_ID: user.Id,
        Wallet_Name: `${user.First_Name} ${user.Last_Name}'s Wallet`,
        USD: 0,
        SGD: 0,
        MYR: 0,
        XAU: 0,
        XAG: 0,
        XPT: 0,
        Open_Date: new Date(),
        Last_Updated: new Date(),
        Update_Admin_ID: null,
        Wallet_Status: 'Active',
        KYC_Status: 'Approved'  // Assuming all users are approved for KYC
      })
    }

    return users;

  }

  getWalletByUserId(userId) {
    return walletRepository.getWalletByUserId(userId);
  }


  generateWalletId() {
    const timestamp = Date.now().toString(36).slice(-6); // Shortened base36 timestamp
    const randomPart = Math.random().toString(36).slice(2, 8); // Random string (6 chars)

    return `WAL_${timestamp}${randomPart}`.slice(0, 19); // Ensure it's under 20 chars
  }

}

module.exports = new WalletService();