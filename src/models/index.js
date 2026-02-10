const Course = require('./Course');
const Chapter = require('./Chapter');

// Aik Course mein bohat saare Chapters ho sakte hain
Course.hasMany(Chapter, { foreignKey: 'courseId', onDelete: 'CASCADE' });
Chapter.belongsTo(Course, { foreignKey: 'courseId' });