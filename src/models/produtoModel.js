
const db = require('../config/db');

const produtoModel = {
    async getAll() {
        const [rows] = await db.query(
            'SELECT id, nome, preco, qtd, categoria, created_at, updated_at FROM produtos ORDER BY id ASC'
        );
        return rows;
    },

    async getById(id) {
        const [rows] = await db.query(
            'SELECT id, nome, preco, qtd, categoria, created_at, updated_at FROM produtos WHERE id = ? LIMIT 1',
            [id]
        );
        return rows[0] || null;
    },

    // Verifica se já existe produto com esse nome
    async existePorNome(nome) {
        const [rows] = await db.query(
            'SELECT id FROM produtos WHERE nome = ? LIMIT 1',
            [nome]
        );
        return rows.length > 0;
    },

    async create({ nome, preco, qtd, categoria }) {
        const [result] = await db.query(
            'INSERT INTO produtos (nome, preco, qtd, categoria) VALUES (?, ?, ?, ?)',
            [nome, preco, qtd, categoria]
        );
        return result.insertId;
    },

    async update(id, data) {
        const allowedFields = ['nome', 'preco', 'qtd', 'categoria'];
        const fields = [];
        const values = [];

        for (const key of allowedFields) {
            if (data[key] !== undefined) {
                fields.push(`${key} = ?`);
                values.push(data[key]);
            }
        }

        if (fields.length === 0) {
            return false;
        }

        values.push(id);
        const [result] = await db.query(
            `UPDATE produtos SET ${fields.join(', ')} WHERE id = ?`,
            values
        );
        return result.affectedRows > 0;
    },

    async remove(id) {
        const [result] = await db.query(
            'DELETE FROM produtos WHERE id = ?',
            [id]
        );
        return result.affectedRows > 0;
    },

    async DuploNomeProd(nome, id) {

        const [rows] = await db.execute('SELECT id FROM produtos WHERE nome = ? AND id <> ? LIMIT 1', [nome, id]);

        return rows.length > 0;
    }
};

module.exports = produtoModel;
