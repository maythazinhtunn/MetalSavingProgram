const { Wallet } = require('../../../models');

class WalletRepository {
  async createWallet(data) {
    return await Wallet.create(data);
  }

  async getAllWallets() {
    return await Wallet.findAll();
  }

  async getWalletById(walletId) {
    return await Wallet.findByPk(walletId);
  }

  async updateWallet(walletId, data) {
    const [updated] = await Wallet.update(data, {
      where: { Wallet_ID: walletId },
    });
    if (updated) {
      return await this.getWalletById(walletId);
    }
    return null;
  }

  async deleteWallet(walletId) {
    return await Wallet.destroy({
      where: { Wallet_ID: walletId },
    });
  }
}

module.exports = new WalletRepository();