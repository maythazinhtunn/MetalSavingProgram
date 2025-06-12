const walletRepository = require('../repositories/walletRepository');
const TransactionService = require('../../Transactions/services/transactionService');
const storageFeeServices = require('../../StorageFee/services/storageFeeServices')
const userService = require('../../AutoSaveUser/services/userServices'); 
const authRepository = require('../../Auth/repositories/authRepository')
const { con } = require('../../LivePrice/services/liveprice');
const { sendOTP } = require('../../Auth/services/nodeMailer');

class WalletService {
  async createWallet(data) {
    try {
      // Create wallet
      const wallet = await walletRepository.createWallet(data);

      // Check if storage fee is needed
      if (data.unit === "XAU" || data.unit === "XAG" || data.unit === "XPT") {
        // Retrieve the USD wallet for this user
        console.log(data)
        console.log("WalletService",data.gsc_id)
        const source_wallet = await this.getOneWalletByUserId(data.gsc_id, { wallet_name: "USD_Wallet" });

        if (!source_wallet) {
          throw new Error(`Source wallet (USD_Wallet) not found for user ${data.gsc_id}`);
        }

        // Prepare data for storage fee creation
        const storageFeeData = {
          wallet_id: wallet.wallet_id,
          source_wallet_id: source_wallet.wallet_id,
          rate: 0.025
        };

        // Create the storage fee configuration
        const storage_fee = await storageFeeServices.createStorageFees(storageFeeData);
        console.log("Storage Fee Created:", storage_fee);
      }

      return wallet; // Return created wallet
    } catch (error) {
      if (error.name === 'SequelizeUniqueConstraintError') {
        console.error(`Wallet creation failed: Wallet ID must be unique`);
        throw new Error('Wallet creation failed due to duplicate Wallet_ID');
      } else {
        console.error("Wallet creation error:", error);
        throw error;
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
    console.log("walletID", walletId)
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
  async addFundToWallet(walletId, data) {

    if (data.amount <= 0) {
        throw new Error('Amount must be greater than zero.');
      }

      // 1. Find source user
      const source_user = await walletRepository.findUserByWalletId(walletId)

      const userRole = source_user.role; // safe access

      console.log('User Role:', userRole);

      if (!(userRole === "admin" || userRole === "superadmin")) {
        console.log('User Role in scope:', userRole);
        throw new Error("Source wallet must be admin's wallet.");
    }

      // 2. Find source wallet
      const source_wallet = await walletRepository.getWalletById(walletId)

      if (!source_wallet) {
        throw new Error('Source Wallet not found.');
      }

      // 3. Find destination wallet
      const destination_wallet = await walletRepository.getWalletById(data.destination_wallet_id)

      if (!destination_wallet) {
        throw new Error('Destination Wallet not found.');
      }

      // Check wallet unit
      if (source_wallet.unit !== destination_wallet.unit){
        throw new Error('Wallet unit must be same.');
      }
      // 4. Generate OTP
      const otp = Math.floor(1000 + Math.random() * 9000).toString();
      
      await userService.updateUser(source_user.gsc_id, {
        otp,
        otp_expires_at: Date.now() + 5 * 60 * 1000 // 5 minutes from now
      });

      // 5. Send OTP via email
      await sendOTP(source_user.email, otp);


      // 6. Return everything back
      return {
        message: "OTP sent successfully. Please verify to proceed.",
        source_wallet,
        destination_wallet,
        amount: data.amount,
        source_user: {
          gsc_id: source_user.gsc_id,
          username: source_user.username,
          email: source_user.email,
          role: source_user.role
        }
    }
  }

  async verifyAddFundOTP (email, otp) {
          const user = await authRepository.findUserByEmail(email);
          if (!user) throw new Error("User not found");
      
          if (!user.otp || user.otp_expires_at < new Date()) {
              throw new Error("OTP has expired or is invalid");
          }
      
          if (user.otp !== otp) {
              throw new Error("Invalid OTP");
          }
          user.otp = null;
          user.otp_expires_at = null;
          await user.save();
      
          return { message: "OTP verified successfully", user };
      };
  
  async walletToWalletTransfer(fromWalletId, toWalletId, Unit, Balance) {
    if (Balance <= 0) {
        // throw new Error('Amount must be greater than zero.');
        console.log("Amount must be greater than zero.")
        return 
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
  async getOneWalletByUserId(userId, filters = {}) {
    console.log("filters received in walletService:", filters);

    const wallet = await walletRepository.getOneWalletByUserId(userId, filters);

    console.log("walletService response:", wallet);
    return wallet;
  }


  async getWalletByUserId(userId, filters = {}) {
    console.log("filters received in walletService:", filters);

    const wallet = await walletRepository.getWalletByUserId(userId, filters);

    console.log("walletService response:", wallet);
    return wallet;
  }

  generateWalletId() {
    const timestamp = Date.now().toString(36).slice(-6); // Shortened base36 timestamp
    const randomPart = Math.random().toString(36).slice(2, 8); // Random string (6 chars)

    return `WAL_${timestamp}${randomPart}`.slice(0, 19); // Ensure it's under 20 chars
  }

}

module.exports = new WalletService();