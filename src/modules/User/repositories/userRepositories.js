const { User } = require('../../../models');

class UserRepository {
  async create(data) {
    try {
      let user = await User.create(data);
      return user;
    } catch(error) {
      console.log(error);
      throw new Error(error)
    }
  }

  async findById(id) {
    return await User.findByPk(id);
  }

  async findAll(page = 1, pageSize = 10) {
    if (page < 1 || pageSize < 1) {
      throw new Error('Page and pageSize must be positive integers.');
    }

    const offset = (page - 1) * pageSize;
    const limit = pageSize;

    const { count, rows } = await User.findAndCountAll({
        limit,
        offset,
    });

    return {
        totalUser: count,
        totalPages: Math.ceil(count / pageSize),
        currentPage: page,
        pageSize,
        user: rows,
    };
    return await User.findAll();
  }

  async update(id, data) {
    const user = await User.findByPk(id);
    if (user) {
      return await user.update(data);
    }
    return null;
  }

  async delete(id) {
    const user = await User.findByPk(id);
    if (user) {
      return await user.destroy();
    }
    return null;
  }
}

module.exports = new UserRepository();
