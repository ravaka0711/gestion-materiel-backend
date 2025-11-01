const sequelize = require('../config/db');
const Utilisateur = require('./utilisateur');
const Maintenance = require('./maintenance');
const Agence = require('./agence');
const Logiciel = require('./logiciel');
const Materiel = require('./materiel');
const UtiliseLogiciel = require('./utiliseLogiciel');
const Region = require('./region');


// Associations pour Utilisateur
Utilisateur.hasMany(Maintenance, { foreignKey: 'matricule', sourceKey: 'matricule' });


// Associations pour Maintenance
Maintenance.belongsTo(Utilisateur, { 
  foreignKey: 'matricule', 
  targetKey: 'matricule',
  as: 'Utilisateur'
});
Maintenance.belongsTo(Agence, { 
  foreignKey: 'code_agence', 
  targetKey: 'code_agence',
  as: 'Agence'
});
Maintenance.belongsTo(Logiciel, { 
  foreignKey: 'id_logiciel', 
  targetKey: 'id_logiciel',
  as: 'Logiciel'
 });
Maintenance.belongsTo(Materiel, { 
  foreignKey: 'id_materiel',
  targetKey: 'id_materiel',
  as: 'Materiel'
});

Materiel.belongsTo(Agence, {
  foreignKey: 'code_agence',
  targetKey: 'code_agence',
  as: 'Agence'
});

Materiel.hasMany(Maintenance, { foreignKey: 'id_materiel', sourceKey: 'id_materiel' });
Logiciel.hasMany(Maintenance, { foreignKey: 'id_logiciel', sourceKey: 'id_logiciel' });

// Associations pour Agence
Agence.belongsTo(Region, { foreignKey: 'id_region', targetKey: 'id_region' });
Agence.hasMany(Materiel, { foreignKey: 'code_agence', sourceKey: 'code_agence' });
Agence.hasMany(Maintenance, { foreignKey: 'code_agence', sourceKey: 'code_agence' });
Region.hasMany(Agence, { foreignKey: 'id_region', sourceKey: 'id_region' });

// Associations many-to-many entre Agence et Logiciel
Agence.belongsToMany(Logiciel, {
  through: UtiliseLogiciel,
  foreignKey: 'code_agence',
  otherKey: 'id_logiciel',
});
Logiciel.belongsToMany(Agence, {
  through: UtiliseLogiciel,
  foreignKey: 'id_logiciel',
  otherKey: 'code_agence',
});

module.exports = {
  sequelize,
  Utilisateur,
  Maintenance,
  Agence,
  Logiciel,
  Materiel,
  UtiliseLogiciel,
  Region,
};