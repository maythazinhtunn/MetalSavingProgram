const { ExchangeRate10am, sequelize } = require('../../../models');
const { Op, Sequelize } = require('sequelize');
const { processBalance } = require('../../../utils/utils');

class ExchangeRateRepository {
  // Get all exchange rates
  async getAllExchangeRates() {
    return await ExchangeRate10am.findAll();
  }

  // Get an exchange rate by its ID
  async getExchangeRateById(exchange_rate_id) {
    return await ExchangeRate10am.findByPk(exchange_rate_id);
  }

  // Create a new exchange rate
  async createExchangeRate(data) {
    // if (data.asset_from === "USD" || data.asset_to === "SGD") {
    //   const finalBalanceBid = processBalance(data.asset_from, data.bid_price);
    //   data.bid_price = finalBalanceBid;
    //   const finalBalanceAsk = processBalance(data.asset_from, data.ask_price);
    //   data.ask_price = finalBalanceAsk;
    // }
    return await ExchangeRate10am.create(data);
  }

  // Update an exchange rate
  async updateExchangeRate(exchange_rate_id, data) {
    const rate = await ExchangeRate10am.findByPk(exchange_rate_id);
    
    if (rate) {
      return await rate.update(data);
    }
    return null;
  }

  // Delete an exchange rate
  async deleteExchangeRate(exchange_rate_id) {
    const rate = await ExchangeRate10am.findByPk(exchange_rate_id);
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
        'exchange_rate_id',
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
        FROM exchange_rates_10am
        GROUP BY asset_from, asset_to
      )`),
      order: [['created_at', 'DESC']] // Order by the latest created_at
    });
  }
}

module.exports = new ExchangeRateRepository();
