const transactionRepository = require("../repositories/transactionRepository");
const { v4: uuidv4 } = require('uuid');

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

  genreateTranderId () {
    return uuidv4();
  }

  async generateTradeId() {
    const latestTransaction = await transactionRepository.findLatest();
    const match = latestTransaction.tradeId.match(/AUT_\d{2}_(\d+)/);
    const sequenceNumber = match ? parseInt(match[1], 10) : 0
    const year = new Date().getFullYear().toString().slice(-2);
    const formattedSequence = sequenceNumber.toString().padStart(7, '0');
    return `AUT_${year}_${formattedSequence}`;
  }
}

module.exports = new TransactionService();
