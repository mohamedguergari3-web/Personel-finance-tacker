const express = require('express');
const router = express.Router();
const expenseController = require('../controllers/expenseController');
const authMiddleware = require('../middleware/auth');

// Protection appliquée à toutes les routes suivantes
router.use(authMiddleware);

router.get('/', expenseController.getExpenses);
router.post('/', expenseController.addExpense);
router.delete('/:id', expenseController.deleteExpense);
router.delete('/', expenseController.clearExpenses);   // DELETE /api/expenses

module.exports = router;