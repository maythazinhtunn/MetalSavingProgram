const { raw } = require('body-parser');
const askPriceRepository = require('../repositories/askPriceRepository');

class AskPriceService {
  async create(metal, data) {
    return await askPriceRepository.create(metal, data);
  }

  async getAll(metal) {
    return await askPriceRepository.getAll(metal);
  }

  async getOne(metal, id) {
    return await askPriceRepository.getOne(metal, id);
  }

  async getLatest(metal) {
    return await askPriceRepository.getLatest(metal);
  }

  async getLatestForAll() {
    return await askPriceRepository.getLatestForAll();
  }

  async update(metal, id, data) {
    return await askPriceRepository.update(metal, id, data);
  }

  async delete(metal, id) {
    return await askPriceRepository.delete(metal, id);
  }

  async transformPriceData() {
    const rawData = await this.getLatestForAll()
    console.log(rawData)
    console.log(typeof(rawData))
    if (!rawData) {
        console.error("Raw price data is missing!");
        return null;
    }

    return {
        "USDSGD.GS": 1.331645,  // Assuming a fixed conversion rate 
        "XAGUSD.GSW": parseFloat(rawData.XAG.usd),
        "XAGSGD.GSW": parseFloat(rawData.XAG.sgd),
        "XAUUSD.GSW": parseFloat(rawData.XAU.usd),
        "XAUSGD.GSW": parseFloat(rawData.XAU.sgd),
        "XPTUSD.GSW": parseFloat(rawData.XPT.usd),
        "XPTSGD.GSW": parseFloat(rawData.XPT.sgd),
        "time": rawData.XAU.created_at
        // "time": moment().format("YYYY-MM-DD HH:mm:ss") // Current timestamp
    };
}

}

module.exports = new AskPriceService();
