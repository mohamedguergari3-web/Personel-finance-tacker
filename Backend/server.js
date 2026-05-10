
require('dotenv').config();
require('./db/database'); // initialise les tables MySQL
const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/user');
const expenseRoutes = require('./routes/expenses');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());           // autorise toutes les origines (à restreindre en production)
app.use(express.json());   // parser le JSON du body

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/expenses', expenseRoutes);

// Route de test
app.get('/', (req, res) => {
  res.send('Finance API is running...');
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});