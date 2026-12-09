// Importa o arquivo produtoModel que contém as funções que acessam o banco de dados
const produtoModel = require('../models/produtoModel');

const PRECO_MAXIMO = 99999999.99;

/** Converte um valor recebido para número, evitando coerção silenciosa de vazio, null ou booleano para 0/1. */
function converterNumero(valor) {
    if (valor === null || typeof valor === 'boolean' || (typeof valor === 'string' && valor.trim() === '')) {
        return NaN;
    }
    return Number(valor);
}

// Função responsável por validar os dados recebidos do produto
/** Valida e sanitiza os campos de um produto retornando `{ erro }` ou `{ nome, preco, qtd, categoria }`. */
function validarProduto(dados) {
    const body = dados && typeof dados === 'object' ? dados : {};

    // Verifica se o nome é uma string, Se for, remove espaços extras do início e do fim, Se não for, atribui uma string vazia
    const nome = typeof body.nome === 'string' ? body.nome.trim().toLowerCase() : '';

    // Verifica se a categoria existe e é uma string válida e Caso contrário, define "Salgado" como categoria padrão
    const categoria = typeof body.categoria === 'string' && body.categoria.trim()
        ? body.categoria.trim()
        : 'Não informado';

    // Converte o valor recebido para número
    const preco = converterNumero(body.preco);

    // Converte a quantidade recebida para número
    const qtd = converterNumero(body.qtd);

    // Verifica se o nome está vazio ou possui mais de 100 caracteres
    if (!nome || nome.length > 100) {
        return { erro: 'Informe um nome válido com até 100 caracteres.' };
    }

    // Verifica se o preço é um número válido (Number.isFinite()), Não pode ser negativo e não pode ultrapassar o valor máximo definido
    if (!Number.isFinite(preco) || preco < 0 || preco > PRECO_MAXIMO) {
        return { erro: `Informe um preço válido entre 0 e ${PRECO_MAXIMO}.` };
    }

    // Verifica se a quantidade é um número inteiro (Number.isInteger()) e Também não pode ser negativa
    if (!Number.isInteger(qtd) || qtd < 0) {
        return { erro: 'Informe uma quantidade válida ou um número maior ou igual a 0.' };
    }

    // Verifica se a categoria possui até 50 caracteres
    if (categoria.length > 50) {
        return { erro: 'A categoria deve ter no máximo 50 caracteres.' };
    }
    // Retorna os dados já tratados e validados
    return {
        produto: { nome, preco, qtd, categoria }
    };
};

// Função que valida o ID recebido pela URL
function validarID(valor) {

    // Converte o ID para número
    const id = Number(valor);

    console.log(id);

    //verifica se o ID é um número inteiro, seguro e maior que zero (isSafeInteger), 
    // se for válido retorna o ID
    //se não for retorna null isSafeInteger()
    return Number.isSafeInteger(id) && id > 0 ? id : null;

};

// Funçao assíncrona responsável por listar todos os produtos
async function listar(req, res, next) {
    try {
        /** Lista todos os produtos cadastrados no banco de dados. */
        async function listarProdutos(req, res, next) {
            try {
                const produtos = await produtoModel.getAll();
                return res.status(200).json(produtos);
            } catch (erro) {
                return next(erro);
            }
        }

        //Busca todos os produtos no banco
        const produtos = await produtoModel.getAll();

        //Retorna os produtos em formato JSON
        return res.status(200).json(produtos);

    } catch (erro) {
        return next(erro);
    }
}

// Função responsável por cadastrar um novo produto
async function cadastrar(req, res, next) {

    // Valida os dados recebidos do frontend
    const validacao = validarProduto(req.body);


    // Se existir erro de validação retorna status 400
    if (validacao.erro) {
        return res.status(400).json({ erro: validacao.erro });
    }
    //trycatch
    try {

        if(await produtoModel.existePorNome(validacao.produto.nome)) 
        return res.status(409).json({ erro: "Já existe um produto cadastrado com esse nome!"});

        // Salva o produto no banco e recebe o ID criado
        const id = await produtoModel.create(validacao.produto);

        // Retorna status 201 (Criado) e Retorna também os dados cadastrados
        return res.status(201).json({ id, ...validacao.produto });

    } catch (err) {
        // Encaminha o erro para tratamento next
        return next(err);
    }
}

// Função responsável por atualizar um produto existente

async function atualizar(req, res, next) {

    // Obtém o ID da url e valida
    const id = validarID(req.params.id);

    // Valida os novos dados enviados
    const validar = validarProduto(req.body);

    // Se o ID for inválido retorna erro
    if (!id) return res.status(400).json({ erro: "ID Inválido! "});

    // Se os dados estiverem inválidos retorna erro
    if (validar.erro) return res.status(400).json({ erro: validar.erro});
    //trycatch
    try {

        // Atualizar o produto no banco
        const atualizado = await produtoModel.update(id, validar.produto);

        // Verifica se encontrou o produto para atualizar
        if(!atualizado) return res.status(404).json({ erro: "Produto não encontrado"})
    } catch (err) {
        // Encaminha o erro para tratamento next
        return next(err);
    }
}

// Função responsável por excluir um produto existente

async function excluir(req, res, next) {

    //trycatch
    try {


    } catch (err) {
        // Encaminha o erro para tratamento next
        return next(err);
    }
}

const req = {

    params: {
        id: '90'
    },
    body: {
        nome:"mouse",
        preco: "90",
        qtd: "150",
        categoria: "Doces",
    }
};

const res = {
    status(codigo) {
        console.log("Status:", codigo);
        return this;
    },
    json(dados) {
        console.log("Resposta:", dados);
        return this;
    }
};

const next = (erro) => console.error(erro);

atualizar(req, res, next);
