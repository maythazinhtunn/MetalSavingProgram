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
    const exchangeRates = await this.getLatestForAll()
    exchangeRates.forEach((rate) => {
      const { asset_from, asset_to, ask_price, metal_unit } = rate;
  
      // Construct the key based on asset_from and asset_to
      let key;
      if (metal_unit) {
        key = `${asset_from}${asset_to}.GSW`; // Append .GSW for metal units
      } else {
        key = `${asset_from}${asset_to}.GS`; // Append .GS for non-metal units
      }
  
      // Add the key-value pair to the result object using ask_price
      result[key] = parseFloat(ask_price);
    });
    
    console.log("Result", JSON.stringify(result))
    return result;
  }
}

module.exports = new ExchangeRateService();
