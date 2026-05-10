const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const authMiddleware = require('../middleware/auth');

// Routes publiques
router.get('/health', authController.health);
router.post('/register', authController.register);
router.post('/login', authController.login);

// Route protégée : vérifie le token et retourne l'utilisateur
router.get('/me', authMiddleware, authController.me);

module.exports = router;