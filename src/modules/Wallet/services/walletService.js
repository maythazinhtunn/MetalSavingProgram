const walletRepository = require('../repositories/walletRepository');
const TransactionService = require('../../Transactions/services/transactionService');

class WalletService {
  async createWallet(data) {
    return await walletRepository.createWallet(data);
  }

  async getAllWallets(page, pageSize) {
    return await walletRepository.getAllWallets(page, pageSize);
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

  async walletToWalletTransfer(fromWalletId, toWalletId, amount, type) {
    if (amount <= 0) {
        throw new Error('Amount must be greater than zero.');
    }

    const fromWallet = await walletRepository.getWalletById(fromWalletId);
    const toWallet = await walletRepository.getWalletById(toWalletId);

    if (!fromWallet || !toWallet) {
        throw new Error('One or both wallets not found.');
    }

    const validTypes = ["USD", "SGD", "MYR", "XAU", "XPT"];
    if (!validTypes.includes(type)) {
        throw new Error(`Invalid asset type: ${type}`);
    }

    if (fromWallet[type] === undefined || toWallet[type] === undefined) {
        throw new Error(`Wallets must support the ${type} asset for transfer.`);
    }

    if (fromWallet[type] < amount) {
        throw new Error(`Insufficient ${type} balance in the source wallet.`);
    }

    const updatedFromBalance = +fromWallet[type] - amount;
    const updatedToBalance = +toWallet[type] + amount;

    await walletRepository.updateWallet(fromWalletId, { [type]: updatedFromBalance, Last_Updated: new Date() });
    await walletRepository.updateWallet(toWalletId, { [type]: updatedToBalance, Last_Updated: new Date() });

    await TransactionService.createTransactionForWtoW(fromWalletId, toWalletId, amount, type, 1, 2);

    return { fromWalletId, toWalletId, amount, type };
}

}

module.exports = new WalletService();