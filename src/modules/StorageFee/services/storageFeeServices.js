const storageFeeConfigurationRepository = require('../repositories/storageFeeRepository');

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
}

module.exports = new StorageFeeConfigurationService();
