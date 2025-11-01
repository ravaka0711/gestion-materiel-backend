const { Maintenance, Utilisateur, Agence, Logiciel, Materiel } = require('../models');

module.exports = {
    getAllMaintenances: async (req, res) => {
        try {
            const maintenances = await Maintenance.findAll({ 
                include: [
                    { model: Utilisateur, as: 'Utilisateur', required: false },
                    { model: Agence, as: 'Agence', required: false },
                    { model: Logiciel, as: 'Logiciel', required: false },
                    { model: Materiel, as: 'Materiel', required: false }
                ]
            });
            res.json(maintenances);
        } catch (err) {
            console.error('Erreur getAllMaintenances:', err);
            res.status(500).json({ message: err.message });
        }
    },

    getMaintenanceById: async (req, res) => {
        try {
            const { id_maintenance } = req.params;
            const maintenance = await Maintenance.findByPk(id_maintenance, {
                include: [
                    { model: Utilisateur, as: 'Utilisateur', required: false },
                    { model: Agence, as: 'Agence', required: false },
                    { model: Logiciel, as: 'Logiciel', required: false },
                    { model: Materiel, as: 'Materiel', required: false }
                ]
            });
            
            if (!maintenance) {
                return res.status(404).json({ message: 'Maintenance non trouvée' });
            }
            res.json(maintenance);
        } catch (err) {
            console.error('Erreur getMaintenanceById:', err);
            res.status(500).json({ message: err.message });
        }
    },

    createMaintenance: async (req, res) => {
  try {
    const maintenance = await Maintenance.create(req.body);
    res.status(201).json(maintenance);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
},

    updateMaintenance: async (req, res) => {
        try {
            const { id_maintenance } = req.params;
            const {
                date_debut, date_fin, type_intervention, numero_or, outils,
                description, solution_appliquee, status, code_agence, matricule,
                id_logiciel, id_materiel
            } = req.body;

            const maintenance = await Maintenance.findByPk(id_maintenance);
            if (!maintenance) {
                return res.status(404).json({ message: 'Maintenance non trouvée' });
            }

            // Nettoyage pour update aussi
            const cleanType = type_intervention
                ?.replace(/[\u2000-\u200F\u2028\u2029]/g, '')
                .trim();

            // Vérifications contraintes
            if (cleanType === 'par mission' && !numero_or) {
                return res.status(400).json({ message: 'numero_or requis pour "par mission"' });
            }
            if (cleanType === 'à distance' && !outils) {
                return res.status(400).json({ message: 'outils requis pour "à distance"' });
            }

            await maintenance.update({
                date_debut, date_fin, 
                type_intervention: cleanType,
                numero_or, outils, description, 
                solution_appliquee, status, 
                code_agence, matricule, id_logiciel, id_materiel
            });
            
            res.json({ message: 'Maintenance mise à jour', maintenance });
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    },

    deleteMaintenance: async (req, res) => {
        try {
            const { id_maintenance } = req.params;
            const maintenance = await Maintenance.findByPk(id_maintenance);
            if (!maintenance) {
                return res.status(404).json({ message: 'Maintenance non trouvée' });
            }
            await maintenance.destroy();
            res.json({ message: 'Maintenance supprimée' });
        } catch (err) {
            res.status(400).json({ message: err.message });
        }
    }
};