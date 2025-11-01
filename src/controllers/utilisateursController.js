const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { Utilisateur } = require('../models');

module.exports = {
  login: async (req, res) => {
    const { email, mot_de_passe } = req.body;
    try {
      const user = await Utilisateur.findOne({ where: { email } });
      if (!user || !bcrypt.compareSync(mot_de_passe, user.mot_de_passe)) {
        return res.status(401).json({ message: 'Identifiants incorrects' });
      }
      const token = jwt.sign(
        { matricule: user.matricule, fonction: user.fonction },
        process.env.JWT_SECRET,
        { expiresIn: '1h' }
      );
      res.json({ token });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  getAllUtilisateurs: async (req, res) => {
    try {
      const utilisateurs = await Utilisateur.findAll({
        attributes: { exclude: ['mot_de_passe'] },
      });
      res.json(utilisateurs);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  },

  createUtilisateur: async (req, res) => {
    try {
      const { matricule, nom_utilisateur, email, fonction, mot_de_passe } = req.body;

      const existingUser = await Utilisateur.findOne({ where: { email } });
      if (existingUser) {
        return res.status(400).json({ message: 'Cet email est déjà utilisé' });
      }
      const hashedPassword = await bcrypt.hash(mot_de_passe, 10);
      const utilisateur = await Utilisateur.create({
        matricule,
        nom_utilisateur,
        email,
        fonction,
        mot_de_passe: hashedPassword,
      });
      res.status(201).json({ message: 'Utilisateur créé avec succès', utilisateur });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },

  deleteUtilisateur: async (req, res) => {
    try {
      const { matricule } = req.params;
      const utilisateur = await Utilisateur.findByPk(matricule);
      if (!utilisateur) {
        return res.status(404).json({ message: 'Utilisateur non trouvé' });
      }
      if (utilisateur.matricule === req.user.matricule) {
        return res.status(403).json({ message: 'Vous ne pouvez pas vous supprimer vous-même' });
      }
      await utilisateur.destroy();
      res.json({ message: 'Utilisateur supprimé avec succès' });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  },
};