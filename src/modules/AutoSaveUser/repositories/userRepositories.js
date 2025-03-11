const { Auto_Save_User } = require('../../../models');

class UserRepository {
  async create(data) {
    try {
      let user = await Auto_Save_User.create(data);
      return user;
    } catch(error) {
      console.log(error);
      throw new Error(error)
    }
  }

  async findById(id) {
    return await Auto_Save_User.findByPk(id);
  }

  async findAll(page = 1, pageSize = 10) {
    if (page < 1 || pageSize < 1) {
      throw new Error('Page and pageSize must be positive integers.');
    }

    const offset = (page - 1) * pageSize;
    const limit = pageSize;

    const { count, rows } = await Auto_Save_User.findAndCountAll({
        limit,
        offset,
    });

    return {
        totalUser: count,
        totalPages: Math.ceil(count / pageSize),
        currentPage: page,
        pageSize,
        user: rows.map((user) => {
          const userData = user.get({ plain: true });
          delete userData.password;
          delete userData.is_locked;
          return userData;
        }),
    };
  }

  async update(id, data) {
    const user = await Auto_Save_User.findByPk(id);
    if (user) {
      return await user.update(data);
    }
    return null;
  }

  async delete(id) {
    const user = await Auto_Save_User.findByPk(id);
    if (user) {
      return await user.destroy();
    }
    return null;
  }

  async findByEmail(email) {
    return await Auto_Save_User.findOne({ where: { "email": email } });
  }

  async findByPhone(Phone) {
    return await Auto_Save_User.findOne({ where: { Phone } });
  }
  
}

module.exports = new UserRepository();
