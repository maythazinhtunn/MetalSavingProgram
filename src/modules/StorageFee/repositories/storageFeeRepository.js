const { Storage_Fee_Configuration } = require('../../../models/');

class StorageFeeConfigurationRepository {
  async create(data) {
    return await Storage_Fee_Configuration.create(data);
  }

  async findAll() {
    return await Storage_Fee_Configuration.findAll({raw: true});
  }

  async findByPk(walletId, unit) {
    return await Storage_Fee_Configuration.findOne({
      where: { Wallet_ID: walletId, Unit: unit },
    });
  }

  async update(walletId, unit, data) {
    const [updated] = await Storage_Fee_Configuration.update(data, {
      where: { Wallet_ID: walletId, Unit: unit },
    });
    if (updated) {
      return await this.findByPk(walletId, unit);
    }
    return null;
  }

  async delete(walletId, unit) {
    return await Storage_Fee_Configuration.destroy({
      where: { Wallet_ID: walletId, Unit: unit },
    });
  }
}

module.exports = new StorageFeeConfigurationRepository();