const transactionRepository = require("../repositories/transactionRepository");
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const fs = require('fs');

class TransactionService {
  async createTransaction(data) {
    return await transactionRepository.create(data);
  }

  async getTransactionById(transactionId) {
    return await transactionRepository.findById(transactionId);
  }

  async getTransactionByTradeId(TradeId){
    return await transactionRepository.findByTradeId(TradeId);
  }

  async getAllTransactionsForExcel() {
    return await transactionRepository.findAllTransactionForExcel();
  }

  async getAllTransactions(page, pageSize) {
    return await transactionRepository.findAll(page, pageSize);
  }

  async getTransactionByUserId(userId) {
    return await transactionRepository.findTransactionWithUserId(userId);
  }

  async updateTransaction(transactionId, data) {
    return await transactionRepository.update(transactionId, data);
  }

  async deleteTransaction(transactionId) {
    return await transactionRepository.delete(transactionId);
  }

  async getTransactionByWalletAndUser(walletId, userId) {
    return await transactionRepository.getTransactionByWalletIdAndUserId(walletId, userId);
  }

  async createTransactionForAutoSave(wallet_id, user_id, type, amount, currency, DR_CR){
    let tradeId = await this.getTradeID();
    const transactionData = {
      Transaction_ID: this.genreateTranderId(),
      Trade_ID : tradeId,
      Timestamp: new Date(),
      User_ID: user_id,
      Wallet_ID: wallet_id,
      DR_CR: DR_CR,
      Unit: type,
      Amount: amount,
      Ref: `${type}/${currency}`
    }

    await this.createTransaction(transactionData);

    return true;
  }


  async createTransactionForWtoW(source_wallet, target_wallet, amount, type, from_user, to_user){
    const trade_id = await this.getTradeID();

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

    await Promise.all([
      this.createTransaction(transactionDataForCr),
      this.createTransaction(transactionDataForDr)
    ]);

    await this.updateTradeID();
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

  calculate_total_amount(data) {
    const totals = {};

    data.forEach(item => {
        const { Unit, Amount } = item;

        const amountNumber = parseFloat(Amount);

        if (totals[Unit]) {
            totals[Unit] += amountNumber;
        } else {
            totals[Unit] = amountNumber;
        }
    });

    for (const unit in totals) {
      totals[unit] = parseFloat(totals[unit].toFixed(5));
    }

    return totals;
  }


  async updateTradeID(){
      let traderId = await this.getTradeID();
      const match = traderId.match(/AUT_\d{2}_(\d+)/);
      if (!match) {
        throw new Error('Invalid Trade_ID format in traderid.txt');
      }

      const sequenceNumber = parseInt(match[1], 10) + 1;
      const year = new Date().getFullYear().toString().slice(-2); // Get last 2 digits of the year
      const formattedSequence = sequenceNumber.toString().padStart(7, '0'); // Pad with leading zeros

      const newTradeId = `AUT_${year}_${formattedSequence}`;
      const traderIdPath = path.join(__dirname, 'traderid.txt');
      fs.writeFileSync(traderIdPath, newTradeId);

      return newTradeId;
  }

  async getTradeID() {
      const traderIdPath = path.join(__dirname, 'traderid.txt');
      const traderId = fs.readFileSync(traderIdPath, 'utf8').trim();
      return traderId;
  }
}

module.exports = new TransactionService();
