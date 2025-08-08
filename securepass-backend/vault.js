
const express = require('express');
const jwt = require('jsonwebtoken');
const db = require('./db');
require('dotenv').config();

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET;

// Auth middleware
router.use((req, _, next) => {
  const auth = req.headers.authorization?.split(' ')[1];
  if (!auth) return res.status(401).end();
  try {
    req.user = jwt.verify(auth, JWT_SECRET);
    next();
  } catch {
    res.status(403).end();
  }
});

// Get vault
router.get('/', (req, res) => {
  const rows = db.prepare('SELECT website,username,password FROM vault WHERE user_id = ?')
                 .all(req.user.id);
  res.json(rows);
});

// Save credential
router.post('/', (req, res) => {
  const { website, username, password } = req.body;
  db.prepare('INSERT INTO vault (user_id,website,username,password) VALUES (?,?,?,?)')
    .run(req.user.id, website, username, password);
  res.json({ message: 'Saved' });
});

module.exports = router;
