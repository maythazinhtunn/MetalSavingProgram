const { TradeConfiguration } = require('../../../models'); // Adjust path as needed

class TradeConfigurationRepository {
  async getAll() {
    return await TradeConfiguration.findAll();
  }

  async create(data) {
    return await TradeConfiguration.create(data);
  }

  async update(id, data) {
    const config = await TradeConfiguration.findByPk(id);
    if (!config) throw new Error('Configuration not found');
    return await config.update(data);
  }

  async delete(id) {
    const config = await TradeConfiguration.findByPk(id);
    if (!config) throw new Error('Configuration not found');
    return await config.destroy();
  }

  async getFiltered(filters) {
    const where = {};
    if (filters.category) where.category = filters.category;
    if (filters.action) where.action = filters.action;
    if (filters.metal) where.metal = filters.metal;
    if (filters.currency) where.currency = filters.currency;

    // return await TradeConfiguration.findAll({ where });
    return await TradeConfiguration.findOne({
      where,
      order: [['updated_at', 'DESC']]
    });
  }

}

module.exports = new TradeConfigurationRepository();
