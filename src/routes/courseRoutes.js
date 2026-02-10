const express = require('express');
const router = express.Router();

// Controllers ko import kiya
const { 
    getAllCourses, 
    createCourse, 
    getMyCourses 
} = require('../controllers/courseController');

// Middlewares ko import kiya (Jo abhi aapne set kiye hain)
const { protect, isTeacher } = require('../middleware/authMiddleware');

/**
 * ROUTES DEFINITION
 */

// Sab ke liye: Courses ki list dekhna
router.get('/', getAllCourses);

// Sirf Teacher ke liye: Naya course banana
router.post('/', protect, isTeacher, createCourse);

// Sirf Teacher ke liye: Apne banaye hue courses dekhna (Teacher Scope)
router.get('/my-courses', protect, isTeacher, getMyCourses);

module.exports = router;