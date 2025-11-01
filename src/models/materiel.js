const {DataTypes} = require('sequelize');
const sequelize  = require('../config/db');

const Materiel = sequelize.define('Materiel', {
    id_materiel: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
    },
    nom_materiel: {
        type: DataTypes.STRING(100),
        allowNull: false,
    },
    modele: {
        type: DataTypes.STRING(50),
        allowNull: true,
    },
    marque: {
        type: DataTypes.STRING(50),
        allowNull: true,
    },
    source: {
        type: DataTypes.STRING(50),
        allowNull: true,
    },
    caractéristique: {
        type: DataTypes.STRING(70),
        allowNull: true,
    },
    date_acquisition: {
        type: DataTypes.DATEONLY,
        allowNull: true,
    },
    etat: {
        type: DataTypes.STRING(20),
        allowNull: false,
        validate: {
            isIn: [['utilisable', 'non utilisable', 'en panne']],
        },
    },
    code_agence: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
}, {
    tableName: 'materiels',
    timestamps: false,
});

module.exports = Materiel;