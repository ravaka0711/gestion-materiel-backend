const { Agence, Region, Materiel, Maintenance, UtiliseLogiciel } = require('../models');

module.exports = {
    getAllAgences: async (req, res) => {
        try {
            const agences = await Agence.findAll({ include: ['Region']});
            res.json(agences);
        } catch (err) {
        res.status(500).json({ message: err.message });
    }
},

getAgenceById: async (req, res) => {
    try {
        const { code_agence } = req.params;
        const agence = await Agence.findByPk(code_agence, { include: ['Region']});
        if (!agence) {
            return res.status(404).json({ message: 'Agence non trouvée' });
        }
        res.json(agence);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
},

createAgence: async (req, res) => {
    try {
        const { code_agence, nom_agence, adresse, id_region } = req.body;

        const existingAgence = await Agence.findByPk(code_agence);
        if (existingAgence) {
            return res.status(400).json({ message: 'Une agence avec ce code existe déjà'});
        }

        const region = await Region.findByPk(id_region);
        if (!region) {
            return res.status(400).json({ message: 'Région non trouvée' });
        }

        const agence = await Agence.create({ 
            code_agence,
            nom_agence,
            adresse,
            id_region,
        });

        const agenceWithRegion = await Agence.findByPk(code_agence, {
        include: [
          {
            model: Region,
            attributes: ['id_region', 'nom_region'], // Inclure uniquement id_region et nom_region
          },
        ],
      });

        res.status(201).json({ message: 'Agence créée avec succès', agence: agenceWithRegion });

    } catch (err) {
      console.error('Erreur createAgence:', err);
      res.status(400).json({ message: err.message });
    }
},

updateAgence: async (req, res) => {
    try {
        const { code_agence } = req.params;
        const { nom_agence, adresse, id_region } = req.body;

        const agence = await Agence.findByPk(code_agence);
        if (!agence) {
            return res.status(404).json({ message: 'Agence non trouvée' });
        }

        if (id_region) {
            const region = await Region.findByPk(id_region);
            if (!region) {
                return res.status(400).json({ message: 'Région non trouvée' });
            }
        }

        await agence.update({ nom_agence, adresse, id_region });

        const updatedAgence = await Agence.findByPk(code_agence, {
        include: [
          {
            model: Region,
            attributes: ['id_region', 'nom_region'],
          },
        ],
      });

        res.json({ message: 'Agence mise à jour avec succès', agence: updatedAgence });
    } catch (err) {
      console.error('Erreur updateAgence:', err);
      res.status(400).json({ message: err.message });
    }
},

deleteAgence: async (req, res) => {
    try {
        const { code_agence } = req.params;
        const agence = await Agence.findByPk(code_agence);
        if (!agence) {
            return res.status(404).json({ message: 'Agence non trouvée' });
        }

        const [materiels, maintenances, utiliseLogiciels] = await Promise.all([
            Materiel.findAll({ where: { code_agence } }),
            Maintenance.findAll({ where: { code_agence } }),
            UtiliseLogiciel.findAll({ where: { code_agence } }),
            
        ]);
    if (materiels.length > 0 || maintenances.length > 0 || utiliseLogiciels.length > 0) {
      return res.status(400).json({
        message: 'Impossible de supprimer l\'agence : elle est associée à des matériels, maintenances ou logiciels',
      });
    }

    await agence.destroy();
    res.json({ message: 'Agence supprimée avec succès' });
  } catch (err) {
      console.error('Erreur deleteAgence:', err);
      res.status(400).json({ message: err.message });
    }
},

};