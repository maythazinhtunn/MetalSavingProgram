const { ExchangeRate10am, sequelize } = require('../../../models');
const { Op, Sequelize } = require('sequelize');

class ExchangeRateRepository {
  // Get all exchange rates
  async getAllExchangeRates() {
    return await ExchangeRate10am.findAll();
  }

  // Get an exchange rate by its ID
  async getExchangeRateById(id) {
    return await ExchangeRate10am.findByPk(id);
  }

  // Create a new exchange rate
  async createExchangeRate(data) {
    return await ExchangeRate10am.create(data);
  }

  // Update an exchange rate
  async updateExchangeRate(id, data) {
    const rate = await ExchangeRate10am.findByPk(id);
    if (rate) {
      return await rate.update(data);
    }
    return null;
  }

  // Delete an exchange rate
  async deleteExchangeRate(id) {
    const rate = await ExchangeRate10am.findByPk(id);
    if (rate) {
      await rate.destroy(); // Ensure destroy is awaited
      return true;
    }
    return false;
  }

  // Method to get exchange rates by metal unit
  async getByAssetFromUnit(asset_from) {
    return await ExchangeRate10am.findAll({
      where: { asset_from }
    });
  }

  // Method to get the latest exchange rates for each asset pair (asset_from, asset_to)
  async getLatestForAll() {
    return await ExchangeRate10am.findAll({
      attributes: [
        'asset_from',
        'asset_to',
        'bid_price',
        'ask_price',
        'metal_unit',
        'admin_id',
        'created_at',
        'updated_at'
      ],
      where: sequelize.literal(`(asset_from, asset_to, created_at) IN (
        SELECT asset_from, asset_to, MAX(created_at)
        FROM live_exchange_rates
        GROUP BY asset_from, asset_to
      )`),
      order: [['created_at', 'DESC']] // Order by the latest created_at
    });
  }
}

module.exports = new ExchangeRateRepository();
