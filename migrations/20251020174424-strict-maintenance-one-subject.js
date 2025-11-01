module.exports = {
  async up(queryInterface, Sequelize) {
    // Remplacer la contrainte existante par EXACTEMENT UN
    await queryInterface.sequelize.query(`
      ALTER TABLE maintenances 
      DROP CONSTRAINT chk_maintenance_one_subject
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE maintenances 
      ADD CONSTRAINT chk_maintenance_exactly_one 
      CHECK (
        (id_logiciel IS NOT NULL AND id_materiel IS NULL) OR 
        (id_logiciel IS NULL AND id_materiel IS NOT NULL)
      )
    `);
  },

  async down(queryInterface, Sequelize) {
    // Remettre l'ancienne
    await queryInterface.sequelize.query(`
      ALTER TABLE maintenances 
      DROP CONSTRAINT chk_maintenance_exactly_one
    `);

    await queryInterface.sequelize.query(`
      ALTER TABLE maintenances 
      ADD CONSTRAINT chk_maintenance_one_subject 
      CHECK ((COALESCE(id_logiciel, 0) <> 0) OR (COALESCE(id_materiel, 0) <> 0))
    `);
  }
};