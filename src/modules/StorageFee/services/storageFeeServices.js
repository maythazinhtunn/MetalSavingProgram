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
}

module.exports = new StorageFeeConfigurationService();
