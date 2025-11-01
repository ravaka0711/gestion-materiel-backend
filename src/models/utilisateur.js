const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Utilisateur = sequelize.define('Utilisateur', {
    matricule: {
        type: DataTypes.STRING(6),
        primaryKey: true,
        allowNull: false,
        validate: {
            is: [/^\d{6}$/, 'Le matricule doit contenir exactement 6 chiffres'],
        },
    },
    nom_utilisateur: {
        type: DataTypes.STRING(100), 
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING(100),
        allowNull: false,
        unique: true,
    },
    fonction: {
        type: DataTypes.STRING(20),
        allowNull: false,
        validate: {
            isIn: [['directeur', 'responsable']],
        },
    },
    mot_de_passe: {
        type: DataTypes.STRING(255),
        allowNull: false,
    }, 
}, {
    tableName: 'utilisateurs',
    timestamps: false,
});

module.exports = Utilisateur;