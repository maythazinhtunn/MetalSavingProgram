const authService = require('../services/authService');

class AuthController {
    // register = async (req, res) => {
    // try {
    //     const user = await authService.registerUser(req.body);
    //     res.status(201).json({ message: 'User registered successfully', user });
    // } catch (err) {
    //     res.status(400).json({ error: err.message });
    // }
    // };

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
            const response = await authService.verifyOTP(email, otp);
            res.status(200).json(response);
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