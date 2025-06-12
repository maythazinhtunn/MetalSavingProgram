const { Wallet, Auto_Save_User } = require('../../../models');
const { con } = require('../../LivePrice/services/liveprice');
const { processBalance } = require('../../../utils/utils');
  const { Op } = require('sequelize'); // Make sure Op is imported
class WalletRepository {
  async createWallet(data) {
    const finalBalance = processBalance(data.unit, data.balance);
    data.balance = finalBalance;

    return await Wallet.create(data);
  }

  async getAllWalletsForExcel(){
    return await Wallet.findAll({raw: true, order: [["wallet_id", "ASC"]],});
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
            model: Auto_Save_User, // Replace with the actual model name
            attributes: ['gsc_id', 'username'], // Select relevant fields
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

  async getWalletById(wallet_id) {
    return await Wallet.findByPk(wallet_id, { raw:  true });
  }

  async updateWallet(walletId, data) {
    if (!data || Object.keys(data).length === 0) {
      throw new Error("No data provided for update.");
    }
  
    const wallet = await Wallet.findOne({ where: { wallet_id: walletId } });
  
    if (!wallet) {
      throw new Error("Wallet not found.");
    }
  
    // 👇 Check if unit and balance exist in the incoming data
    if (data.balance !== undefined) {
      const finalBalance = processBalance(wallet.unit, data.balance);
      data.balance = finalBalance;
    }
  
    await wallet.update(data);
    return wallet;
  }

  // async getPrimaryWallet(walletName){
  //   return await Wallet.findOne({ where: { Wallet_Name: walletName , GSC_ID: 'IND_00000000001'}, raw: true });
  // }

  

  async getPrimaryWallet(walletName) {
    try {
      // Get one admin or superadmin user's gsc_id
      const adminUser = await Auto_Save_User.findOne({
        attributes: ['gsc_id'],
        where: {
          role: { [Op.in]: ['admin', 'superadmin'] },
          gsc_id: 'IND_00000000001'
        },
        raw: true
      });
  
      console.log("Primary User", adminUser);
      if (!adminUser) {
        return null; // No admin/superadmin user found
      }
  
      // Find a wallet that matches the walletName and belongs to the admin/superadmin user
      const wallet = await Wallet.findOne({
        where: {
          wallet_name: walletName,
          gsc_id: adminUser.gsc_id
        },
        raw: true
      });
  
      return wallet;
    } catch (error) {
      console.error('Error fetching primary wallet for an admin/superadmin user:', error);
      throw error;
    }
  }
  
  async findUserByWalletId(walletId) {
    try {
      // Step 1: Find wallet by walletId
      const wallet = await Wallet.findOne({
        where: { wallet_id: walletId },
        raw: true
      });
  
      if (!wallet) {
        throw new Error('Wallet not found.');
      }
  
      // Step 2: Find Auto_Save_User by gsc_id from wallet
      const user = await Auto_Save_User.findOne({
        where: { gsc_id: wallet.gsc_id },
        raw: true
      });
  
      if (!user) {
        throw new Error('User not found.');
      }
  
      // Step 3: Return user
      return user;
  
    } catch (error) {
      console.error('Error in findUserByWalletId:', error);
      throw error;
    }
  }
  
  async getWalletByUserId(userId, filters = {}) {
    // Construct the query conditions
    const query = { gsc_id: userId, ...filters };
    const result = await Wallet.findAll({ where: query });
    return result;
  }

  async getOneWalletByUserId(userId, filters = {}) {
    // Construct the query conditions
    const query = { gsc_id: userId, ...filters };
    const result = await Wallet.findOne({ where: query });
    return result;
  }

  async deleteWallet(walletId) {
    return await Wallet.destroy({
      where: { wallet_id: walletId },
    });
  }
}

module.exports = new WalletRepository();