const express = require('express');
const router = express.Router();
const { auth, restrictToResponsable } = require('../middleware/auth');
const {
    getAllLogiciels,
    getLogicielById,
    createLogiciel,
    updateLogiciel,
    deleteLogiciel,
} = require('../controllers/logicielsController');

router.get('/', auth, getAllLogiciels);
router.get('/:id_logiciel', auth, getLogicielById);
router.post('/', auth, restrictToResponsable, createLogiciel);
router.put('/:id_logiciel', auth, restrictToResponsable, updateLogiciel);
router.delete('/:id_logiciel', auth, restrictToResponsable, deleteLogiciel);

module.exports = router;
 