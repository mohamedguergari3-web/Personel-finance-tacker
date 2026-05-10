const db = require('../db/database');

// Lister toutes les dépenses de l'utilisateur connecté
exports.getExpenses = async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT id, date, category, description, amount FROM expenses WHERE user_id = ? ORDER BY date DESC',
      [req.userId]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// Ajouter une dépense
exports.addExpense = async (req, res) => {
  const { date, category, description, amount } = req.body;
  if (!date || !category || !description || amount === undefined || amount <= 0) {
    return res.status(400).json({ error: 'Missing or invalid fields' });
  }

  try {
    const [result] = await db.execute(
      'INSERT INTO expenses (user_id, date, category, description, amount) VALUES (?, ?, ?, ?, ?)',
      [req.userId, date, category, description, amount]
    );
    res.status(201).json({
      id: result.insertId,
      date,
      category,
      description,
      amount
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// Supprimer une dépense
exports.deleteExpense = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.execute(
      'DELETE FROM expenses WHERE id = ? AND user_id = ?',
      [id, req.userId]
    );
    if (result.affectedRows === 0) return res.status(404).json({ error: 'Expense not found' });
    res.json({ message: 'Expense deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// Supprimer toutes les dépenses + remettre le salaire à zéro
exports.clearExpenses = async (req, res) => {
  try {
    await db.execute('DELETE FROM expenses WHERE user_id = ?', [req.userId]);
    await db.execute('UPDATE users SET salary = 0 WHERE id = ?', [req.userId]);
    res.json({ message: 'All data cleared' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};