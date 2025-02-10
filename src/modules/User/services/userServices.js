const userRepository = require('../repositories/userRepositories');
const bcrypt = require('bcrypt')

class UserService {
  async createUser(data) {

    const saltRounds = 10; // Number of salt rounds for bcrypt
    const hashedPassword = await bcrypt.hash(data.Password, saltRounds);

    const userData = {
      ...data,
      'Password': hashedPassword
    };

    return await userRepository.create(userData);
  }

  async getUserById(id) {
    return await userRepository.findById(id);
  }

  async getAllUsers() {
    return await userRepository.findAll();
  }

  async updateUser(id, data) {
    return await userRepository.update(id, data);
  }

  async deleteUser(id) {
    return await userRepository.delete(id);
  }
}

module.exports = new UserService();
