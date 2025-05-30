const transactionRepository = require("../repositories/transactionRepository");
const { v4: uuidv4 } = require('uuid');
const tradeIdService = require("../../Transactions/services/tradeIdService")
const path = require('path');
const fs = require('fs');
const { Json } = require("sequelize/lib/utils");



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

  async createTransactionForAutoSave(
    wallet_id, 
    user_id, 
    target_unit, 
    amount, 
    source_unit, 
    DR_CR,
    auto_save_id) {
    let tradeId = await tradeIdService.getTradeID("AUT");  // Get trade ID from tradeIdService

    const transactionData = {
      transaction_id: this.genTransactionID(),
      trade_id: tradeId,
      timestamp: new Date(),
      gsc_id: user_id,
      wallet_id: wallet_id,
      dr_cr: DR_CR,
      amount: amount,
      // ref: `${target_unit}/${source_unit}`,
      ref: auto_save_id,

    };

    await this.createTransaction(transactionData);
    return true;
  }

  async createTransactionForRev(wallet_id, user_id, amount, dr_cr, trade_id) {
    try {
      let tradeId = await tradeIdService.getTradeID("REV");  // Get trade ID from tradeIdService
  
      const transactionData = {
        transaction_id: this.genTransactionID(),
        trade_id: tradeId,
        timestamp: new Date(),
        gsc_id: user_id,
        wallet_id: wallet_id,
        dr_cr: dr_cr,
        amount: amount,
        ref: `REV_${trade_id}`,
      };
  
      // Create the transaction
      const result = await this.createTransaction(transactionData);
  
      if (result) {
        return { success: true, message: "Transaction reverted successfully" };
      } else {
        return { success: false, message: "Failed to revert transaction" };
      }
    } catch (error) {
      console.error("Error reverting transaction:", error);
      return { success: false, message: `Error: ${error.message}` };
    }
  }
  

  async createTransactionForStorageFee(wallet_id, user_id, target_unit, amount, source_unit, DR_CR) {
    let tradeId = await tradeIdService.getTradeID("STR");  // Get STR trade ID

    const transactionData = {
      transaction_id: this.genTransactionID(),
      trade_id: tradeId,
      timestamp: new Date(),
      gsc_id: user_id,
      wallet_id: wallet_id,
      dr_cr: DR_CR,
      amount: amount,
      ref: `${target_unit}/${source_unit}`,
    };

    await this.createTransaction(transactionData);
    return true;
  }

  async createTransactionForWtoW(source_wallet_id, target_wallet_id, source_unit,target_unit, amount, user_id){
    let tradeId = await tradeIdService.getTradeID("WTW");  // Get WTW trade ID

    //transaction for cr
    const transactionDataForCr = {
      transaction_id: this.genTransactionID(),
      trade_id : tradeId,
      timestamp: new Date(),
      gsc_id: user_id,
      wallet_id: source_wallet_id,
      dr_cr: 'CR',
      amount: amount,
      ref: `${target_unit}/${source_unit}`
    }

    const transactionDataForDr = {
      transaction_id: this.genTransactionID(),
      trade_id : tradeId,
      timestamp: new Date(),
      gsc_id: user_id,
      wallet_id: target_wallet_id,
      dr_cr: 'DR',
      amount: amount,
      ref: `${target_unit}/${source_unit}`
    }

    await Promise.all([
      this.createTransaction(transactionDataForCr),
      this.createTransaction(transactionDataForDr)
    ]);

    await tradeIdService.updateTradeID("WTW");
    return true;
  }

  async createTransactionForAddFundToW(source_wallet_id, target_wallet_id, amount, source_user_id, destination_user_id){
    let tradeId = await tradeIdService.getTradeID("WTW");  // Get WTW trade ID
    //transaction for cr
    const transactionDataForCr = {
      transaction_id: this.genTransactionID(),
      trade_id : tradeId,
      timestamp: new Date(),
      gsc_id: source_user_id,
      wallet_id: source_wallet_id,
      dr_cr: 'CR',
      amount: amount,
      ref: 'AddFundToWallet'
    }

    const transactionDataForDr = {
      transaction_id: this.genTransactionID(),
      trade_id : tradeId,
      timestamp: new Date(),
      gsc_id: destination_user_id,
      wallet_id: target_wallet_id,
      dr_cr: 'DR',
      amount: amount,
      ref: 'AddFundToWallet'
    }

    await Promise.all([
      this.createTransaction(transactionDataForCr),
      this.createTransaction(transactionDataForDr)
    ]);

    await tradeIdService.updateTradeID("WTW");
    return true;
  }

  genTransactionID () {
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

  // calculate_total_amount(data) {
  //   const totals = {};

  //   data.forEach(item => {
  //       const { unit, amount } = item;

  //       const amountNumber = parseFloat(amount);

  //       if (totals[unit]) {
  //           totals[unit] += amountNumber;
  //       } else {
  //           totals[unit] = amountNumber;
  //       }
  //   });

  //   for (const unit in totals) {
  //     totals[unit] = parseFloat(totals[unit].toFixed(5));
  //   }

  //   return totals;
  // }

  async calculate_total_amount(data) {
    const totals = { CR: {}, DR: {} };

    const walletService = require('../../Wallet/services/walletService'); 
    for (const item of data) {
        const { wallet_id, dr_cr, amount } = item;
        const amountNumber = parseFloat(amount);
        // Fetch the unit from the Wallet table
        const wallet = await walletService.getWalletById(wallet_id);
        
        console.log(JSON.stringify(wallet, null, 2));
        if (!wallet || !wallet.unit) {
            console.warn(`No wallet unit found for Wallet_ID: ${wallet_id}`);
            continue;
        }

        const unit = wallet.unit; // Get the unit

        if (dr_cr === 'CR') {
            totals.CR[unit] = (totals.CR[unit] || 0) + amountNumber;
        } else if (dr_cr === 'DR') {
            totals.DR[unit] = (totals.DR[unit] || 0) + amountNumber;
        }
    }

    // Round to 5 decimal places
    for (const type in totals) {
        for (const unit in totals[type]) {
            totals[type][unit] = parseFloat(totals[type][unit].toFixed(5));
        }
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

  async getTradeID(type="AUT") {
      if (type == "AUT"){
        const traderIdPath = path.join(__dirname, 'traderid.txt');
        const traderId = fs.readFileSync(traderIdPath, 'utf8').trim();
        return traderId;
      }
      if (type == "STR"){
        const traderIdPath = path.join(__dirname, 'strtraderid.txt');
        const traderId = fs.readFileSync(traderIdPath, 'utf8').trim();
        return traderId;
      }
    return
  }

  async getFilteredTransactions(filters, pagination) {
    // Validate and transform filters
    const validatedFilters = this.validateFilters(filters);
    const validatedPagination = this.validatePagination(pagination);

    return await transactionRepository.findWithFilters(
      validatedFilters,
      validatedPagination
    );
  }

  validateFilters(filters) {
    const validated = {};
    
    // Validate each possible filter
    if (filters.transactionId) validated.transactionId = filters.transactionId;
    if (filters.tradeId) validated.tradeId = filters.tradeId;
    if (filters.gscId) validated.gscId = filters.gscId;
    if (filters.walletId) validated.walletId = filters.walletId;
    if (filters.drCr) validated.drCr = filters.drCr;
    
    // Validate numeric fields
    if (filters.amountMin && !isNaN(filters.amountMin)) {
      validated.amountMin = parseFloat(filters.amountMin);
    }
    if (filters.amountMax && !isNaN(filters.amountMax)) {
      validated.amountMax = parseFloat(filters.amountMax);
    }
    
    if (filters.ref) validated.ref = filters.ref;
    
    // Validate dates
    if (filters.dateFrom && !isNaN(new Date(filters.dateFrom))) {
      validated.dateFrom = filters.dateFrom;
    }
    if (filters.dateTo && !isNaN(new Date(filters.dateTo))) {
      validated.dateTo = filters.dateTo;
    }
    
    return validated;
  }

  validatePagination(pagination) {
    const page = Math.max(1, parseInt(pagination.page) || 1);
    const pageSize = Math.min(100, Math.max(1, parseInt(pagination.pageSize) || 10));
    
    return { page, pageSize };
  }
}

module.exports = new TransactionService();
