# DOCUMENTAÇÃO DO BANCO DE DADOS – LANCHONETE

## 1. Objetivo

O objetivo deste documento é apresentar a estrutura do banco de dados da aplicação da lanchonete, descrevendo a finalidade de cada campo criado nas tabelas `usuarios` e `produtos`.

O banco de dados tem como finalidade armazenar as informações dos usuários que utilizam o sistema e dos produtos comercializados pela lanchonete.

## 2. Descrição dos Campos

### 2.1. Tabela: usuarios

A tabela `usuarios` é responsável por armazenar os dados dos usuários cadastrados no sistema, permitindo sua identificação e autenticação durante o login.

| Campo | Tipo | Finalidade |
|---|---|---|
| id | INT | Identificador único de cada usuário. É gerado automaticamente pelo banco de dados e utilizado como chave primária. |
| nome | VARCHAR(100) | Armazena o nome completo do usuário cadastrado no sistema. |
| email | VARCHAR(190) | Armazena o endereço de e-mail utilizado para realizar o login. Deve ser único, impedindo cadastros com e-mails repetidos. |
| senha | VARCHAR(255) | Armazena a senha do usuário de forma criptografada por meio do hash gerado pelo BCrypt, garantindo maior segurança das informações. |
| created_at | TIMESTAMP | Registra automaticamente a data e o horário em que o usuário foi cadastrado no sistema. |

### 2.2. Tabela: produtos

A tabela `produtos` é responsável por armazenar as informações dos produtos comercializados pela lanchonete, permitindo o controle de preços, quantidades em estoque e categorias.

| Campo | Tipo | Finalidade |
|---|---|---|
| id | INT | Identificador único de cada produto. É gerado automaticamente pelo banco de dados e utilizado como chave primária. |
| nome | VARCHAR(100) | Armazena o nome do produto comercializado pela lanchonete. |
| preco | DECIMAL(10,2) | Armazena o preço unitário do produto, permitindo valores com até duas casas decimais. |
| qtd | INT | Armazena a quantidade disponível de cada produto no estoque, permitindo o controle das unidades disponíveis. |
| categoria | VARCHAR(50) | Identifica a categoria à qual o produto pertence, como salgado, bebida, doce ou combo. |
| created_at | TIMESTAMP | Registra automaticamente a data e o horário em que o produto foi cadastrado no banco de dados. |
| updated_at | TIMESTAMP | Registra a data e o horário da última atualização realizada no cadastro do produto. Seu valor é atualizado automaticamente quando alguma informação é modificada. |

## 3. Restrições e Características dos Campos

Algumas configurações foram utilizadas para garantir a organização e a integridade dos dados armazenados:

- **PRIMARY KEY:** define o campo `id` como identificador único de cada registro.
- **AUTO_INCREMENT:** gera automaticamente um novo identificador para cada usuário ou produto cadastrado.
- **NOT NULL:** determina que determinados campos são obrigatórios e não podem receber valores nulos.
- **UNIQUE:** impede que o mesmo endereço de e-mail seja cadastrado mais de uma vez.
- **DEFAULT CURRENT_TIMESTAMP:** preenche automaticamente os campos de data e horário com o momento do cadastro.
- **ON UPDATE CURRENT_TIMESTAMP:** atualiza automaticamente o campo `updated_at` quando o registro do produto sofre alguma alteração.

## 4. Considerações Finais

A estrutura do banco de dados foi desenvolvida para atender às necessidades da aplicação da lanchonete, organizando as informações dos usuários e dos produtos em tabelas distintas.

A tabela `usuarios` permite armazenar os dados necessários para o cadastro e a autenticação dos usuários, enquanto a tabela `produtos` possibilita o gerenciamento dos produtos comercializados, incluindo preços, categorias e quantidades disponíveis em estoque.

Dessa forma, a estrutura criada oferece uma base para o funcionamento da aplicação e permite a realização de operações de cadastro, consulta, atualização e gerenciamento das informações.