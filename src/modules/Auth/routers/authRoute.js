const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/login', authController.login); // Public login
router.post('/register', authController.register); // Public registration
router.post('/resend-otp', authController.resendOTP); // Public
router.post('/login/verify-otp', authController.verifyLogInOTP); // Public OTP verification
router.post('/register/verify-otp', authController.verifyOTP); // Public OTP verification
router.post('/register-admin/verify-otp', authController.verifyAdminAccOTP); // Public for admin
router.post('/admin/login', authController.loginAdmin); // Admin login with role check


module.exports = router;