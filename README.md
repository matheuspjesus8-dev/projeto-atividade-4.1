Sistema de Cadastro de Clientes
Atividade 04.1 — Front-End Interativo Integrado à API REST

Projeto desenvolvido para a Atividade 04.1 do SENAI Candeias, com o objetivo de integrar uma interface web à API REST desenvolvida nas etapas anteriores.

A aplicação permite realizar as operações de CRUD de clientes através do navegador, utilizando HTML5, CSS3, JavaScript e Fetch API, com persistência dos dados no banco de dados MySQL.

Informações acadêmicas

Instituição: SENAI Candeias
Professor Orientador: Adalberto Santana

Funcionalidades

O sistema permite realizar as quatro operações do CRUD:

CREATE: cadastrar novos clientes;
READ: listar clientes cadastrados;
UPDATE: editar os dados de um cliente;
DELETE: excluir um cliente.

Os dados cadastrados pelo Front-End são enviados para a API REST e armazenados no MySQL.

Tecnologias utilizadas
Front-End
HTML5
CSS3
JavaScript
Fetch API
Back-End
Node.js
Express
CORS
API REST
Banco de dados
MySQL
mysql2
Ferramentas
Visual Studio Code
MySQL
Postman
Git
GitHub
Estrutura do projeto

projeto-sistema/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── clienteController.js
│   │
│   └── routes/
│       └── clienteRoutes.js
│
├── database/
│   └── script.sql
│
├── frontend/
│   ├── css/
│   │   └── style.css
│   │
│   ├── js/
│   │   └── script.js
│   │
│   └── index.html
│
├── postman/
│   └── collection.json
│
├── package.json
├── package-lock.json
├── server.js
└── README.md

Banco de dados

O sistema utiliza o banco de dados:

empresa_db


A tabela utilizada é:

clientes

Estrutura da tabela
Campo	Tipo	Descrição
id	INT	Identificador do cliente
nome	VARCHAR(100)	Nome do cliente
email	VARCHAR(100)	E-mail do cliente
Script SQL

O banco pode ser criado utilizando o arquivo:

database/script.sql


Conteúdo:

CREATE DATABASE IF NOT EXISTS empresa_db;

USE empresa_db;

CREATE TABLE IF NOT EXISTS clientes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL
);

INSERT INTO clientes (nome, email)
VALUES ('Orivaldo Silva', 'orivaldosilvaneto@gmail.com');

SELECT * FROM clientes;

Como executar o projeto
1. Pré-requisitos

É necessário ter instalado:

Node.js
MySQL
Git
2. Instalar as dependências

Abra o terminal na pasta principal do projeto e execute:

npm install


Caso necessário, instale as dependências:

npm install express cors mysql2

3. Configurar o banco de dados

Abra o MySQL e execute o arquivo:

database/script.sql


Isso irá criar:

empresa_db
└── clientes


Verifique também as configurações da conexão no arquivo:

backend/config/db.js

4. Inicializar o Back-End

Na pasta principal do projeto, execute:

node server.js


O terminal deverá apresentar uma mensagem indicando que o servidor foi iniciado na porta 3000 e que o banco de dados foi conectado.

5. Abrir a aplicação no navegador

Depois de iniciar o servidor, abra:

http://localhost:3000


A interface do sistema será carregada no navegador.

Rotas da API

A API possui as seguintes rotas:

Método	Endpoint	Operação
GET	/api/clientes	Listar clientes
POST	/api/clientes	Cadastrar cliente
PUT	/api/clientes/:id	Atualizar cliente
DELETE	/api/clientes/:id	Excluir cliente
Integração Front-End + API + MySQL

O funcionamento do sistema ocorre da seguinte forma:

Usuário
   ↓
Interface Front-End
   ↓
JavaScript
   ↓
Fetch API
   ↓
API REST
   ↓
Controller
   ↓
MySQL
   ↓
Resposta da API
   ↓
Atualização da interface


Dessa forma, o usuário consegue realizar todas as operações do CRUD diretamente pelo navegador, sem precisar utilizar o Postman.

Demonstração Visual

A demonstração deve apresentar o funcionamento do sistema de ponta a ponta.

Operações demonstradas
Cadastro de um cliente pelo Front-End;
Persistência do cliente no MySQL;
Atualização da lista de clientes na tela;
Edição de um cliente;
Exclusão de um cliente.
GIF da aplicação

Após gravar o GIF da demonstração, coloque o arquivo dentro do projeto, por exemplo:

frontend/
└── demonstracao.gif


Depois adicione ao README:

![Demonstração do sistema](frontend/demonstracao.gif)

Demonstração do CRUD

Durante a demonstração, o sistema deverá apresentar:

1. CREATE

O usuário preenche o formulário:

Nome: João Silva
E-mail: joao@email.com


e clica em Cadastrar Cliente.

O registro é enviado para a API e armazenado no MySQL.

2. READ

Após o cadastro, o cliente aparece automaticamente na tabela da aplicação.

3. UPDATE

O usuário seleciona Editar, altera os dados e salva as alterações.

4. DELETE

O usuário seleciona Excluir e o registro é removido do banco de dados e da tabela.

Testes realizados

Foram realizados testes das principais funcionalidades:

 Conexão com o banco MySQL;
 Cadastro de clientes;
 Listagem de clientes;
 Atualização de clientes;
 Exclusão de clientes;
 Comunicação entre Front-End e API;
 Persistência dos dados no MySQL;
 Atualização da interface após as operações.
Entregáveis da Atividade 04.1

O projeto contempla os requisitos solicitados:

 Repositório GitHub atualizado;
 Pasta backend/;
 Pasta frontend/;
 Banco de dados MySQL;
 Operações CRUD;
 Interface web;
 Integração utilizando Fetch API;
 README com instruções de execução;
 GIF ou vídeo curto demonstrando o sistema funcionando de ponta a ponta.
Instituição

SENAI Candeias

Professor Orientador

Adalberto Santana

Atividade

Atividade 04.1 — Front-End Interativo Integrado à API REST
