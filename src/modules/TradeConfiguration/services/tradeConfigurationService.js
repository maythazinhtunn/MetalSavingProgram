const tradeConfigurationRepository = require('../repositories/tradeConfigurationRepository');

class TradeConfigurationService {
  async getAllConfigurations() {
    return await tradeConfigurationRepository.getAll();
  }

  async createConfiguration(data) {
    const { category, action, metal, currency, value } = data;

    if (!category || !action || !metal || !currency || value === undefined) {
      throw new Error('All fields are required');
    }

    return await tradeConfigurationRepository.create({
      category,
      action,
      metal,
      currency,
      value
    });
  }

  async updateConfiguration(id, data) {
    return await tradeConfigurationRepository.update(id, data);
  }

  async deleteConfiguration(id) {
    return await tradeConfigurationRepository.delete(id);
  }

  async getFilteredConfigurations(filters) {
    return await tradeConfigurationRepository.getFiltered(filters);
  }
  
}

module.exports = new TradeConfigurationService();
