const logger = require('../utils/logger'); // Assumes a logger utility (see below)

const errorHandler = (err, req, res, next) => {
  // Log the error for debugging (in development only)
  if (process.env.NODE_ENV !== 'production') {
    logger.error({
      message: err.message,
      stack: err.stack,
      method: req.method,
      url: req.url,
      user: req.user ? req.user.matricule : 'unauthenticated',
    });
  }

  // Handle specific Sequelize errors
  if (err.name === 'SequelizeValidationError') {
    return res.status(400).json({
      message: 'Erreur de validation',
      errors: err.errors.map(e => ({
        field: e.path,
        message: e.message,
      })),
    });
  }

  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(400).json({
      message: 'Violation de contrainte d\'unicité',
      errors: err.errors.map(e => ({
        field: e.path,
        message: e.message,
      })),
    });
  }

  if (err.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({
      message: 'Violation de contrainte de clé étrangère',
      details: `La valeur fournie pour ${err.index} est invalide ou n'existe pas`,
    });
  }

  // Handle specific HTTP errors
  if (err.message === 'Token invalide') {
    return res.status(401).json({ message: 'Token JWT invalide' });
  }

  if (err.message === 'Accès refusé, token manquant') {
    return res.status(401).json({ message: 'Authentification requise' });
  }

  if (err.message.includes('Accès interdit')) {
    return res.status(403).json({ message: err.message });
  }

  // Handle generic errors
  res.status(err.status || 500).json({
    message: err.message || 'Une erreur serveur est survenue',
  });
};

module.exports = errorHandler;