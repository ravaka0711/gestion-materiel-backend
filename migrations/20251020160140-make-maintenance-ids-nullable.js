'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // ✅ Rendre id_logiciel nullable
    await queryInterface.changeColumn('maintenances', 'id_logiciel', {
      type: Sequelize.INTEGER,
      allowNull: true,  // CHANGÉ : true au lieu de false
      references: {
        model: 'logiciels',
        key: 'id_logiciel'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    });

    // ✅ Rendre id_materiel nullable
    await queryInterface.changeColumn('maintenances', 'id_materiel', {
      type: Sequelize.INTEGER,
      allowNull: true,  // CHANGÉ : true au lieu de false
      references: {
        model: 'materiels',
        key: 'id_materiel'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    });

    // ✅ AJOUTER CONTRAINTES MÉTIER (optionnel mais recommandé)
    // Au moins un des deux doit être fourni
    await queryInterface.addConstraint('maintenances', {
      fields: ['id_logiciel', 'id_materiel'],
      type: 'check',
      name: 'chk_maintenance_one_subject',
      where: {
        [Sequelize.Op.or]: [
          Sequelize.where(Sequelize.fn('COALESCE', Sequelize.col('id_logiciel'), 0), '!=', 0),
          Sequelize.where(Sequelize.fn('COALESCE', Sequelize.col('id_materiel'), 0), '!=', 0)
        ]
      },
      // ⚠️ MySQL spécifique
      check: `(id_logiciel IS NOT NULL OR id_materiel IS NOT NULL)`
    });
  },

  async down(queryInterface, Sequelize) {
    // Supprimer la contrainte CHECK d'abord
    await queryInterface.removeConstraint('maintenances', 'chk_maintenance_one_subject');

    // Remettre NOT NULL (⚠️ Assurez-vous qu'il n'y a pas de NULL avant !)
    await queryInterface.changeColumn('maintenances', 'id_logiciel', {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'logiciels',
        key: 'id_logiciel'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    });

    await queryInterface.changeColumn('maintenances', 'id_materiel', {
      type: Sequelize.INTEGER,
      allowNull: false,
      references: {
        model: 'materiels',
        key: 'id_materiel'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    });
  }
};