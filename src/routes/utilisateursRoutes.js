const express = require('express');
const router = express.Router();
const { auth, restrictToResponsable } = require('../middleware/auth');
const {
  login,
  getAllUtilisateurs,
  createUtilisateur,
  deleteUtilisateur,
} = require('../controllers/utilisateursController');

// Route publique pour la connexion
router.post('/login', login);

// Routes protégées par JWT
router.get('/', auth, getAllUtilisateurs);
router.post('/', auth, restrictToResponsable, createUtilisateur);
router.delete('/:matricule', auth, restrictToResponsable, deleteUtilisateur);

module.exports = router;