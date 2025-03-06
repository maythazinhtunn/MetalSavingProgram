const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/login', authController.login);
router.post("/register/verify-otp", authController.verifyOTP);
router.post("/login/verify-otp", authController.verifyLogInOTP);
router.post("/resend-otp", authController.resendOTP);
router.post('/register', authController.register);

module.exports = router;