const db = require('../db/database');

// Obtenir le salaire
exports.getSalary = async (req, res) => {
  try {
    const [rows] = await db.execute('SELECT salary FROM users WHERE id = ?', [req.userId]);
    if (rows.length === 0) return res.status(404).json({ error: 'User not found' });
    res.json({ salary: rows[0].salary });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};

// Mettre à jour le salaire
exports.updateSalary = async (req, res) => {
  const { salary } = req.body;
  if (salary === undefined || salary < 0) {
    return res.status(400).json({ error: 'Valid salary required' });
  }

  try {
    await db.execute('UPDATE users SET salary = ? WHERE id = ?', [salary, req.userId]);
    res.json({ salary });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
};