const express = require('express');
const router = express.Router();
const { auth, restrictToResponsable } = require('../middleware/auth');
const {
  getAllRegions,
  getRegionById,
  createRegion,
  updateRegion,
  deleteRegion,
  getAgencesByRegion,
} = require('../controllers/regionsController');

// Routes accessibles à tous les utilisateurs authentifiés (directeurs et responsables)
router.get('/', auth, getAllRegions);
router.get('/:id_region', auth, getRegionById);

// Routes réservées aux responsables
router.post('/', auth, restrictToResponsable, createRegion);
router.put('/:id_region', auth, restrictToResponsable, updateRegion);
router.delete('/:id_region', auth, restrictToResponsable, deleteRegion);
router.get('/:id_region/agences', auth, restrictToResponsable, getAgencesByRegion);

module.exports = router;