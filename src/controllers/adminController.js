const User = require('../models/User');
const Course = require('../models/Course');
// Agar aapne Enrollment model banaya hai toh isay bhi use karein
// const Enrollment = require('../models/Enrollment'); 

exports.getDashboardStats = async (req, res) => {
    try {
        // 1. Total Students ka count (Jahan role student ho)
        const totalStudents = await User.count({ 
            where: { role: 'student' } 
        });

        // 2. Total Courses ka count
        const totalCourses = await Course.count();

        // 3. Response bhejna
        res.status(200).json({
            success: true,
            message: "Admin Dashboard Data fetched successfully!",
            data: {
                totalStudents,
                totalCourses,
                serverTime: new Date().toLocaleString()
            }
        });
    } catch (error) {
        console.error("Dashboard Error:", error);
        res.status(500).json({ 
            success: false, 
            message: "Server error while fetching stats",
            error: error.message 
        });
    }
};