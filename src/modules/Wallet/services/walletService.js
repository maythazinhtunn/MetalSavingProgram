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

  async getPrimaryWallet(walletName) {
   return await walletRepository.getPrimaryWallet(walletName);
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


    // if(fromWallet.gsc_id === toWallet.gsc_id){
    //   throw new Error('Cannot transfer to the same User wallet right now.');
    // }

    if (!fromWallet || !toWallet) {
        throw new Error('One or both wallets not found.');
    }

    const validTypes = ["USD", "SGD", "MYR", "XAU", "XAG", "XPT"];
    if (!validTypes.includes(Unit)) {
        throw new Error(`Invalid asset type: ${Unit}`);
    }

    if (fromWallet['unit'] !== toWallet['unit']) {
        throw new Error(`Wallets must support the ${Unit} asset for transfer.`);
    }

    if (fromWallet['balance'] < Balance) {
        throw new Error(`Insufficient ${Unit} balance in the source wallet.`);
    }
    const fromWalletBalance = parseFloat(fromWallet['balance']); // Ensure correct case
    const toWalletBalance = parseFloat(toWallet['balance']); // Ensure correct case
    
    const updatedFromBalance = fromWalletBalance - parseFloat(Balance);
    const updatedToBalance = toWalletBalance + parseFloat(Balance);


    await walletRepository.updateWallet(fromWalletId, { balance: updatedFromBalance, updated_at: new Date() });
    await walletRepository.updateWallet(toWalletId, { balance: updatedToBalance, updated_at: new Date() });

    // await TransactionService.createTransactionForWtoW(fromWalletId, toWalletId, amount, type, 1, 2);

    return { fromWalletId, toWalletId, Unit, Balance };
}


  async createWalletForEachUser() {
    let users = await UserServices.getAllUsers();


    for (let user of users) {
      await this.createWallet({
        gsc_id: user.gsc_id,
        wallet_name: `${user.first_Name} ${user.last_Name}'s Wallet`,
        unit: 0,
        balance: 0,
        created_at: new Date(),
        updated_at: new Date(),
        update_admin_id: null,
        wallet_status: 'Active',
        kyc_status: 'Approved'  // Assuming all users are approved for KYC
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