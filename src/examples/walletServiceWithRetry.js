const walletRepository = require('../modules/Wallet/repositories/walletRepository');
const DatabaseUtils = require('../utils/database');

/**
 * Example service showing how to use DatabaseUtils.executeWithRetry
 * to handle connection timeouts in database operations
 */
class WalletServiceWithRetry {
  
  /**
   * Example: Get wallet by ID with retry logic
   * @param {string} walletId 
   * @returns {Promise<Object>}
   */
  async getWalletById(walletId) {
    return await DatabaseUtils.executeWithRetry(async () => {
      console.log(`🔍 Attempting to fetch wallet: ${walletId}`);
      return await walletRepository.getWalletById(walletId);
    }, 3, 1000); // 3 retries, starting with 1 second delay
  }

  /**
   * Example: Create wallet with retry logic
   * @param {Object} data 
   * @returns {Promise<Object>}
   */
  async createWallet(data) {
    return await DatabaseUtils.executeWithRetry(async () => {
      console.log(`🔨 Attempting to create wallet for user: ${data.gsc_id}`);
      
      // Create wallet
      const wallet = await walletRepository.createWallet(data);
      
      // Additional logic here (storage fee creation, etc.)
      // ... existing logic from your original service
      
      return wallet;
    }, 3, 1000);
  }

  /**
   * Example: Complex operation with transaction and retry
   * @param {string} fromWalletId 
   * @param {string} toWalletId 
   * @param {string} unit 
   * @param {number} amount 
   * @returns {Promise<Object>}
   */
  async walletToWalletTransfer(fromWalletId, toWalletId, unit, amount) {
    return await DatabaseUtils.executeWithRetry(async () => {
      console.log(`💸 Attempting transfer: ${amount} ${unit} from ${fromWalletId} to ${toWalletId}`);
      
      if (amount <= 0) {
        throw new Error('Amount must be greater than zero.');
      }

      // Get wallets
      const fromWallet = await walletRepository.getWalletById(fromWalletId);
      const toWallet = await walletRepository.getWalletById(toWalletId);

      if (!fromWallet || !toWallet) {
        throw new Error('One or both wallets not found.');
      }

      // Validation logic
      const validTypes = ["USD", "SGD", "MYR", "XAU", "XAG", "XPT"];
      if (!validTypes.includes(unit)) {
        throw new Error(`Invalid asset type: ${unit}`);
      }

      if (fromWallet.unit !== toWallet.unit) {
        throw new Error(`Wallets must support the ${unit} asset for transfer.`);
      }

      if (fromWallet.balance < amount) {
        throw new Error(`Insufficient ${unit} balance in the source wallet.`);
      }

      // Calculate new balances
      const fromWalletBalance = parseFloat(fromWallet.balance);
      const toWalletBalance = parseFloat(toWallet.balance);
      const updatedFromBalance = fromWalletBalance - parseFloat(amount);
      const updatedToBalance = toWalletBalance + parseFloat(amount);

      // Update balances (these will be wrapped in the retry logic)
      await walletRepository.updateWallet(fromWalletId, { 
        balance: updatedFromBalance, 
        updated_at: new Date() 
      });
      
      await walletRepository.updateWallet(toWalletId, { 
        balance: updatedToBalance, 
        updated_at: new Date() 
      });

      return { fromWalletId, toWalletId, unit, amount };
    }, 5, 2000); // 5 retries for critical operations, starting with 2 second delay
  }

  /**
   * Example: Health check with database operation
   * @returns {Promise<Object>}
   */
  async healthCheck() {
    try {
      // Check if database is healthy
      const isHealthy = await DatabaseUtils.isHealthy();
      
      // Get pool status
      const poolStatus = DatabaseUtils.getPoolStatus();
      
      // Try a simple query with retry
      const walletCount = await DatabaseUtils.executeWithRetry(async () => {
        const result = await walletRepository.getAllWallets(1, 1);
        return result.totalCount || 0;
      }, 2, 500);

      return {
        database: {
          healthy: isHealthy,
          pool: poolStatus,
          totalWallets: walletCount
        },
        timestamp: new Date().toISOString()
      };
    } catch (error) {
      return {
        database: {
          healthy: false,
          error: error.message
        },
        timestamp: new Date().toISOString()
      };
    }
  }
}

module.exports = new WalletServiceWithRetry();

// Usage examples:

/*
// In your controller or route handler:
try {
  const wallet = await WalletServiceWithRetry.getWalletById('WAL_123456');
  res.json(wallet);
} catch (error) {
  if (error.name.includes('ConnectionTimeout')) {
    res.status(503).json({ error: 'Database temporarily unavailable' });
  } else {
    res.status(500).json({ error: error.message });
  }
}

// For transfers:
try {
  const result = await WalletServiceWithRetry.walletToWalletTransfer(
    'WAL_FROM123', 
    'WAL_TO456', 
    'USD', 
    100.50
  );
  res.json({ success: true, transfer: result });
} catch (error) {
  // Handle specific errors
  res.status(400).json({ error: error.message });
}

// Health check endpoint:
app.get('/health/database', async (req, res) => {
  const health = await WalletServiceWithRetry.healthCheck();
  const statusCode = health.database.healthy ? 200 : 503;
  res.status(statusCode).json(health);
});
*/ 