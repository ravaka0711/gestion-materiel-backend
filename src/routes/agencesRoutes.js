const express = require('express');
const router = express.Router();
const { auth, restrictToResponsable } = require('../middleware/auth');
const {
  getAllAgences,
  getAgenceById,
  createAgence,
  updateAgence,
  deleteAgence,
} = require('../controllers/agencesController');

router.get('/', auth, getAllAgences);
router.get('/:code_agence', auth, getAgenceById);
router.post('/', auth, restrictToResponsable, createAgence);
router.put('/:code_agence', auth, restrictToResponsable, updateAgence);
router.delete('/:code_agence', auth, restrictToResponsable, deleteAgence);

module.exports = router;