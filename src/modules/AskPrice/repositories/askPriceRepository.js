const { Ask_XAU_Price,Ask_XAG_Price,  Ask_XPT_Price } = require('../../../models');

class AskPriceRepository {
  getModel(metal) {
    switch (metal.toUpperCase()) {
      case 'XAU': return Ask_XAU_Price;
      case 'XAG': return Ask_XAG_Price;
      case 'XPT': return Ask_XPT_Price;
      default: throw new Error('Invalid metal type');
    }
  }

  async create(metal, data) {
    const model = this.getModel(metal);
    return await model.create(data);
  }

  async getAll(metal) {
    const model = this.getModel(metal);
    return await model.findAll();
  }

  async getOne(metal, id) {
    const model = this.getModel(metal);
    return await model.findByPk(id);
  }

  async getLatest(metal) {
    const model = this.getModel(metal);
    return await model.findOne({
        order: [['created_at', 'DESC']]
    });
  }

  async getLatestForAll() {
    const metals = ['XAU', 'XAG', 'XPT'];
    const latestPrices = {};

    for (const metal of metals) {
      const model = this.getModel(metal);
      latestPrices[metal] = await model.findOne({
        order: [['created_at', 'DESC']]
      });
    }

    return latestPrices;
  }
  
  async update(metal, id, data) {
    const model = this.getModel(metal);
    const askPrice = await model.findByPk(id);
    if (!askPrice) return null;
    return await askPrice.update(data);
  }

  async delete(metal, id) {
    const model = this.getModel(metal);
    const askPrice = await model.findByPk(id);
    if (!askPrice) return null;
    await askPrice.destroy();
    return askPrice;
  }
}

module.exports = new AskPriceRepository();
