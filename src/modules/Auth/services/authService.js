const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const authRepository = require('../repositories/authRepository')
const { sendOTP } = require(__dirname +"/nodeMailer.js");


class AuthService {
    registerUser = async (userData = {}) => {
        if (await authRepository.findUserByEmail(userData.email)) throw new Error("Email already exists");

        const user = await authRepository.createUser(userData);

        if(!user.GSC_ID) {
            throw new Error("Register failed") 
        }
        
        // Generate OTP
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        user.OTP = otp;
        user.OTP_Expires_At = Date.now() + 5 * 60 * 1000; // 5 mins expiry
        await user.save();

        // Send OTP via email
        await sendOTP(user.Email, otp);
        return { message: "OTP sent to email. Please verify.", userId: user.GSC_ID };
    };
    
    verifyOTP = async (email, otp) => {
        const user = await authRepository.findUserByEmail(email);
        if (!user) throw new Error("User not found");
    
        if (!user.OTP || user.OTP_Expires_At < new Date()) {
            throw new Error("OTP has expired or is invalid");
        }
    
        if (user.OTP !== otp) {
            throw new Error("Invalid OTP");
        }
        user.OTP = null;
        user.OTP_Expires_At = null;
        user.Status = "verified";
        await user.save();
    
        return { message: "OTP verified successfully", user };
    };
    
    verifyLogInOTP = async (email, otp) => {
        const user = await authRepository.findUserByEmail(email);
        if (!user) throw new Error("User not found");
    
        if (!user.OTP || user.OTP_Expires_At < new Date()) {
            throw new Error("OTP has expired or is invalid");
        }
    
        if (user.OTP !== otp) {
            throw new Error("Invalid OTP");
        }
        user.OTP = null;
        user.OTP_Expires_At = null;
        user.Status = "verified";
        await user.save();
    
        const token = jwt.sign({ userId: user.GSC_ID }, process.env.JWT_SECRET, { expiresIn: "1h" });
        return { message: "OTP verified successfully", token, user };
    };

    resendOTP = async (email) => {
        const user = await authRepository.findUserByEmail(email);
        if (!user) throw new Error("User not found");

        // Rate limit: Check if OTP was already sent and not expired
        if (user.OTP_Expires_At > Date.now()) {
            throw new Error("OTP already sent. Please wait before requesting again.");
        }

        // Generate new OTP
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        user.OTP = otp;
        user.OTP_Expires_At = Date.now() + 5 * 60 * 1000; // 5 mins expiry
        await user.save();

        // Send OTP via email
        await sendOTP(user.Email, otp);
        return { message: "OTP sent to email. Please verify." };
    };

    loginUser = async (email, password) => {
        const user = await authRepository.findUserByEmail(email)
        
        if (!user) throw new Error('User not found');

        const isPasswordValid = await bcrypt.compare(password, user.Password);
        if (!isPasswordValid) throw new Error('Invalid password');
        
        // Generate OTP
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        user.OTP = otp;
        user.OTP_Expires_At = Date.now() + 5 * 60 * 1000; // 5 mins expiry
        await user.save();

        // Send OTP via email
        await sendOTP(user.Email, otp);
        return { message: "OTP sent to email. Please verify.", userId: user.GSC_ID };

    };

}

module.exports = new AuthService(); 