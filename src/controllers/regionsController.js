const { Region, Agence } = require('../models');

module.exports = {
  getAllRegions: async (req, res) => {
  try {
    const regions = await Region.findAll();
    res.json(regions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
},

// Récupérer une région par ID
  getRegionById: async (req, res) => {
  try {
    const { id_region } = req.params;
    const region = await Region.findByPk(id_region);
    if (!region) {
      return res.status(404).json({ message: 'Région non trouvée' });
    }
    res.json(region);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
},

// Créer une nouvelle région
  createRegion: async (req, res) => {
  try {
    const { id_region, nom_region } = req.body;

    // Vérifier si l'ID ou le nom existe déjà
    const existingRegion = await Region.findOne({
      where: { nom_region },
    });
    if (existingRegion) {
      return res.status(400).json({ message: 'Une région avec ce nom existe déjà' });
    }

    const region = await Region.create({ id_region, nom_region });
    res.status(201).json({ message: 'Région créée avec succès', region });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
},

// Mettre à jour une région
  updateRegion: async (req, res) => {
  try {
    const { id_region } = req.params;
    const { nom_region } = req.body;

    const region = await Region.findByPk(id_region);
    if (!region) {
      return res.status(404).json({ message: 'Région non trouvée' });
    }

    // Vérifier si le nouveau nom est déjà utilisé par une autre région
    if (nom_region && nom_region !== region.nom_region) {
      const existingRegion = await Region.findOne({ where: { nom_region } });
      if (existingRegion) {
        return res.status(400).json({ message: 'Une région avec ce nom existe déjà' });
      }
    }

    await region.update({ nom_region });
    res.json({ message: 'Région mise à jour avec succès', region });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
},

// Supprimer une région
  deleteRegion: async (req, res) => {
  try {
    console.log('Tentative de suppression de région:', req.params.id);
    const { id_region } = req.params;
    const region = await Region.findByPk(id_region);
    if (!region) {
      return res.status(404).json({ message: 'Région non trouvée' });
    }
    // Vérifier si des agences sont rattachées
    const agence = await Agence.findOne({ where: { id_region: id_region } });
    if (agence) {
      return res.status(400).json({ message: 'Impossible de supprimer la région, des agences sont rattachées' });
    }
    await region.destroy();
    res.json({ message: 'Région supprimée avec succès' });
  } catch (err) {
    console.error('Erreur deleteRegion:', err);
    if (err.name === 'SequelizeForeignKeyConstraintError') {
      return res.status(400).json({ message: 'Impossible de supprimer la région, des agences sont rattachées' });
    }
    res.status(500).json({ message: err.message });
 
 }
  },

  getAgencesByRegion: async (req, res) => {
    try {
      const { id_region } = req.params;
      console.log('Récuprération des agences pour la région:', id_region);
      const region = await Region.findByPk(id_region);
      if (!region) {
        return res.status(404).json({ message: 'Région non trouvée' });
      }
    
    const agences = await Agence.findAll({
      where: { id_region },
      include: [
        {
          model: Region,
          attributes: ['id_region', 'nom_region'],
        },
      ],
    });
    res.json({
        message: 'Agences récupérées avec succès',
        region: { id_region: region.id_region, nom_region: region.nom_region },
        agences,
      });
    } catch (err) {
      console.error('Erreur getAgencesByRegion:', err);
      res.status(500).json({ message: err.message });
    }
  },
};
