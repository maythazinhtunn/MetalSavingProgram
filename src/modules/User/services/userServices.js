const userRepository = require('../repositories/userRepositories');

const bcrypt = require('bcrypt')

class UserService {
  async createUser(data) {

    const saltRounds = 10; // Number of salt rounds for bcrypt
    const hashedPassword = await bcrypt.hash(data.password, saltRounds);

    // Generate OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    
    // const userData = {
    //   ...data,
    //   'Password': hashedPassword,
    //   "OTP": otp,
    //   "OTP_Expires_At": Date.now() + 5 * 60 * 1000,
    //   "Password_Reset_Token": null,
    //   "Password_Reset_Expires": null, 
    //   "Email_Verified_At": null,
    //   "Phone_Verified_At": null, 
    //   "Two_Factor_Enabled": false,
    //   "Role": "user",
    //   "Status": "pending",
    //   "Is_Locked": false,
    //   "Last_Login_At": null,
    //   "Failed_Login_Attempts": 0 
    // };

    const userData = {
      "Username": data.username,
      "Email": data.email,
      "Phone_Number": data.phone_number,
      "First_Name": data.frist_name,
      "Last_Name": data.last_name,
      "Password": hashedPassword,
      "OTP": otp,
      "OTP_Expires_At": Date.now() + 5 * 60 * 1000,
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

  async userLogin(data) {
    // Find user by email
    const email = data.Email
    const password = data.Password
    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new Error('User not found');
    }

    // Compare passwords
    const isPasswordValid = await bcrypt.compare(password, user.Password);
    if (!isPasswordValid) {
      throw new Error('Invalid password');
    }

    // Generate JWT token
    // const token = jwt.sign(
    //   { userId: user.id, email: user.email },
    //   process.env.JWT_SECRET, // Use a secret key from environment variables
    //   { expiresIn: '1h' } // Token expiration time
    // );

    return {message : "Login Successful"};
  }
  
  async getUserById(id) {
    return await userRepository.findById(id);
  }

  async getAllUsers() {
    return await userRepository.findAll();
  }

  async findUserWithEmail(email){
    return await userRepository.findByEmail(email)
  }

  async findUserWithPhone(phone) {
    return await userRepository.findUserWithPhone(phone)
  }

  async updateUser(id, data) {
    return await userRepository.update(id, data);
  }

  async deleteUser(id) {
    return await userRepository.delete(id);
  }
}

module.exports = new UserService();
