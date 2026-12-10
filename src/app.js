require('dotenv').config();
const express = require('express');
const db = require('./config/db');
 
const path = require('path');
const cors = require('cors');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const authRoutes = require('./routes/authRoutes');
const produtoRoutes = require('./routes/produtoRoutes');
 
const app = express();

if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new 
Error("Defina JWT_SECRET com pelo menos 32 caracteres no arquivo .env");
 
app.use(helmet());
app.use(cors(process.env.CORS_ORIGIN ? { origin: process.env.CORS_ORIGIN } : undefined));
app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/api', rateLimit ({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: 'draft-8',
    legacyHeaders: false
}));

app.use('/api/auth', authRoutes);

app.use('/api/produtos', produtoRoutes);

app.get("/teste", async (req, res) => {
    try {

        await db.execute('SELECT 1');
        res.status(200).json({ status: "Banco conectado" });

    } catch (error) {
        res.status(500).json({ status: error.message });
    }
});

app.use('/api', (req, res) => res.status(404).json({ erro: 'Rota não encontrada!' }));

app.use((error, req, res, next) => {

    console.error(error);

    if (res.headersSent) return next(error);

    res.status(500).json({ erro: 'Erro interno do servidor.' })

});
 
module.exports = app;