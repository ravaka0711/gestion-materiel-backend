const { Materiel, Agence, Maintenance } = require('../models');

module.exports = {
getAllMateriels: async (req, res) => {
    try {
        const materiels = await Materiel.findAll({ include: [{ model: Agence, as: 'Agence' }] });
        res.json(materiels);
    } catch (err) {
        res.status(500).json({ message: err.message});
    }
},

getMaterielById: async (req, res) => {
    try {
        const { id_materiel } = req.params;
        const materiel = await Materiel.findByPk(id_materiel, { include: [{ model: Agence, as: 'Agence' }] });
        if (!materiel) {
            return res.status(404).json({ message: 'Materiel non trouvé'});
        }
        res.json(materiel);
    } catch (err) {
        res.status(500).json({ message: err.message});
    }
},

createMateriel: async (req, res) => {
    try {
        const { id_materiel, nom_materiel, marque, modele, source, date_acquisition, etat, code_agence } = req.body;

        const agence = await Agence.findByPk(code_agence);
        if(!agence) {
            return res.status(400).json({ message: 'Agence non trouvée'});
        }
        const materiel = await Materiel.create({
            id_materiel,
            nom_materiel,
            marque,
            modele,
            source,
            date_acquisition,
            etat,
            code_agence,
        });
        res.status(201).json({ message: 'Matériel créé avec succès', materiel});
    } catch (err) {
        res.status(400).json({ message: err.message});
    }
},

updateMateriel: async (req, res) => {
    try {
        const { id_materiel } = req.params;
        const { nom_materiel, marque, modele, source, date_acquisition,etat, code_agence } = req.body;

        const materiel = await Materiel.findByPk(id_materiel);
        if (!materiel) {
            return res.status(404).json({ message: 'Matériel non trouvé'});
        }

        if (code_agence) {
            const agence = await Agence.findByPk(code_agence);
            if (!agence) {
                return res.status(400).json({ message: 'Agence non trouvée'});
            }
        }
        await materiel.update({ nom_materiel, marque, modele, source, date_acquisition, etat, code_agence });
        res.json({ message: 'Matériel mis à jour avec succès', materiel });
    } catch (err) {
        res.status(400).json({ message: err.message });     
    }
},

deleteMateriel: async (req, res) => {
    try {
        const {id_materiel } = req.params;
        const materiel = await Materiel.findByPk(id_materiel);
        if (!materiel) {
            return res.status(404).json({ message: 'Matériel non trouvé'});
        }

        const maintenances = await Maintenance.findAll({ where: { id_materiel } });
            if (maintenances.length > 0) {
            return res.status(400).json({ message: 'Impossible de supprimer le matériel : il est associé à des maintenances' });
       }
       
        await materiel.destroy();
        res.json({ message: 'Matériel supprimé avec succès'});
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
},

};
