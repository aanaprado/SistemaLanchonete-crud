# Exemplos de Respostas

## Teste de Conexão

### GET

```http
http://localhost:3000/teste
```

### Sucesso (200)

```json
{
  "status": "Banco conectado"
}
```

---

# Cadastro de Usuário

## POST

```http
http://localhost:3000/api/auth/register
```

### Body

```json
{
  "nome": "Administrador",
  "email": "admin@senac.com",
  "senha": "123456"
}
```

### Sucesso (201)

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Erro: E-mail já cadastrado (409)

```json
{
  "erro": "E-mail já cadastrado."
}
```

### Erro: Dados inválidos (400)

```json
{
  "erro": "Informe um e-mail válido."
}
```

---

# Login

## POST

```http
http://localhost:3000/api/auth/login
```

### Body

```json
{
  "email": "admin@senac.com",
  "senha": "123456"
}
```

### Sucesso (200)

```json
{
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

### Erro: Usuário não encontrado (401)

```json
{
  "erro": "Credenciais inválidas."
}
```

### Erro: Senha incorreta (401)

```json
{
  "erro": "Credenciais inválidas."
}
```

---

# Listar Produtos

## GET

```http
http://localhost:3000/api/produtos
```

### Header

```http
Authorization: Bearer SEU_TOKEN
```

### Sucesso (200)

```json
[
  {
    "id": 1,
    "nome": "Cachorro-quente",
    "preco": 15.5,
    "qtd": 10,
    "categoria": "Lanches"
  }
]
```

### Erro: Token não enviado (401)

```json
{
  "erro": "Token não enviado!"
}
```

### Erro: Token inválido (401)

```json
{
  "erro": "Token inválido!"
}
```

---

# Cadastrar Produto

## POST

```http
http://localhost:3000/api/produtos
```

### Header

```http
Authorization: Bearer SEU_TOKEN
```

### Body

```json
{
  "nome": "Cachorro-quente",
  "preco": 15.50,
  "qtd": 10,
  "categoria": "Lanches"
}
```

### Sucesso (201)

```json
{
  "id": 1,
  "nome": "Cachorro-quente",
  "preco": 15.5,
  "qtd": 10,
  "categoria": "Lanches"
}
```

### Erro: Produto já existe (409)

```json
{
  "erro": "Já existe um produto com esse nome."
}
```

### Erro: Dados inválidos (400)

```json
{
  "erro": "Nome é obrigatório."
}
```

---

# Atualizar Produto

## PUT

```http
http://localhost:3000/api/produtos/1
```

### Body

```json
{
  "nome": "X-Salada",
  "preco": 25.50,
  "qtd": 8,
  "categoria": "Lanches"
}
```

### Sucesso (200)

```json
{
  "id": 1,
  "nome": "X-Salada",
  "preco": 25.5,
  "qtd": 8,
  "categoria": "Lanches"
}
```

### Erro: Produto não encontrado (404)

```json
{
  "erro": "Produto não encontrado."
}
```

---

# Excluir Produto

## DELETE

```http
http://localhost:3000/api/produtos/1
```

### Sucesso (200)

```json
{
  "mensagem": "Produto removido com sucesso."
}
```

### Erro: Produto não encontrado (404)

```json
{
  "erro": "Produto não encontrado."
}
```

---

# Erros de Autenticação

## Token não enviado

Status:

```http
401 Unauthorized
```

Resposta:

```json
{
  "erro": "Token não enviado!"
}
```

## Token inválido

Status:

```http
401 Unauthorized
```

Resposta:

```json
{
  "erro": "Token inválido!"
}
```

## Token expirado

Status:

```http
401 Unauthorized
```

Resposta:

```json
{
  "erro": "Token expirado."
}
```

---

# Erro de Limite de Requisições

Status:

```http
429 Too Many Requests
```

Resposta:

```json
{
  "erro": "Muitas requisições. Tente novamente mais tarde."
}
```

---

# Erro de Rota Não Encontrada

Status:

```http
404 Not Found
```

Resposta:

```json
{
  "erro": "Rota não encontrada."
}
```

---

# Erro Interno do Servidor

Status:

```http
500 Internal Server Error
```

Resposta:

```json
{
  "erro": "Erro interno do servidor."
}
```