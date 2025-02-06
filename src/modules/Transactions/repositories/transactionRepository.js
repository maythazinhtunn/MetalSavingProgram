const { Transaction } = require('../../../models');

class TransactionRepository {
  async create(transactionData) {
    return await Transaction.create(transactionData);
  }

  async findById(transactionId) {
    return await Transaction.findByPk(transactionId);
  }

  async findAll() {
    return await Transaction.findAll();
  }

  async update(transactionId, updatedData) {
    return await Transaction.update(updatedData, { where: { Transaction_ID: transactionId } });
  }

  async delete(transactionId) {
    return await Transaction.destroy({ where: { Transaction_ID: transactionId } });
  }
}

module.exports = new TransactionRepository();
