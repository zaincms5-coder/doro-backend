const Course = require('../models/Course');

exports.getMyCourses = async (req, res) => {
    try {
        // Sirf wahi courses jo is specific teacher ne banaye hain
        const courses = await Course.findAll({ 
            where: { teacherId: req.user.id } 
        });
        res.status(200).json({ success: true, data: courses });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};