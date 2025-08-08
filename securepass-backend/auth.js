
const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('./db');
require('dotenv').config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

// Register
router.post('/register', async (req, res) => {
  const { email, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  try {
    db.prepare('INSERT INTO users (email,password) VALUES (?,?)').run(email, hashed);
    res.json({ message: 'Registered' });
  } catch {
    res.status(400).json({ message: 'User exists' });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  if (!user || !(await bcrypt.compare(password, user.password)))
    return res.status(401).json({ message: 'Invalid creds' });
  const token = jwt.sign({ id: user.id }, JWT_SECRET);
  res.json({ token });
});

module.exports = router;
