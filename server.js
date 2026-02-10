const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const sequelize = require('./src/config/db');

// 1. Models Import
const User = require('./src/models/User');
const Course = require('./src/models/Course');
const Chapter = require('./src/models/Chapter');

// 2. Routes Import
const authRoutes = require('./src/routes/authRoutes');
const courseRoutes = require('./src/routes/courseRoutes');
const chapterRoutes = require('./src/routes/chapterRoutes');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/courses', courseRoutes);
app.use('/api/v1/chapters', chapterRoutes);

app.get('/', (req, res) => res.send('DORO EDU API is running...'));

// ---------------------------------------------------------
// 🛠️ THE FINAL LOGIC: Force associations in a strict order
// ---------------------------------------------------------
User.hasMany(Course, { foreignKey: 'teacherId', constraints: false });
Course.belongsTo(User, { foreignKey: 'teacherId', constraints: false });

Course.hasMany(Chapter, { foreignKey: 'courseId', constraints: false });
Chapter.belongsTo(Course, { foreignKey: 'courseId', constraints: false });

// ---------------------------------------------------------
// 🚀 THE ULTIMATE RESET STRATEGY
// ---------------------------------------------------------
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ DB Connected.');

        // 🔥 STEP 1: Sab kuch mita do (Zabardasti)
        // Ye query purani saari tables ko delete kar degi taaki koi constraint na bache
        await sequelize.query('DROP TABLE IF EXISTS "Chapters" CASCADE;');
        await sequelize.query('DROP TABLE IF EXISTS "Courses" CASCADE;');
        await sequelize.query('DROP TABLE IF EXISTS "Users" CASCADE;');
        console.log('🗑️ Old data wiped clean.');

        // 🔥 STEP 2: Naye sirey se sync karo (Force: true ke sath)
        // Hum Sequelize ko majboor kar rahe hain ke pehle User banaye
        await User.sync({ force: false });
        console.log('👤 Users table ready.');

        await Course.sync({ force: false });
        console.log('📚 Courses table ready.');

        await Chapter.sync({ force: true });
        console.log('📖 Chapters table ready.');

        console.log('🌟 DATABASE IS NOW CLEAN AND REBUILT! 🌟');

        app.listen(PORT, () => {
            console.log(`🚀 Server is flying on port ${PORT}`);
        });
    } catch (error) {
        console.error('❌ Final Effort Failed:', error.message);
    }
};

startServer();