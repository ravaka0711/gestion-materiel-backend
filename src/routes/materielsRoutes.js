const express = require('express');
const router = express.Router();
const { auth, restrictToResponsable } = require('../middleware/auth');
const {
  getAllMateriels,
  getMaterielById,
  createMateriel,
  updateMateriel,
  deleteMateriel,
} = require('../controllers/materielsController');

router.get('/', auth, getAllMateriels);
router.get('/:id_materiel', auth, getMaterielById);
router.post('/', auth, restrictToResponsable, createMateriel);
router.put('/:id_materiel', auth, restrictToResponsable, updateMateriel); // Ligne 15
router.delete('/:id_materiel', auth, restrictToResponsable, deleteMateriel);

module.exports = router;