const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  // Récupération du header Authorization : "Bearer <token>"
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;   // on attache l'id utilisateur à la requête
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid token' });
  }
};