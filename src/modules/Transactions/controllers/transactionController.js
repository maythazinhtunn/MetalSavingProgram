const transactionService = require("../services/transactionService");

class TransactionController {
  async create(req, res) {
    try {
      const transaction = await transactionService.createTransaction(req.body);
      res.status(201).json(transaction);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getById(req, res) {
    try {
      const transaction = await transactionService.getTransactionById(req.params.id);
      if (!transaction) return res.status(404).json({ error: "Transaction not found" });
      res.json(transaction);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getAll(req, res) {
    try {
      const { page, pageSize } = req.query;
      const transactions = await transactionService.getAllTransactions(page, pageSize);
      res.json(transactions);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getTransactionByUserId(req, res) {
    try {
      const user_id = req.params.user_id;
      if (!user_id) return res.status(400).json({ error: "User ID is required" });
      const transactions = await transactionService.getTransactionByUserId(user_id);
      res.json(transactions);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getFilteredTransactions(req, res) {
    try {
      const { 
        walletId, 
        gscId, 
        status, 
        dateFrom, 
        dateTo,
        page = 1,
        pageSize = 10
      } = req.query;

      const results = await transactionService.getFilteredTransactions(
        { walletId, gscId, status, dateFrom, dateTo },
        { page, pageSize }
      );

      res.status(200).json(results);
    } catch (error) {
      res.status(500).json({ 
        success: false,
        message: error.message 
      });
    }
  }


  async update(req, res) {
    try {
      await transactionService.updateTransaction(req.params.id, req.body);
      res.json({ message: "Transaction updated successfully" });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async delete(req, res) {
    try {
      await transactionService.deleteTransaction(req.params.id);
      res.json({ message: "Transaction deleted successfully" });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getFilteredTransactions(req, res) {
    try {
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
        dateTo,
        page,
        pageSize
      } = req.query;

      const results = await transactionService.getFilteredTransactions(
        {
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
        },
        { page, pageSize }
      );

      res.status(200).json({
        success: true,
        data: results.data,
        pagination: results.pagination
      });
    } catch (error) {
      res.status(500).json({ 
        success: false,
        message: error.message 
      });
    }
  }

}

module.exports = new TransactionController();
