const express = require('express');
const router = express.Router();
const { createChapter } = require('../controllers/chapterController');
const { protect, isTeacher } = require('../middleware/authMiddleware');

// Route: POST /api/v1/chapters
// Sirf logged in teachers naya chapter bana sakte hain
router.post('/', protect, isTeacher, createChapter);

module.exports = router;