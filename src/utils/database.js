const { sequelize } = require('../models');

class DatabaseUtils {
  /**
   * Check if database connection is healthy
   * @returns {Promise<boolean>}
   */
  static async isHealthy() {
    try {
      await sequelize.authenticate();
      return true;
    } catch (error) {
      console.error('Database health check failed:', error);
      return false;
    }
  }

  /**
   * Get connection pool status
   * @returns {Object}
   */
  static getPoolStatus() {
    const pool = sequelize.connectionManager.pool;
    return {
      size: pool.size,
      available: pool.available,
      using: pool.using,
      waiting: pool.waiting
    };
  }

  /**
   * Force close all connections and reconnect
   * @returns {Promise<void>}
   */
  static async reconnect() {
    try {
      console.log('🔄 Reconnecting to database...');
      await sequelize.close();
      await sequelize.authenticate();
      console.log('✅ Database reconnection successful');
    } catch (error) {
      console.error('❌ Database reconnection failed:', error);
      throw error;
    }
  }

  /**
   * Execute a query with retry logic
   * @param {Function} queryFunction - Function that returns a promise
   * @param {number} maxRetries - Maximum number of retries
   * @param {number} delay - Delay between retries in ms
   * @returns {Promise<any>}
   */
  static async executeWithRetry(queryFunction, maxRetries = 3, delay = 1000) {
    let lastError;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        return await queryFunction();
      } catch (error) {
        lastError = error;
        
        // Check if error is connection-related
        const isConnectionError = [
          'ConnectionError',
          'ConnectionRefusedError',
          'ConnectionTimedOutError',
          'TimeoutError',
          'SequelizeConnectionError',
          'SequelizeConnectionRefusedError',
          'SequelizeHostNotFoundError',
          'SequelizeHostNotReachableError',
          'SequelizeInvalidConnectionError',
          'SequelizeConnectionTimedOutError'
        ].some(errorType => error.name.includes(errorType));

        if (!isConnectionError || attempt === maxRetries) {
          throw error;
        }

        console.warn(`⚠️  Query attempt ${attempt} failed, retrying in ${delay}ms...`, error.message);
        await new Promise(resolve => setTimeout(resolve, delay));
        
        // Exponential backoff
        delay *= 2;
      }
    }
    
    throw lastError;
  }

  /**
   * Start connection monitoring
   */
  static startMonitoring(intervalMs = 30000) {
    console.log(`🔍 Starting database connection monitoring (interval: ${intervalMs}ms)`);
    
    setInterval(async () => {
      try {
        const isHealthy = await this.isHealthy();
        const poolStatus = this.getPoolStatus();
        
        if (!isHealthy) {
          console.error('❌ Database connection is unhealthy');
        }
        
        // Log if pool is getting full
        if (poolStatus.using / poolStatus.size > 0.8) {
          console.warn('⚠️  Database connection pool is getting full:', poolStatus);
        }
        
        // Debug logging (enable only when needed)
        if (process.env.DB_DEBUG === 'true') {
          console.log('📊 Database pool status:', poolStatus);
        }
      } catch (error) {
        console.error('❌ Database monitoring error:', error);
      }
    }, intervalMs);
  }

  /**
   * Gracefully close all database connections
   */
  static async gracefulShutdown() {
    try {
      console.log('🔄 Gracefully shutting down database connections...');
      await sequelize.close();
      console.log('✅ Database connections closed successfully');
    } catch (error) {
      console.error('❌ Error during database shutdown:', error);
      throw error;
    }
  }
}

module.exports = DatabaseUtils; 