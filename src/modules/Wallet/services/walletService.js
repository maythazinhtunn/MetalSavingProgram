const walletRepository = require('../repositories/walletRepository');

class WalletService {
  async createWallet(data) {
    return await walletRepository.createWallet(data);
  }

  async getAllWallets() {
    return await walletRepository.getAllWallets();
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
}

module.exports = new WalletService();