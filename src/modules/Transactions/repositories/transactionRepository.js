const { Transaction } = require('../../../models');

class TransactionRepository {
  async create(transactionData) {
    return await Transaction.create(transactionData);
  }

  async findById(transactionId) {
    return await Transaction.findByPk(transactionId);
  }

  async findByTradeId(Trade_ID){
    return await Transaction.findAll({ where : { Trade_ID } , raw : true});
  }

  async findAllTransactionForExcel(){
    return await Transaction.findAll({ raw: true });
  }

  async findTransactionWithUserId(user_id){
    return await Transaction.findAll({ where: {
      User_ID: user_id
    },  raw: true, order: [["createdAt", "DESC"]] });
  }

  async findAll(page = 1, pageSize = 10) {
    if (page < 1 || pageSize < 1) {
      throw new Error('Page and pageSize must be positive integers.');
    }

    const offset = (page - 1) * pageSize;
    const limit = pageSize;

    const { count, rows } = await Transaction.findAndCountAll({
        limit,
        offset,
    });

    return {
        totalTransaction: count,
        totalPages: Math.ceil(count / pageSize),
        currentPage: page,
        pageSize,
        transactions: rows,
    };
  }

  async getTransactionByTradeId(tradeId) {
    return await Transaction.findAll({ where: { Trade_ID: tradeId } });
  }

  async update(transactionId, updatedData) {
    return await Transaction.update(updatedData, { where: { Transaction_ID: transactionId } });
  }

  async delete(transactionId) {
    return await Transaction.destroy({ where: { Transaction_ID: transactionId } });
  }

  async getTransactionByWalletIdAndUserId(walletId, userId) {
    return await Transaction.findAll({ where: { User_ID: userId, Wallet_ID: walletId } });
  }

  async findLatest(){
    return await Transaction.findOne({
      order: [["createdAt", "DESC"]],
    });
  }
}

module.exports = new TransactionRepository();
