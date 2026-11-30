# Docker Backend — ADO 02

## Sobre o projeto

Este projeto tem como objetivo desenvolver e executar uma aplicação backend utilizando Node.js e Express, integrada a um banco de dados MySQL e conteinerizada com Docker.

A atividade explora conceitos de desenvolvimento backend, criação de APIs REST, integração com banco de dados relacional, construção de imagens Docker, execução de containers e comunicação entre serviços utilizando uma rede Docker.

## Objetivos

- Desenvolver um backend utilizando Node.js.
- Implementar endpoints HTTP utilizando Express.
- Criar uma API REST para gerenciamento de produtos.
- Integrar a aplicação com um banco de dados MySQL.
- Aplicar conceitos de conteinerização com Docker.
- Criar imagens Docker para o backend e o banco de dados.
- Executar containers independentes.
- Configurar uma rede Docker para comunicação entre containers.
- Testar endpoints de consulta e cadastro de produtos.

## Tecnologias utilizadas

- Node.js
- Express
- MySQL 8
- Docker
- JavaScript
- REST API
- MySQL2
- CORS

## Estrutura do projeto

```text
.
├── Dockerfile
├── Dockerfile.mysql
├── .dockerignore
├── .gitignore
├── README.md
├── db.js
├── index.js
├── init.sql
├── package.json
└── package-lock.json
```

## Arquitetura

A aplicação utiliza dois containers independentes, conectados por uma rede Docker chamada `loja-network`.

- **Backend:** aplicação Node.js utilizando Express, responsável pelas requisições HTTP e operações com produtos.
- **MySQL:** banco de dados responsável pelo armazenamento dos produtos.
- **Docker Network:** permite a comunicação entre o backend e o banco de dados utilizando os nomes dos containers.

### Fluxo da aplicação

```text
Cliente HTTP
     |
     v
Node.js + Express
     |
     v
Backend Container
     |
     | loja-network
     v
MySQL Container
     |
     v
Banco loja
     |
     v
Tabela Produto
```

## Banco de dados

O banco de dados utilizado é o MySQL 8.

### Banco

```sql
loja
```

### Tabela

```sql
Produto
```

A tabela Produto possui os seguintes campos:

| Campo | Tipo | Descrição |
|---|---|---|
| id | INT | Identificador do produto |
| nome | VARCHAR(255) | Nome do produto |
| preco | DECIMAL(10,2) | Preço do produto |

A estrutura e os dados iniciais são definidos no arquivo `init.sql`.

## Executando o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/Ana-Carla-Rio/ADO-02-Docker--Backend.git
```

### 2. Acessar a pasta do projeto

```bash
cd ADO-02-Docker--Backend
```

### 3. Construir a imagem do backend

```bash
docker build -t imagem-backend-loja .
```

### 4. Construir a imagem do MySQL

```bash
docker build -t imagem-mysql-loja -f Dockerfile.mysql .
```

### 5. Criar a rede Docker

```bash
docker network create loja-network
```

### 6. Executar o container MySQL

```bash
docker run -d --name mysql-container -p 3306:3306 imagem-mysql-loja
```

### 7. Conectar o MySQL à rede

```bash
docker network connect loja-network mysql-container
```

### 8. Executar o backend

```bash
docker run -d --name backend-container --network loja-network -p 3000:3000 imagem-backend-loja
```

## Endpoints

### GET /

Endpoint principal para verificar se o backend está executando.

**Resposta esperada:**

```text
Backend da Loja funcionando!
```

### GET /status

Endpoint para verificar o status da API.

**Resposta esperada:**

```json
{
  "status": "online",
  "servidor": "Node.js + Express",
  "banco": "MySQL"
}
```

### GET /listprod

Endpoint responsável por listar os produtos cadastrados no banco de dados.

**Exemplo de resposta:**

```json
[
  {
    "id": 1,
    "nome": "Mouse Gamer",
    "preco": "199.90"
  },
  {
    "id": 2,
    "nome": "Teclado Mecânico",
    "preco": "349.99"
  }
]
```

### POST /cadprod

Endpoint responsável pelo cadastro de produtos.

**Exemplo de requisição:**

```json
{
  "nome": "Headset Gamer",
  "preco": 259.90
}
```

**Resposta esperada:**

```json
{
  "mensagem": "Produto cadastrado com sucesso!",
  "id": 3,
  "nome": "Headset Gamer",
  "preco": 259.9
}
```

## Testando a aplicação

Os endpoints podem ser testados utilizando o terminal, navegador, Postman ou outras ferramentas de requisição HTTP.

### Testar a rota principal

```bash
curl http://localhost:3000/
```

### Testar status da API

```bash
curl http://localhost:3000/status
```

### Listar produtos

```bash
curl http://localhost:3000/listprod
```

### Cadastrar produto

```bash
curl -X POST http://localhost:3000/cadprod \
-H "Content-Type: application/json" \
-d '{"nome":"Headset Gamer","preco":259.90}'
```

## Docker

O Docker é utilizado para empacotar a aplicação e o banco de dados em containers independentes, proporcionando isolamento e facilitando a execução do ambiente.

### Verificar containers ativos

```bash
docker ps
```

### Ver todos os containers

```bash
docker ps -a
```

### Ver imagens criadas

```bash
docker images
```

### Ver logs do backend

```bash
docker logs backend-container
```

### Ver logs do MySQL

```bash
docker logs mysql-container
```

### Parar o backend

```bash
docker stop backend-container
```

### Parar o MySQL

```bash
docker stop mysql-container
```

### Iniciar novamente o backend

```bash
docker start backend-container
```

### Iniciar novamente o MySQL

```bash
docker start mysql-container
```

### Remover o container do backend

```bash
docker rm backend-container
```

### Remover o container do MySQL

```bash
docker rm mysql-container
```

## Rede Docker

A rede `loja-network` permite que os containers backend e MySQL se comuniquem.

O backend utiliza o nome `mysql-container` como hostname para acessar o banco de dados, evitando depender de endereços IP fixos.

## Aprendizados

Durante o desenvolvimento, foram explorados conceitos relacionados a:

- Estruturação de aplicações backend.
- Desenvolvimento de APIs REST.
- Utilização do Express.
- Conexão com banco de dados MySQL.
- Consultas SQL.
- Criação de imagens Docker.
- Gerenciamento de containers.
- Configuração de redes Docker.
- Comunicação entre containers.
- Mapeamento de portas.
- Testes de endpoints HTTP.
- Diagnóstico de erros de conexão e autenticação.

## Autora

**Ana Carla Rio**

Estudante de Gestão da Tecnologia da Informação.

GitHub: [Ana-Carla-Rio](https://github.com/Ana-Carla-Rio)
