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

  async createTransactionForWtoW(source_wallet, target_wallet, amount, type, from_user, to_user){
    const trade_id = await this.generateTradeId();

    //transaction for cr
    const transactionDataForCr = {
      Transaction_ID: this.genreateTranderId(),
      Trade_ID : trade_id,
      Timestamp: new Date(),
      User_ID: from_user,
      Wallet_ID: source_wallet,
      DR_CR: 'CR',
      Unit: type,
      Amount: amount,
      Ref: 'XAU/USD'
    }

    const transactionDataForDr = {
      Transaction_ID: this.genreateTranderId(),
      Trade_ID : trade_id,
      Timestamp: new Date(),
      User_ID: from_user,
      Wallet_ID: target_wallet,
      DR_CR: 'DR',
      Unit: type,
      Amount: amount,
      Ref: 'XAU/USD'
    }
    await this.createTransaction(transactionDataForCr);
    await this.createTransaction(transactionDataForDr);


    return true;
  }

  genreateTranderId () {
    return uuidv4();
  }

  async generateTradeId() {
    const latestTransaction = await transactionRepository.findLatest();
    const match = latestTransaction['Trade_ID'].match(/AUT_\d{2}_(\d+)/);
    let sequenceNumber = match ? parseInt(match[1], 10) + 1 : 1; 
    const year = new Date().getFullYear().toString().slice(-2);
    const formattedSequence = sequenceNumber.toString().padStart(7, '0');
    return `AUT_${year}_${formattedSequence}`;
  }
}

module.exports = new TransactionService();
