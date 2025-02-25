const { Wallet, OnBoarding_Users } = require('../../../models');

class WalletRepository {
  async createWallet(data) {
      return await Wallet.create(data);
  }

  async getAllWalletsForExcel(){
    return await Wallet.findAll({raw: true, order: [["Wallet_ID", "ASC"]],});
  }

  async getAllWallets(page = 1, pageSize = 10) {
    if (page < 1 || pageSize < 1) {
      throw new Error('Page and pageSize must be positive integers.');
    }

    const offset = (page - 1) * pageSize;
    const limit = pageSize;

    const { count, rows } = await Wallet.findAndCountAll({
        limit,
        offset,
        include: [
        {
            model: OnBoarding_Users, // Replace with the actual model name
            attributes: ['GSC_ID', 'Username'], // Select relevant fields
        },
    ],
    });

    return {
        totalWallets: count,
        totalPages: Math.ceil(count / pageSize),
        currentPage: page,
        pageSize,
        wallets: rows,
    };
  }

  async getWalletById(walletId) {
    return await Wallet.findByPk(walletId, { raw:  true });
  }

  async updateWallet(walletId, data) {
    const wallet = await Wallet.findOne({ where: { Wallet_ID: walletId } });

    if (!wallet) {
      throw new Error("Wallet not found.") 
    }

    await wallet.update(data);
    return wallet;
  }

  async getPrimaryWallet(){
    return await Wallet.findOne({ where: { Wallet_Name: "Primary Wallet 1" }, raw: true });
  }

  async getWalletByUserId(userId){
    return await Wallet.findAll( {where : { GSC_ID: userId }, raw: true });
  }

  async deleteWallet(walletId) {
    return await Wallet.destroy({
      where: { Wallet_ID: walletId },
    });
  }
}

module.exports = new WalletRepository();