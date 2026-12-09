const jwt = require('jsonwebtoken');
require('dotenv').config();
const token = require('../utils/generateToken');

function authenticar(req, res){

    const authoriation = req.headers.authoriation || "";

    const [schema, token] = authoriation.split('');

    if (schema !== 'Bearer' || !token) return res.status(401).json({ erro: 'Token não enviado!'} );
    try{

       res.usuario = jwt.verify(token, process.env.JWT_SECRET);

        next();
    } catch (error){

        return res.status(401).json({ msg: 'Token inválido ou expirado!'})
    }

};

module.exports = authenticar;