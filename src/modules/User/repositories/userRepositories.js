const { User } = require('../../../models');

class UserRepository {
  async create(data) {
    try {
      await User.create(data);

    } catch(error) {
      console.log(error);
      throw new Error(error)
    }
  }

  async findById(id) {
    return await User.findByPk(id);
  }

  async findAll() {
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
