const { Logiciel, UtiliseLogiciel, Maintenance } = require('../models');

module.exports = {
    getAllLogiciels: async (req, res) => {
    try {
        const logiciels = await Logiciel.findAll();
        res.json(logiciels);
    } catch (err) {
        res.status(500).json({ message: err.message});
    }
},

getLogicielById: async (req, res) => {
    try {
        const { id_logiciel } = req.params;
        const logiciel = await Logiciel.findByPk(id_logiciel);
        if (!logiciel) {
            return res.status(404).json({ message: 'Logiciel non trouvé'});
        }
        res.json(logiciel);
    } catch (err) {
        res.status(500).json({ message: err.message});
    }
},

createLogiciel: async (req, res) => {
    try {
        const { id_logiciel, nom_logiciel, version, date_installation } = req.body;
        const logiciel = await Logiciel.create({ id_logiciel, nom_logiciel, version, date_installation });
        res.status(201).json({ message: 'Logiciel créé avec succès', logiciel});
    } catch (err) {
        res.status(400).json({ message: err.message});
    }
},

updateLogiciel: async (req, res) => {
    try {
        const { id_logiciel } = req.params;
        const { nom_logiciel, version, date_installation } = req.body;

        const logiciel = await Logiciel.findByPk(id_logiciel);
        if (!logiciel) {
            return res.status(404).json({ message: 'Logiciel non trouvé'});
        }

        await logiciel.update({ nom_logiciel, version, date_installation });
        res.json({ message: 'Logiciel mis à jour avec succès', logiciel });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
},

deleteLogiciel: async (req, res) => {
    try {
        const { id_logiciel } = req.params;
        const logiciel = await Logiciel.findByPk(id_logiciel);
        if (!logiciel) {
            return res.status(404).json({ message: 'Logiciel non trouvé'});
        }

        const maintenances = await Maintenance.findAll({ where: { id_logiciel }});
        const utiliseLogiciels = await UtiliseLogiciel.findAll({ xhere: { id_logiciel }});
        if (maintenances.length > 0 || utiliseLogiciels.length > 0) {
            return res.status(400).json({ message: 'Impossible de supprimé le logiciel: il est associé à des maintenances ou agences'});
        }

        await logiciel.destroy();
        res.json({ message: 'Logiciel supprimé avec succès' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
},

};