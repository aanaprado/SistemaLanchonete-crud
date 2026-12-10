// Importa o Express para criar um roteador para os endpoints de produtos.
const express = require('express');

 
// Importa as funções do controller que listam, cadastram, editam e excluem produtos.
const produtoController = require('../controllers/produtoController');

// Importa o middleware que verifica se a requisição possui um token válido.
const autenticar = require('../middlewares/auth');

// Cria um roteador para agrupar as rotas relacionadas a produtos.
const router = express.Router();

// Executa a autenticação antes de qualquer rota definida abaixo.
router.use(autenticar);

// GET /api/produtos chama o controller para listar os produtos.
router.get('/', produtoController.listar);

// POST /api/produtos chama o controller para cadastrar um produto.
router.post('/', produtoController.cadastrar);

// PUT /api/produtos/:id chama o controller para atualizar o produto indicado pelo ID.
router.put('/:id', produtoController.atualizar);

// DELETE /api/produtos/:id chama o controller para excluir o produto indicado pelo ID.
router.delete('/:id', produtoController.excluir);

// Exporta o roteador para src/app.js registrá-lo na aplicação.
module.exports = router;