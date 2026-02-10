const Chapter = require('../models/Chapter');
const Course = require('../models/Course');

exports.createChapter = async (req, res) => {
    try {
        const { title, order, courseId } = req.body;

        // Check karein ke Course exist karta hai
        const course = await Course.findByPk(courseId);
        if (!course) {
            return res.status(404).json({ success: false, message: "Course not found" });
        }

        // Check karein ke kya ye wahi teacher hai jisne course banaya tha?
        if (course.teacherId !== req.user.id) {
            return res.status(403).json({ success: false, message: "Not authorized to add chapters to this course" });
        }

        const chapter = await Chapter.create({
            title,
            order: order || 1,
            courseId
        });

        res.status(201).json({ success: true, data: chapter });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};