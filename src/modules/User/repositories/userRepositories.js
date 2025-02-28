const { OnBoarding_Users } = require('../../../models');

class UserRepository {
  async create(data) {
    try {
      let user = await OnBoarding_Users.create(data);
      return user;
    } catch(error) {
      console.log(error);
      throw new Error(error)
    }
  }

  async findById(id) {
    return await OnBoarding_Users.findByPk(id);
  }

  async findAll(page = 1, pageSize = 10) {
    if (page < 1 || pageSize < 1) {
      throw new Error('Page and pageSize must be positive integers.');
    }

    const offset = (page - 1) * pageSize;
    const limit = pageSize;

    const { count, rows } = await OnBoarding_Users.findAndCountAll({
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
          delete userData.Password;
          delete userData.Is_Locked;
          return userData;
        }),
    };
  }

  async update(id, data) {
    const user = await OnBoarding_Users.findByPk(id);
    if (user) {
      return await user.update(data);
    }
    return null;
  }

  async delete(id) {
    const user = await OnBoarding_Users.findByPk(id);
    if (user) {
      return await user.destroy();
    }
    return null;
  }

  async findByEmail(email) {
    return await OnBoarding_Users.findOne({ where: { "Email": email } });
  }

  async findByPhone(Phone) {
    return await OnBoarding_Users.findOne({ where: { Phone } });
  }
  
}

module.exports = new UserRepository();
