const { Storage_Fee_Configuration } = require('../../../models/');

class StorageFeeConfigurationRepository {
  async create(data) {
    return await Storage_Fee_Configuration.create(data);
  }

  async findAll(page = 1, pageSize = 10) {

    if (page < 1 || pageSize < 1) {
      throw new Error('Page and pageSize must be positive integers.');
    }

    const offset = (page - 1) * pageSize;
    const limit = pageSize;

    const { count, rows } = await Storage_Fee_Configuration.findAndCountAll({
        limit,
        offset,
    });

    return {
        totalWallets: count,
        totalPages: Math.ceil(count / pageSize),
        currentPage: page,
        pageSize,
        stroageFee: rows,
    };
  }

  async findByPk(walletId) { //need to find unit from wallet table
    return await Storage_Fee_Configuration.findOne({
      where: { wallet_id: walletId}, 
    });
  }

  async findOne(filters) {
    return await Storage_Fee_Configuration.findOne({
      where: filters, 
    });
}

  async update(filters, data) {
    const [updated] = await Storage_Fee_Configuration.update(data, {
      where: filters,
    });

    if (updated) {
      return await Storage_Fee_Configuration.findOne({ where: filters });
    }
    return null;
  }

  async delete(filters) {
    return await Storage_Fee_Configuration.destroy({
      where: filters ,
    });
  }
}

module.exports = new StorageFeeConfigurationRepository();