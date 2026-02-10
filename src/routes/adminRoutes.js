const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const { protect, isAdmin } = require('../middleware/authMiddleware');

// Dashboard Stats Route
// Pehle login check hoga (protect), phir role check hoga (isAdmin)
router.get('/stats', protect, isAdmin, adminController.getDashboardStats);

module.exports = router;