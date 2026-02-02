// server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { Pool } = require('pg');

// ----------------------
// ⚡ PostgreSQL pool
// ----------------------
const pool = new Pool({
  host: 'localhost',
  user: 'postgres',           // ton utilisateur PostgreSQL
  database: 'rif_stages',     // nom de ta BDD
  password: 'Yamine365',      // ton mot de passe
  port: 5432
});

// ----------------------
// ⚡ Express setup
// ----------------------
const app = express();
const PORT = process.env.PORT || 5000;
app.use(cors());
app.use(express.json());

// ----------------------
// 🔑 JWT helper
// ----------------------
const generateToken = (user) => 
  jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    process.env.JWT_SECRET || 'secretkey', // mettre une vraie clé en prod
    { expiresIn: '1h' }
  );

// ----------------------
// 🔐 LOGIN
// ----------------------
app.post('/api/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email]
    );

    if (result.rows.length === 0)
      return res.status(401).json({ message: 'Invalid credentials' });

    const user = result.rows[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match)
      return res.status(401).json({ message: 'Invalid credentials' });

    const token = generateToken(user);
    res.json({ token, role: user.role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ----------------------
// 👤 REGISTER (USER ONLY)
// ----------------------
app.post('/api/register', async (req, res) => {
  const { email, password } = req.body;

  // Bloquer les emails admin
  if (
    email.toLowerCase().includes('admin') ||
    email.toLowerCase().endsWith('@grouperif.com')
  ) {
    return res.status(403).json({ message: 'Admin registration not allowed' });
  }

  try {
    // Vérifier si l'email existe déjà
    const existing = await pool.query(
      'SELECT id FROM users WHERE email = $1',
      [email]
    );

    if (existing.rows.length > 0)
      return res.status(400).json({ message: 'Email already exists' });

    // Hasher le mot de passe
    const hashed = await bcrypt.hash(password, 10);

    // Insérer l'utilisateur
    const insert = await pool.query(
      'INSERT INTO users (email, password, role) VALUES ($1, $2, $3) RETURNING *',
      [email, hashed, 'USER']
    );

    const user = insert.rows[0];
    const token = generateToken(user);

    res.json({ token, role: user.role });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// ----------------------
// ⚡ START SERVER
// ----------------------
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
