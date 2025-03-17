const storageFeeConfigurationRepository = require('../repositories/storageFeeRepository');
const AutoSaveProcessor = require('../../AutoSave/services/AutoSave');
const AutoSaveType = require('../../AutoSave/services/AutoSaveType');

class StorageFeeConfigurationService {
  async createStorageFeeConfiguration(data) {
    return await storageFeeConfigurationRepository.create(data);
  }

  async getAllStorageFeeConfigurations(page, pageSize) {
    return await storageFeeConfigurationRepository.findAll(page, pageSize);
  }

  async getStorageFeeConfigurationById(walletId, unit) {
    return await storageFeeConfigurationRepository.findByPk(walletId, unit);
  }

  async updateStorageFeeConfiguration(walletId, unit, data) {
    return await storageFeeConfigurationRepository.update(walletId, unit, data);
  }

  async deleteStorageFeeConfiguration(walletId, unit) {
    return await storageFeeConfigurationRepository.delete(walletId, unit);
  }

  async collectStorageFeesConfiguration(data) {
    try {
      console.log("SF",AutoSaveType.STORAGEFEE)
      new AutoSaveProcessor(AutoSaveProcessor.createStrategy(AutoSaveType.STORAGEFEE)).process(data);;
      return true;
  
    } catch (error) {
      throw new Error(`Error collection Storage fees from metal wallet: ${error.message}`);
    }
  };
}

module.exports = new StorageFeeConfigurationService();
