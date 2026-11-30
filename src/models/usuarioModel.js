const db = require('../config/db');

const usuarioModel = {
    async getByEmail(email) {
        const [rows] = await db.query(
            'SELECT id, nome, email, senha, created_at FROM usuarios WHERE email = ? LIMIT 1',
            [email]
        );
        return rows[0] || null;
    },

    async create({ nome, email, senha }) {
        const [result] = await db.query(
            'INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)',
            [nome, email, senha]
        );
        return result.insertId;
    }
};

module.exports = usuarioModel;
