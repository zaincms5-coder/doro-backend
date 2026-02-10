const Course = require('../models/Course');

// 1. Get All Courses (Public/Admin View)
exports.getAllCourses = async (req, res) => {
    try {
        const courses = await Course.findAll();
        res.status(200).json({ success: true, data: courses });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 2. Create Course (Teacher Ownership Logic)
exports.createCourse = async (req, res) => {
    try {
        const { title, description, category, level, price } = req.body;
        
        const newCourse = await Course.create({
            title,
            description,
            category: category || 'General',
            level: level || 'Beginner',
            price: price || 0,
            teacherId: req.user.id // Token se automatic ID
        });

        res.status(201).json({ success: true, data: newCourse });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 3. Get My Courses (Teacher Scope API)
exports.getMyCourses = async (req, res) => {
    try {
        // Sirf wahi courses dikhay ga jo is Teacher ne banaye hain
        const myCourses = await Course.findAll({ 
            where: { teacherId: req.user.id } 
        });

        res.status(200).json({
            success: true,
            count: myCourses.length,
            data: myCourses
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};