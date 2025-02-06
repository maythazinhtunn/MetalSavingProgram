const transactionRepository = require("../repositories/transactionRepository");

class TransactionService {
  async createTransaction(data) {
    return await transactionRepository.create(data);
  }

  async getTransactionById(transactionId) {
    return await transactionRepository.findById(transactionId);
  }

  async getAllTransactions() {
    return await transactionRepository.findAll();
  }

  async updateTransaction(transactionId, data) {
    return await transactionRepository.update(transactionId, data);
  }

  async deleteTransaction(transactionId) {
    return await transactionRepository.delete(transactionId);
  }
}

module.exports = new TransactionService();
