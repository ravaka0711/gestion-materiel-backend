const { UtiliseLogiciel, Agence, Logiciel, Region } = require('../models');

module.exports = {
  getAllUtiliseLogiciel: async (req, res) => {
    try {
        const utiliseLogiciels = await UtiliseLogiciel.findAll({ include: ['Agence', 'Logiciel'] });
        res.json(utiliseLogiciels);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
},

  createUtiliseLogiciel: async (req, res) => {
    try {
        const { code_agence, id_logiciel } = req.body;

        const agence = await Agence.findByPk(code_agence);
        const logiciel = await Logiciel.findByPk(id_logiciel);
        if (!agence || !logiciel) {
            return res.status(400).json({ message: 'Agence ou logiciel non trouvé' });
        }

        const existing = await UtiliseLogiciel.findOne({ where: { code_agence, id_logiciel }});
        if (existing) {
            return res.status(400).json({ message: 'Cette relation existe déjà' });
        }

        const utiliseLogiciel = await UtiliseLogiciel.create({ code_agence, id_logiciel });
        res.status(201).json({ message: 'Relation créée avec succès', utiliseLogiciel });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
},

getAgencesByLogiciel: async (req, res) => {
    try {
        const { id_logiciel } = req.params;
        console.log(`Récupération des agences utilisant le logiciel: ${id_logiciel}`);
        const logicielAvecAgences = await Logiciel.findByPk(id_logiciel, {
            include: [
                {
                    model: Agence,
                    through: { attributes: [] },
                    include: [{
                        model: Region,
                        attributes: ['id_region', 'nom_region']
                    }],
                attributes: ['code_agence', 'nom_agence', 'adresse', 'id_region'],
                order: [['nom_agence', 'ASC']]
                }
            ]
        });
        if (!logicielAvecAgences) {
        return res.status(404).json({ message: '❌ Logiciel non trouvé' });
 }

      const agences = logicielAvecAgences.Agences || [];
      res.json({
      message: '✅ Agences utilisant ce logiciel récupérées avec succès',
      logiciel: {
      id_logiciel: logicielAvecAgences.id_logiciel,
      nom_logiciel: logicielAvecAgences.nom_logiciel,
      version: logicielAvecAgences.version
   },
  total_agences: agences.length, 
  agences
});


} catch (err) {
console.error('❌ Erreur getAgencesByLogiciel:', err);
res.status(500).json({ message: err.message });
}

},

getLogicielsByAgence: async (req, res) => {
  try {
    const { code_agence } = req.params;
    console.log(`📊 Récupération des logiciels pour agence code: ${code_agence}`);

    // ✅ UTILISER belongsToMany (dans l'autre sens)
    const agenceAvecLogiciels = await Agence.findByPk(code_agence, {
      include: [
        {
          model: Logiciel,
          through: { attributes: [] }, //** Exclure les champs de la table de jointure**
          attributes: ['id_logiciel', 'nom_logiciel', 'version', 'date_installation'],
          order: [['nom_logiciel', 'ASC']]
        },
        {
          model: Region, //** Région de l'agence**
          attributes: ['id_region', 'nom_region']
        }
      ]
    });

    if (!agenceAvecLogiciels) {
      return res.status(404).json({ message: '❌ Agence non trouvée' });
    }

    const logiciels = agenceAvecLogiciels.Logiciels || [];

    res.json({
      message: '✅ Logiciels utilisés par cette agence récupérées avec succès',
      agence: {
        code_agence: agenceAvecLogiciels.code_agence,
        nom_agence: agenceAvecLogiciels.nom_agence,
        adresse: agenceAvecLogiciels.adresse,
        Region: agenceAvecLogiciels.Region
      },
      total_logiciels: logiciels.length,
      logiciels
    });
  } catch (err) {
    console.error('❌ Erreur getLogicielsByAgence:', err);
    res.status(500).json({ message: err.message });
  }
},


  deleteUtiliseLogiciel: async (req, res) => {
    try {
        const { code_agence, id_logiciel } = req.params;
        const utiliseLogiciel = await UtiliseLogiciel.findOne({ where: {code_agence, id_logiciel } });
        if (!utiliseLogiciel) {
            return res.status(404).json({ message: 'Relation non trouvée' });
        }

        await utiliseLogiciel.destroy();
        res.json({ message: 'Relation supprimée avec succès' });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
},

};

