const ExchangeRateRepository = require('../repositories/ExchangeRateRepository');

class ExchangeRateService {
  // Get all exchange rates
  async getAllExchangeRates() {
    return await ExchangeRateRepository.getAllExchangeRates();
  }

  // Get an exchange rate by its ID
  async getExchangeRateById(id) {
    return await ExchangeRateRepository.getExchangeRateById(id);
  }

  // Create a new exchange rate
  async createExchangeRate(data) {
    return await ExchangeRateRepository.createExchangeRate(data);
  }

  // Update an exchange rate
  async updateExchangeRate(id, data) {
    return await ExchangeRateRepository.updateExchangeRate(id, data);
  }

  // Delete an exchange rate
  async deleteExchangeRate(id) {
    return await ExchangeRateRepository.deleteExchangeRate(id);
  }

  // method to get exchange rates by metal unit
  async getByAssetFromUnit(asset_from) {
    return await ExchangeRateRepository.getByAssetFromUnit(asset_from);
  }

  // method to get the latest exchange rates for all asset pairs
  async getLatestForAll() {
    return await ExchangeRateRepository.getLatestForAll();
  }

  async transformExchangeRates() {
    const result = {};
    const exchangeRates = await this.getLatestForAll();

    exchangeRates.forEach((rate) => {
        const { asset_from, asset_to, ask_price, bid_price, metal_unit, exchange_rate_id, updated_at } = rate; // Include price_id

        let key = `${asset_from}/${asset_to}`;

        const date = new Date(updated_at);
        const sgtDate = new Date(date.toLocaleString("en-US", { timeZone: "Asia/Singapore" }));

        // Pad with leading zeros
        const pad = (num) => String(num).padStart(2, '0');
        // Format as "YYYY-MM-DD HH:mm:ss"
        const formattedSGT = `${sgtDate.getFullYear()}-${pad(sgtDate.getMonth() + 1)}-${pad(sgtDate.getDate())} ` +
        `${pad(sgtDate.getHours())}:${pad(sgtDate.getMinutes())}:${pad(sgtDate.getSeconds())}`;
        
        // Store both ask_price and price_id
        result[key] = {
            exchange_rate_id: exchange_rate_id,
            bid_price: parseFloat(bid_price),
            ask_price: parseFloat(ask_price),
            metal_unit: metal_unit,
            updated_at: formattedSGT

        };
    });

    return result;
  }

}

module.exports = new ExchangeRateService();
