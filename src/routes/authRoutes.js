const express = require('express');
const authController = require("../controllers/authController");
const router = express.Router();

const db = require('../config/db');


router.post('/register', authController.registrar);

router.post('/login', authController.login);

module.exports = router;







// router.get('/teste', async (req, res) => {
//     try {
//         await db.query('SELECT 1');

//         res.json({
//             status: 'Banco conectado'
//         });

//     } catch (error) {
//         console.error('Erro ao conectar ao banco:', error);

//         res.status(500).json({
//             status: 'Erro na conexão com o banco'
//         });
//     }
// });