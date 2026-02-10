const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Course = sequelize.define('Course', {
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    // PDF Requirement: Paid courses with real pricing
    price: { type: DataTypes.FLOAT, defaultValue: 0.0 }, 
    // PDF Requirement: Content aligned to grade/skill level
    level: { 
        type: DataTypes.ENUM('Beginner', 'Intermediate', 'Advanced'), 
        defaultValue: 'Beginner' 
    },
    category: { type: DataTypes.STRING, defaultValue: 'General' },
    // Teacher ownership: Tracking who created the course
    teacherId: { type: DataTypes.INTEGER, allowNull: true } // Safe for old data
});

module.exports = Course;