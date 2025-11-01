const express = require('express');
const router = express.Router();

// Routes existantes
router.use('/utilisateurs', require('./utilisateursRoutes'));
router.use('/maintenances', require('./maintenancesRoutes'));
router.use('/materiels', require('./materielsRoutes'));
router.use('/logiciels', require('./logicielsRoutes'));
router.use('/utilise-logiciel', require('./utiliseLogicielRoutes'));
router.use('/agences', require('./agencesRoutes'));
router.use('/regions', require('./regionsRoutes'));

module.exports = router;