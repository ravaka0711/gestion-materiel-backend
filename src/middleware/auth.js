const jwt = require('jsonwebtoken');

const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ message: 'Accès refusé, token manquant' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ message: 'Token invalide' });
  }
};

const restrictToResponsable = (req, res, next) => {
  if (req.user.fonction !== 'responsable') {
    return res.status(403).json({ message: 'Accès interdit : réservé aux responsables' });
  }
  next();
};

module.exports = { auth, restrictToResponsable };