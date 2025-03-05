const { date } = require('joi');
const authService = require('../services/authService');
const walletService = require('../../Wallet/services/walletService')
class AuthController {

    register = async (req, res) => {
        try {
            const response = await authService.registerUser(req.body);
            res.status(201).json(response);
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    };
    
    verifyOTP = async (req, res) => {
        try {
            const { email, otp } = req.body;
            const { message, token, user } = await authService.verifyOTP(email, otp);
            if (!user) {
                await transaction.rollback(); // Rollback the transaction if user is not found
                return res.status(400).json({ error: "Invalid OTP or user not found" });
            }
            const date = new Date();

            const walletData = {
                GSC_ID: user.GSC_ID,
                Wallet_Name: "USD_Wallet",
                Unit: "USD",
                Balance: 0.00,
                Created_at: date,
                Updated_at: date,
                Update_Admin_ID: null,
                Wallet_Status: "inactive",
                KYC_Status: "pending"
            };

            const wallet1 = await walletService.createWallet(walletData);
            

            res.status(200).json({ message, token, user, wallet });
            } catch (err) {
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
            const token = await authService.loginUser(email, password);
            res.status(200).json({ message: 'Login successful', token });
        } catch (err) {
            res.status(401).json({ error: err.message });
        }
    };

}

module.exports = new AuthController; 