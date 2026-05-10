const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const authMiddleware = require('../middleware/auth');

// Toutes les routes ici nécessitent un token valide
router.get('/salary', authMiddleware, userController.getSalary);
router.put('/salary', authMiddleware, userController.updateSalary);

module.exports = router;