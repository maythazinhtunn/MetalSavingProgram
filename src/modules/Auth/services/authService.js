const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authRepository = require('../repositories/authRepository')



class AuthService {
    registerUser = async (userData = {}) => {
        const user = await authRepository.createUser(userData);

        if(!user.GSC_ID) {
            throw new Error("Register failed") 
        }

        const token = jwt.sign({ userId: user.GSC_ID }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return {token, user};
    };

    loginUser = async (email, password) => {
        const user = await authRepository.findUserByEmail(email)
        
        if (!user) throw new Error('User not found');

        const isPasswordValid = await bcrypt.compare(password, user.Password);
        if (!isPasswordValid) throw new Error('Invalid password');

        const token = jwt.sign({ userId: user.GSC_ID }, process.env.JWT_SECRET, { expiresIn: '1h' });
        return token;
    };

}

module.exports = new AuthService(); 