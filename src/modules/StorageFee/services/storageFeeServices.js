const storageFeeConfigurationRepository = require('../repositories/storageFeeRepository');
const AutoSaveProcessor = require('../../AutoSave/services/AutoSave');
const AutoSaveType = require('../../AutoSave/services/AutoSaveType');

class StorageFeeConfigurationService {
  async createStorageFees(data) {
    return await storageFeeConfigurationRepository.create(data);
  }

  async getAllStorageFees(page, pageSize) {
    return await storageFeeConfigurationRepository.findAll(page, pageSize);
  }

  async getStorageFee(filters) {
    return await storageFeeConfigurationRepository.findOne(filters);
  }

  async updateStorageFee(filters, data) {
    return await storageFeeConfigurationRepository.update(filters, data);
}

  async deleteStorageFee(filters) {
    return await storageFeeConfigurationRepository.delete(filters);
  }

  async collectStorageFees(data) {
    try {
      new AutoSaveProcessor(AutoSaveProcessor.createStrategy(AutoSaveType.STORAGE_COLLECT)).process(data);;
      return true;
  
    } catch (error) {
      throw new Error(`Error collection Storage fees from metal wallet: ${error.message}`);
    }
  };

  async executeStorageFees(data) {
    try {
      new AutoSaveProcessor(AutoSaveProcessor.createStrategy(AutoSaveType.STORAGE_EXECUTE)).process(data);;
      return true;
  
    } catch (error) {
      throw new Error(`Error collection Storage fees from metal wallet: ${error.message}`);
    }
  };

  async revertStorageFee(wallet_id, storageFees) {
    try {
      let results = [];
  
      // Fetch the wallet's storage fee config from the DB
      const storageFeeConfig = await storageFeeConfigurationRepository.findOne({ wallet_id });
  
      if (!storageFeeConfig) {
        throw new Error(`No storage fee config found for wallet_id: ${wallet_id}`);
      }
  
      // Clone existing values so we can mutate and update
      const updatedStorageCache = [...storageFeeConfig.storage_cache];
      let updatedTotalDue = parseFloat(storageFeeConfig.total_fees_due);
  
      for (const inputFee of storageFees) {
        const index = updatedStorageCache.findIndex(cache =>
          cache.exchange_rate_id === inputFee.exchange_rate_id &&
          cache.exchange_rate_price === inputFee.exchange_rate_price &&
          cache.storage_fee === inputFee.storage_fee &&
          cache.date === inputFee.date
        );
        console.log("Index", index)
  
        if (index !== -1) {
          const removed = updatedStorageCache.splice(index, 1)[0];
          updatedTotalDue -= parseFloat(removed.storage_fee);
  
          results.push({
            wallet_id,
            reverted_fee: removed.storage_fee,
            new_total_due: updatedTotalDue.toFixed(5),
          });
        }
      }
  
      // Save updated data to DB
      await storageFeeConfigurationRepository.update(
        { wallet_id },
        {
          storage_cache: updatedStorageCache,
          total_fees_due: updatedTotalDue.toFixed(5),
        }
      );
  
      return results;
  
    } catch (error) {
      throw new Error(`Error reverting StorageFee: ${error.message}`);
    }
  }
  
  
}

module.exports = new StorageFeeConfigurationService();
