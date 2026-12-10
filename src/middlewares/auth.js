const jwt = require('jsonwebtoken');
require('dotenv').config();

function authenticar(req, res, next) {

    const authorization = req.headers.authorization || "";

    const [schema, token] = authorization.split(' ');

    if (schema !== 'Bearer' || !token) return res.status(401).json({ erro: 'Token não enviado!' });
    try {

        req.usuario = jwt.verify(token, process.env.JWT_SECRET);

        return next();
    } catch (error) {

        return res.status(401).json({ erro: 'Token inválido ou expirado!' });
    }

}

module.exports = authenticar;