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

  async update(metal, id, data) {
    return await askPriceRepository.update(metal, id, data);
  }

  async delete(metal, id) {
    return await askPriceRepository.delete(metal, id);
  }
}

module.exports = new AskPriceService();
