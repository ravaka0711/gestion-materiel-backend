const express = require('express');
const router = express.Router();
const {auth, restrictToResponsable} = require('../middleware/auth');
const {
    getAllUtiliseLogiciel,
    createUtiliseLogiciel,
    deleteUtiliseLogiciel,
    getAgencesByLogiciel,
    getLogicielsByAgence
} = require('../controllers/utiliseLogicielController');

router.get('/', auth, getAllUtiliseLogiciel);
router.post('/', auth, restrictToResponsable, createUtiliseLogiciel);
router.delete('/:code_agence/:id_logiciel', auth, restrictToResponsable, deleteUtiliseLogiciel);

router.get('/logiciel/:id_logiciel/agences', auth, restrictToResponsable, getAgencesByLogiciel);
router.get('/agence/:code_agence/logiciels', auth, restrictToResponsable, getLogicielsByAgence);
module.exports = router;

