const express = require('express');
const router = express.Router();

const db = require('../config/db');

router.get('/teste', async (req, res) => {
    try {
        await db.query('SELECT 1');

        res.json({
            status: 'Banco conectado'
        });

    } catch (error) {
        console.error('Erro ao conectar ao banco:', error);

        res.status(500).json({
            status: 'Erro na conexão com o banco'
        });
    }
});

module.exports = router;
