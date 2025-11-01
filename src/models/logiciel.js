const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const Logiciel = sequelize.define('Logiciel', {
    id_logiciel: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
    },
    nom_logiciel: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    version: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    date_installation: {
        type: DataTypes.DATEONLY,
        allowNull: true,
    },
}, {
    tableName: 'logiciels',
    timestamps: false,
});

module.exports = Logiciel;