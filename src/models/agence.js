const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const Agence = sequelize.define('Agence', {
    code_agence: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        validate: {
            min:10000,
            max:99999,
        },
    },
    nom_agence: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    adresse: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    id_region: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    
}, {
    tableName: 'agences',
    timestamps: false,
});

module.exports = Agence;