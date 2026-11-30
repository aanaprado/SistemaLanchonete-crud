const path = require('path');
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');

const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(helmet());
app.use(cors(process.env.CORS_ORIGIN ? { origin: process.env.CORS_ORIGIN } : undefined));
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/', authRoutes);

module.exports = app;
