const { Transaction } = require('../../../models');
const { Op } = require("sequelize"); 
class TransactionRepository {
  async create(transactionData) {
    return await Transaction.create(transactionData);
  }

  async findById(transactionId) {
    return await Transaction.findByPk(transactionId);
  }

  async findByTradeId(Trade_ID){
    return await Transaction.findAll({ where : { trade_id : Trade_ID } , raw : true});
  }

  async findAllTransactionForExcel(){
    return await Transaction.findAll({ raw: true });
  }

  async findTransactionWithUserId(User_ID){
    return await Transaction.findAll({ where: {
      gsc_id : User_ID
    },  raw: true, order: [["created_at", "DESC"]] });
  }


  async findWithFilters(filters = {}, pagination = {}) {
    const { page = 1, pageSize = 10 } = pagination;
    const offset = (page - 1) * pageSize;

    const {
      transactionId,
      tradeId,
      gscId,
      walletId,
      drCr,
      amountMin,
      amountMax,
      ref,
      dateFrom,
      dateTo
    } = filters;

    const where = {};

    if (transactionId) {
      where.transaction_id = transactionId;
    }

    if (tradeId) {
      where.trade_id = { [Op.like]: `%${tradeId}%` };
    }

    
    if (gscId) {
      where.gsc_id = gscId;
    }

    if (walletId) {
      where.wallet_id = walletId;
    }

    if (drCr) {
      where.dr_cr = drCr;
    }

    if (amountMin || amountMax) {
      where.amount = {};
      if (amountMin) where.amount[Op.gte] = amountMin;
      if (amountMax) where.amount[Op.lte] = amountMax;
    }

    if (ref) {
      where.ref = { [Op.like]: `%${ref}%` };
    }

    if (dateFrom || dateTo) {
      where.timestamp = {};
      if (dateFrom) where.timestamp[Op.gte] = new Date(dateFrom);
      if (dateTo) where.timestamp[Op.lte] = new Date(dateTo);
    }

    const { count, rows } = await Transaction.findAndCountAll({
      where,
      order: [["timestamp", "DESC"]],
      limit: parseInt(pageSize),
      offset: parseInt(offset),
      raw: true
    });

    return {
      data: rows,
      pagination: {
        total: count,
        totalPages: Math.ceil(count / pageSize),
        currentPage: parseInt(page),
        pageSize: parseInt(pageSize)
      }
    };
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

  async getTransactionByTradeId(Trade_ID) {
    return await Transaction.findAll({ where: { trade_id: Trade_ID } });
  }

  async update(transactionId, updatedData) {
    return await Transaction.update(updatedData, { where: { transaction_id: transactionId } });
  }

  async delete(transactionId) {
    return await Transaction.destroy({ where: { transaction_id: transactionId } });
  }

  async getTransactionByWalletIdAndUserId(walletId, userId) {
    return await Transaction.findAll({ where: { gsc_id: userId, wallet_id: walletId } });
  }

  async findLatestTradeID(type = "AUT") {
    return await Transaction.findOne({
      where: {
        trade_id: { [Op.like]: `${type}_%` }, // Finds the latest AUT or STR trade ID
      },
      order: [["trade_id", "DESC"]],
      attributes: ["trade_id"],
    });
  }

  async findLatest(){
    return await Transaction.findOne({
      order: [["created_at", "DESC"]],
    });
  }
}

module.exports = new TransactionRepository();
