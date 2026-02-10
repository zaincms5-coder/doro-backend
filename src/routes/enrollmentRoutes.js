const express = require('express');
const router = express.Router();
const { 
    createCourse, 
    getMyCourses, 
    getAllCourses 
} = require('../controllers/courseController');
const { protect, isTeacher } = require('../middleware/authMiddleware');

// Public access: Sab log courses dekh sakte hain
router.get('/', getAllCourses);

// Teacher Only: Sirf login teachers hi course bana sakte hain [cite: 14, 29]
router.post('/', protect, isTeacher, createCourse);

// Teacher Dashboard: Sirf apna data dekhne ke liye [cite: 136]
router.get('/my-courses', protect, isTeacher, getMyCourses);

module.exports = router;