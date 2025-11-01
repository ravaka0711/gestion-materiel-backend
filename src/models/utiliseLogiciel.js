const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const UtiliseLogiciel = sequelize.define('UtiliseLogiciel', {
    code_agence: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
    },
    id_logiciel: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
    },
});

module.exports = UtiliseLogiciel;