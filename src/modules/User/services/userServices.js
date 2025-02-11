const userRepository = require('../repositories/userRepositories');

const WalletService = require('../../Wallet/services/walletService');

const bcrypt = require('bcrypt')

class UserService {
  async createUser(data) {

    const saltRounds = 10; // Number of salt rounds for bcrypt
    const hashedPassword = await bcrypt.hash(data.Password, saltRounds);

    const userData = {
      ...data,
      'Password': hashedPassword,
      "OTP": null,
      "OTP_Expires_At": null,
      "Password_Reset_Token": null,
      "Password_Reset_Expires": null, 
      "Email_Verified_At": null,
      "Phone_Verified_At": null, 
      "Two_Factor_Enabled": false,
      "Role": "user",
      "Status": "pending",
      "Is_Locked": false,
      "Last_Login_At": null,
      "Failed_Login_Attempts": 0 
    };

    let user = await userRepository.create(userData);
    return user;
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
