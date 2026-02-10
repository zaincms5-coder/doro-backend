const { DataTypes } = require('sequelize');
const sequelize = require('../config/db'); // Apna DB path check karlein

const Chapter = sequelize.define('Chapter', {
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true
    },
    title: {
        type: DataTypes.STRING,
        allowNull: false
    },
    order: {
        type: DataTypes.INTEGER,
        defaultValue: 1 // Kaunsa chapter pehle aayega
    }
});

module.exports = Chapter;