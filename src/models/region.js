const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const Region = sequelize.define('Region', {
    id_region: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    nom_region: {
        type: DataTypes.STRING(100),
        unique: true,
        allowNull: false,
    }, 
    }, {
        tableName: 'regions',
        timestamps: false,

    });

module.exports = Region;