const { date } = require('joi');
const authService = require('../services/authService');
const { sequelize } = require('../../../models');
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
    // verifyOTP = async (req, res) => {
    //     const transaction = await sequelize.transaction(); // Start a transaction
    //     try {
    //         const { email, otp } = req.body;
    //         const { message, user } = await authService.verifyOTP(email, otp);
    
    //         if (!user) {
    //             await transaction.rollback(); // Rollback transaction if user is not found
    //             return res.status(400).json({ error: "Invalid OTP or user not found" });
    //         }  
            
            
    //         // Wallet configurations
    //         const walletTypes = [
    //             { name: "USD_Wallet", unit: "USD" },
    //             { name: "SGD_Wallet", unit: "SGD" },
    //             { name: "MYR_Wallet", unit: "MYR" },
    //             { name: "XAG_Wallet", unit: "XAG" },
    //             { name: "XAU_Wallet", unit: "XAU" },
    //             { name: "XPT_Wallet", unit: "XPT" }
    //         ];
    
    //         let wallets = []; // To store created wallet details
    
    //         // **Create wallets sequentially** (one by one)
    //         for (const walletType of walletTypes) {
    //             const date = new Date();
    //             const walletData = {
    //                 gsc_id: user.gsc_id,
    //                 wallet_name: walletType.name,
    //                 unit: walletType.unit,
    //                 balance: 0.00,
    //                 created_at: date,
    //                 updated_at: date,
    //                 update_admin_id: null,
    //                 wallet_status: "inactive",
    //                 kyc_status: "pending"
    //             };
    
    //             try {
    //                 const wallet = await walletService.createWallet(walletData, { transaction });
    //                 wallets.push(wallet); // Store created wallet
    //             } catch (error) {
    //                 console.error(`Wallet creation failed for ${walletType.name}: ${error.message}`);
    //                 await transaction.rollback(); // Rollback on failure
    //                 return res.status(400).json({ error: `Wallet creation failed for ${walletType.name}` });
    //             }
    //         }
    
    //         await transaction.commit(); // Commit transaction after all wallets are created successfully
    
    //         res.status(200).json({ message });
    //     } catch (err) {
    //         await transaction.rollback(); // Rollback transaction on error
    //         res.status(400).json({ error: err.message });
    //     }
    // };
    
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
            const { message, userId } = await authService.loginUser(email, password);
            res.status(200).json({ message , userId });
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

}

module.exports = new AuthController; 