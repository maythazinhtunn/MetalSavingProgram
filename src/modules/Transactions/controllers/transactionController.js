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

  async getTransactionByWalletandUser(req, res) {
    try {
      const result = {};
      const {walletId, userId} = req.params;
      let values = await transactionService.getTransactionByWalletAndUser(walletId, userId);
      values.forEach(({ Unit, DR_CR, Amount }) => {
          if (!result[Unit]) {
              result[Unit] = { CR: 0, DR: 0 };
          }
          result[Unit][DR_CR] += parseFloat(Amount);
      });

      res.json(result);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

}

module.exports = new TransactionController();
