require('dotenv').config();
const express = require('express');
const db = require('./config/db');

const path = require('path') ;
const cors = require('cors');
const helmet = require('helmet');
const { rateLimit } = require('express-rate-limit');
const authRoutes = require('./routes/authRoutes');
const ProdutosRoutes = require('./routes/produtoRoutes');

const app = express();

 
app.get("/teste", async (req, res) => {
    try {
 
        await db.execute('SELECT 1');
        res.status(200).json({ status: "Banco conectado" });
 
    } catch (error) {
        res.status(404).json({ status: error.message });
    }
});
 
module.exports = app; 