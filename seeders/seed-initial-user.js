const bcrypt = require('bcryptjs');
const { sequelize, Utilisateur } = require('../src/models');

async function seed() {
  await sequelize.sync({ alter: true });
  const hashedPassword = await bcrypt.hash('mdp123', 10);
  await Utilisateur.destroy({ where: { email: 'admin@gmail.com' } });
  await Utilisateur.create({
    matricule: '000001',
    nom_utilisateur: 'Admin',
    email: 'admin@gmail.com',
    fonction: 'responsable',
    mot_de_passe: hashedPassword,
  });
  console.log('Utilisateur initial créé');
  process.exit();
}

seed().catch(err => {
  console.error('Erreur:', err);
  process.exit(1);
});