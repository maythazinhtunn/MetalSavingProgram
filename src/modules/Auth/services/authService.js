const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authRepository = require('../repositories/authRepository')
const walletService = require('../../Wallet/services/walletService')
const { sendOTP } = require(__dirname +"/nodeMailer.js");
const { sequelize } = require('../../../models');


class AuthService {
    registerUser = async (userData = {}) => {
        const transaction = await sequelize.transaction();
    
        try {
            // Check if email already exists
            const existingUser = await authRepository.findUserByEmail(userData.email, { transaction });
            if (existingUser) {
                throw new Error("Email already exists");
            }
    
            // Create new user
            const user = await authRepository.createUser(userData, { transaction });
    
            if (!user || !user.gsc_id) {
                throw new Error("Register failed");
            }
    
            // Generate and set OTP
            const otp = Math.floor(1000 + Math.random() * 9000).toString();
            user.otp = otp;
            user.otp_expires_at = new Date(Date.now() + 5 * 60 * 1000); // 5 mins expiry
            user.status = "pending";
    
            // Save updates within the transaction
            await user.save({ transaction });
    
            // Commit transaction (only now is data saved)
            await transaction.commit();
    
            // Send OTP (email sending outside of transaction)
            await sendOTP(user.email, otp);
    
            return { message: "OTP sent to email. Please verify.", userId: user.gsc_id };
    
        } catch (error) {
            // Rollback any DB operations
            await transaction.rollback();
            throw error;
        }
    };
    
    
    verifyOTP = async (email, otp) => {
        const user = await authRepository.findUserByEmail(email);
        if (!user) throw new Error("User not found");
    
        if (!user.otp || user.otp_expires_at < new Date()) {
            throw new Error("OTP has expired or is invalid");
        }
    
        if (user.otp !== otp) {
            throw new Error("Invalid OTP");
        }
        user.otp = null;
        user.otp_expires_at = null;
        await user.save();
    
        return { message: "OTP verified successfully", user };
    };
    
    // Creates wallets for the user
    createWalletsForUser = async (gsc_id, transaction) => {
        const walletTypes = [
            { name: "USD_Wallet", unit: "USD" },
            { name: "SGD_Wallet", unit: "SGD" },
            { name: "MYR_Wallet", unit: "MYR" },
            { name: "XAU_Wallet", unit: "XAU" },
            { name: "XAG_Wallet", unit: "XAG" },
            { name: "XPT_Wallet", unit: "XPT" }
        ];

        let wallets = [];
        for (const walletType of walletTypes) {
            const date = new Date();
            const walletData = {
                gsc_id: gsc_id,
                wallet_name: walletType.name,
                unit: walletType.unit,
                balance: 0.00,
                created_at: date,
                updated_at: date,
                update_admin_id: null,
                wallet_status: "inactive",
                kyc_status: "pending"
            };

            try {
                const wallet = await walletService.createWallet(walletData, { transaction });
                wallets.push(wallet); // Store created wallet
            } catch (error) {
                throw new Error(`Wallet creation failed for ${walletType.name}: ${error.message}`);
            }
        }
        return wallets;
    };

    verifyLogInOTP = async (email, otp) => {
        const user = await authRepository.findUserByEmail(email);
        if (!user) throw new Error("User not found");
    
        if (!user.otp || user.otp_expires_at < new Date()) {
            throw new Error("OTP has expired or is invalid");
        }
    
        if (user.otp !== otp) {
            throw new Error("Invalid OTP");
        }
        user.otp = null;
        user.otp_expires_at = null;
        // user.status = "verified";
        await user.save();
    
        const token = jwt.sign({ userId: user.gsc_id , role: user.role }, process.env.JWT_SECRET, { expiresIn: "1h" });
        return { message: "OTP verified successfully", token, user };
    };

    verifyAdminAccOTP = async (email, otp) => {
        const user = await authRepository.findUserByEmail(email);
        if (!user) throw new Error("User not found");
    
        if (!user.otp || user.otp_expires_at < new Date()) {
            throw new Error("OTP has expired or is invalid");
        }
    
        if (user.otp !== otp) {
            throw new Error("Invalid OTP");
        }
        user.otp = null;
        user.otp_expires_at = null;
        user.status = "active";
        user.role = "admin"
        await user.save();
    
        return { message: "OTP verified successfully", user };
    };

    resendOTP = async (email) => {
        const user = await authRepository.findUserByEmail(email);
        if (!user) throw new Error("User not found");

        // Rate limit: Check if OTP was already sent and not expired
        if (user.otp_expires_at > Date.now()) {
            throw new Error("OTP already sent. Please wait before requesting again.");
        }

        // Generate new OTP
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        user.otp = otp;
        user.otp_expires_at = Date.now() + 5 * 60 * 1000; // 5 mins expiry
        await user.save();

        // Send OTP via email
        await sendOTP(user.email, otp);
        return { message: "OTP sent to email. Please verify." };
    };

    loginUser = async (email, password) => {
        const user = await authRepository.findUserByEmail(email)
        
        if (!user) throw new Error('User not found');

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) throw new Error('Invalid password');
        
        // Generate OTP
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        user.otp = otp;
        user.otp_expires_at = Date.now() + 5 * 60 * 1000; // 5 mins expiry
        await user.save();

        // Send OTP via email
        await sendOTP(user.email, otp);
        return { message: "OTP sent to email. Please verify.", userId: user.gsc_id , userRole: user.role};

    };

    loginAdmin = async (email, password) => {
        const user = await authRepository.findUserByEmail(email);
    
        if (!user) throw new Error('User not found');
    
        // Role check
        if (user.role !== 'admin' && user.role !== 'superadmin') {
            throw new Error('Access denied: Unauthorized role');
        }
    
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) throw new Error('Invalid password');
    
        // Generate OTP
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        user.otp = otp;
        user.otp_expires_at = Date.now() + 5 * 60 * 1000; // 5 mins expiry
        await user.save();
    
        // Send OTP via email
        await sendOTP(user.email, otp);
    
        return {
            message: "OTP sent to email. Please verify.",
            userId: user.gsc_id,
            userRole: user.role
        };
    };
    

}

module.exports = new AuthService(); 