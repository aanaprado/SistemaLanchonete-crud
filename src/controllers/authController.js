 
const usuarioModel = require('../models/usuarioModel'); // grava e consulta usuario
const bcrypt = require('bcryptjs'); // gera hash de senhas e compara
const jwt = require('jsonwebtoken'); //  cria e valida tokens
 
 
// cria função de token  de autenticação para o usuário
 
function genereteToken(usuario) {
    // retornar a assinatura do token metodo sign do jwt
    const token = jwt.sign(
        //defina o identificado do ususaio (atraves do objeto) como subject e inclui nome email no token
        {
            sub: usuario.id,
            nome: usuario.nome,
            email: usuario.email
        },
        //USA CHAVE SECRETA jwt configurada NAS vARIAVEIS DE AMBIENTE
        process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' }
    )
 
    return token;
 
};
 
 
// função assincrona que registra e trata  a requisição para cadastrar uma nova conta deve receber os parametross , req res e next
 
async function cadastrarUser(req, res, next) {
 
    const body = req.body && typeof req.body === 'object' ? req.body : {};
 
    // Aceita o nome apenas como texto e remove espaços das extremidades.
    const nome = typeof body.nome === 'string' ? body.nome.trim() : '';
 
    // Aceita o e-mail como texto, remove espaços e converte para minúsculas.
    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
 
    // Aceita a senha apenas como texto; não remove espaços, pois podem fazer parte dela.
    const senha = typeof body.senha === 'string' ? body.senha : '';
 
    // rejeita nome vazio ou com mais de 100 caracteres e encaraa a requisicao http
    if (!nome || nome.length > 100) return res.status(400).json({ erro: "Informe um nome valido" })
 
    //verifica formato  básico do email e  limita seu seu tamanho a 190 caracteres
    if (email.length > 190 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ erro: "informe um email valido" });
 
    if (senha.length < 8 || senha.length > 72) return res.status(400).json({ erro: "Senha deve ter entre 8 e 72 caracteres" });
 
    //iniciao operações que que podem falhar ao consultar o banco ou comparar a senha.
 
    try {
        // procura no banco um ususario que já esteja usado este e-mail
        const existente = await usuarioModel.getByEmail(email);
 
        if (existente) return res.status(400).json({ erro: ' este email ja esta cadastrado' });
 
 
        // gera um hash seguro da senha
        const hash = await bcrypt.hash(senha, 12);
 
        //pede ao model para salvar nome, email e hash; o ID criado no banco.
 
        const id = await usuarioModel.create({nome, email, senha: hash});
 
        //montar os dados publicos do usuaio, sem incluir a senha ou o hash
        const usuario = {id, nome, email};
 
        //responde HTTP 201 com o token recem-criado e nome para a interface
 
        res.status(201).json({token:genereteToken(usuario),nome});
       
 
    } catch (erro) {
        next(erro);
    };
 
};

async function login(req, res, next) {
    const body = req.body && typeof req.body === 'object' ? req.body : {};

    const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
    const senha = typeof body.senha === 'string' ? body.senha : '';

    if (!email || !senha) {
        return res.status(400).json({ erro: 'Informe e-mail e senha.' });
    }

    try {
        const usuario = await usuarioModel.getByEmail(email);
        if (!usuario) {
            return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
        }

        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        if (!senhaValida) {
            return res.status(401).json({ erro: 'E-mail ou senha inválidos.' });
        }

        return res.status(200).json({
            token: genereteToken(usuario),
            nome: usuario.nome
        });
    } catch (erro) {
        return next(erro);
    }
}

module.exports = {
    registrar: cadastrarUser,
    cadastrarUser,
    login
};
 