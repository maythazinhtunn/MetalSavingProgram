
const userServices = require('../../AutoSaveUser/services/userServices')

class AuthRepository {
    createUser = async (userData) => {
        return await userServices.createUser(userData);
    };

    findUserByEmail = async (email) => {
        return await userServices.findUserWithEmail(email);
    };

    findUserByPhone = async (phone) => {
        return await userServices.findUserWithPhone(phone);
    }
}

module.exports = new AuthRepository();