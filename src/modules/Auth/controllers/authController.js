const { date } = require('joi');
const authService = require('../services/authService');
const { sequelize } = require('../../../models');
class AuthController {

    register = async (req, res) => {
        const { username, email, password, phone_number, first_name } = req.body;
        // Validate required fields
        if (!username || !email || !password || !phone_number || !first_name) {
            return res.status(400).json({ error: 'All fields are required.' });
        }
    
        try {
            const response = await authService.registerUser(req.body);
            res.status(201).json(response);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
        };
        
    verifyOTP = async (req, res) => {
        const transaction = await sequelize.transaction(); // Start a transaction
        try {
            const { email, otp } = req.body;
            const { message, user } = await authService.verifyOTP(email, otp);

            if (!user) {
                await transaction.rollback(); // Rollback transaction if user is not found
                return res.status(400).json({ error: "Invalid OTP or user not found" });
            }

            // Call AuthService to create wallets for the user
            const wallets = await authService.createWalletsForUser(user.gsc_id, transaction);

            await transaction.commit(); // Commit transaction after wallet creation
            res.status(200).json({ message });
        } catch (err) {
            await transaction.rollback(); // Rollback transaction on error
            res.status(400).json({ error: err.message });
        }
    };

    resendOTP = async (req, res) => {
        try {
            const { email } = req.body;
            const response = await authService.resendOTP(email);
            res.status(200).json(response);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    };

    login = async (req, res) => {
        try {
            const { email, password } = req.body;
            const { message, userId, userRole } = await authService.loginUser(email, password);
            res.status(200).json({ message , userId  , userRole});
        } catch (err) {
            res.status(401).json({ error: err.message });
        }
    };

    loginAdmin = async (req, res) => {
        try {
            const { email, password } = req.body;
            const { message, userId, userRole } = await authService.loginAdmin(email, password);
            res.status(200).json({ message , userId  , userRole});
        } catch (err) {
            res.status(401).json({ error: err.message });
        }
    };
    
    verifyLogInOTP = async (req, res) => {
        try {
            const { email, otp } = req.body;
            const { message, token , user } = await authService.verifyLogInOTP(email, otp);
    
            if (!user) {
                return res.status(400).json({ error: "Invalid OTP or user not found" });
            }  
            res.status(200).json({ message , token, user });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    };
    verifyAdminAccOTP = async (req, res) => {
        try {
            const { email, otp } = req.body;
            const { message, user } = await authService.verifyAdminAccOTP(email, otp);
    
            if (!user) {
                return res.status(400).json({ error: "Invalid OTP or user not found" });
            }  
            res.status(200).json({ message , user });
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }
}

module.exports = new AuthController; 