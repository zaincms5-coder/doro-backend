const PDFDocument = require('pdfkit');
const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');
const User = require('../models/User');

// 1. Course Enrollment Logic
exports.enrollInCourse = async (req, res) => {
    try {
        const { courseId } = req.body;
        const userId = req.user.id;

        const course = await Course.findByPk(courseId);
        if (!course) return res.status(404).json({ message: "Course nahi mila!" });

        const existing = await Enrollment.findOne({ where: { userId, courseId } });
        if (existing) return res.status(400).json({ message: "Aap is course mein pehle hi enroll hain!" });

        const enrollment = await Enrollment.create({ userId, courseId });
        res.status(201).json({ message: "🎉 Enrollment Successful!", enrollment });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 2. Get Student's Enrolled Courses (Dashboard)
exports.getMyEnrolledCourses = async (req, res) => {
    try {
        const userId = req.user.id;
        const user = await User.findByPk(userId, {
            include: { model: Course, through: { attributes: [] } }
        });
        res.status(200).json({ count: user.Courses.length, courses: user.Courses });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// 3. Generate and Download PDF Report
exports.downloadReport = async (req, res) => {
    try {
        // --- TESTING FIX ---
        // Agar browser se hit kar rahe hain bina token ke, toh ye pehle user ko pakray ga
        let userId;
        if (req.user) {
            userId = req.user.id;
        } else {
            // Agar token nahi hai (browser test), toh database se pehla user utha lo
            const firstUser = await User.findOne();
            userId = firstUser.id;
        }

        const user = await User.findByPk(userId, {
            include: { model: Course, through: { attributes: [] } }
        });

        if (!user) return res.status(404).json({ message: "User nahi mila!" });

        const doc = new PDFDocument();
        
        // Headers for Browser Download
        res.setHeader('Content-Disposition', `attachment; filename="Enrollment_Report_${user.name}.pdf"`);
        res.setHeader('Content-Type', 'application/pdf');

        // PDF Content Design
        doc.fontSize(25).fillColor('#2c3e50').text('Student Enrollment Report', { align: 'center' });
        doc.moveDown();
        doc.fontSize(14).fillColor('black').text(`Student Name: ${user.name}`);
        doc.text(`Email: ${user.email}`);
        doc.text(`Date: ${new Date().toLocaleDateString()}`);
        doc.moveDown();
        
        doc.fontSize(16).text('Enrolled Courses:', { underline: true });
        doc.moveDown(0.5);

        if (user.Courses.length === 0) {
            doc.fontSize(12).text('Abhi tak koi course enroll nahi kiya.');
        } else {
            user.Courses.forEach((course, index) => {
                doc.fontSize(12).text(`${index + 1}. ${course.title} - (Instructor: ${course.instructor})`);
            });
        }

        doc.end();
        doc.pipe(res);

    } catch (error) {
        console.error("PDF Error:", error);
        res.status(500).json({ error: error.message });
    }
};