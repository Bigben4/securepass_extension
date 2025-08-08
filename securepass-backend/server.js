const express = require('express');
const cors    = require('cors');
const auth    = require('./auth');
const vault   = require('./vault');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api', auth);
app.use('/api/vault', vault);

app.listen(5000, () => console.log('Backend listening on http://localhost:5000'));
