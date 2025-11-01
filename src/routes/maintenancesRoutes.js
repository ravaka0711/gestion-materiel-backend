const express = require('express');
const router = express.Router();
const { auth, restrictToResponsable } = require('../middleware/auth');
const {
  getAllMaintenances,
  getMaintenanceById,
  createMaintenance,
  updateMaintenance,
  deleteMaintenance,
} = require('../controllers/maintenancesController');

router.get('/', auth, getAllMaintenances);
router.get('/:id_maintenance', auth, getMaintenanceById);
router.post('/', auth, restrictToResponsable, createMaintenance);
router.put('/:id_maintenance', auth, restrictToResponsable, updateMaintenance);
router.delete('/:id_maintenance', auth, restrictToResponsable, deleteMaintenance);

module.exports = router; 