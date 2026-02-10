const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Signup route
router.post('/signup', authController.signup);

// Login route
router.post('/login', authController.login);

// Password Reset Route (Isko sirf password theek karne ke liye use karein)
router.put('/force-reset', authController.forceResetPassword);

module.exports = router;