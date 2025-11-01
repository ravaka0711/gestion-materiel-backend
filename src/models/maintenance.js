const {DataTypes} = require('sequelize');
const sequelize = require('../config/db');

const Maintenance = sequelize.define('Maintenance', {
    id_maintenance: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    date_debut: {
        type: DataTypes.DATEONLY,
        allowNull: false,
    },
    date_fin: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    type_intervention: {
        type: DataTypes.STRING(20),
        allowNull: false,
        validate: {
            isIn: [['par mission', 'en directe', 'à distance']],
        },
    },
    numero_or: {
        type: DataTypes.STRING(255),
        allowNull: true,
        validate: {
            isIn: [['par mission', 'en directe', 'à distance']],
        },
    },
    numero_or: {
        type: DataTypes.STRING(255),
        allowNull: true,
        validate: {
            customValidator(value) {
                 if (this.type_intervention === 'par mission' && value == null) {
                        throw new Error('numero_or est requis pour type_intervention = "par mission"');
                    }
                    if (this.type_intervention !== 'par mission' && value != null) {
                        throw new Error('numero_or doit être null pour type_intervention != "par mission"');
                    }
            },
        },
    },
    outils: {
        type: DataTypes.STRING(255),
        allowNull: true,
        validate: {
            customValidator(value) {
                if (this.type_intervention === 'à distance' && value == null) {
                    throw new Error('outils est requis pour type_intervention = "à distance"');
                }
                if (this.type_intervention !== 'à distance' && value != null) {
                    throw new Error('outils doit être null pour type_intervention != "à distance"');
                }
            },
        },
    },
    solution_appliquee: {
        type: DataTypes.STRING(1000),
        allowNull: true,
    }, 
    status: {
        type: DataTypes.STRING(20),
        allowNull: false,
        validate: {
            isIn: [['réparé', 'non réparé', 'en cours']],
        },
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    code_agence: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    matricule: {
        type: DataTypes.STRING(6),
        allowNull: false,
        
    },
    id_logiciel: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: { model: 'logiciels', key: 'id_logiciel' }
    },
    id_materiel: {
        type: DataTypes.INTEGER,
        allowNull: true,
        references: { model: 'materiels', key: 'id_materiel' }
    },
}, {
    tableName: 'maintenances',
    timestamps: false,
});

module.exports = Maintenance;