# Docker Backend — ADO 02

## Sobre o projeto

Este projeto tem como objetivo desenvolver e executar uma aplicação backend utilizando Node.js e Express, com o Docker como ferramenta de conteinerização.

A atividade explora conceitos de desenvolvimento backend, criação de APIs e utilização de containers para padronizar o ambiente de execução e facilitar a implantação da aplicação.

## Objetivos

- Desenvolver um backend utilizando Node.js.
- Implementar endpoints HTTP utilizando Express.
- Aplicar conceitos de conteinerização com Docker.
- Criar e executar uma imagem Docker.
- Disponibilizar a aplicação em um container.
- Testar os endpoints da API.

## Tecnologias utilizadas

- Node.js
- Express
- Docker
- JavaScript
- REST API

## Estrutura do projeto

```text
.
├── backend/
│   ├── src/
│   │   └── index.js
│   ├── package.json
│   └── package-lock.json
├── Dockerfile
├── .dockerignore
└── README.md
```

## Executando o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/Ana-Carla-Rio/ADO-02-Docker--Backend.git
```

### 2. Acessar a pasta do projeto

```bash
cd ADO-02-Docker--Backend
```

### 3. Construir a imagem Docker

```bash
docker build -t backend-docker .
```

### 4. Executar o container

```bash
docker run -d -p 3000:3000 --name backend-container backend-docker
```

## Endpoints

### GET /

Endpoint principal para verificar se o backend está executando.

**Resposta esperada:**

```text
Backend Docker funcionando!
```

### GET /api/status

Endpoint para verificar o status da API.

**Resposta esperada:**

```json
{
  "status": "online",
  "mensagem": "API funcionando corretamente"
}
```

## Testando a aplicação

A aplicação pode ser testada pelo navegador ou por ferramentas como Postman e curl.

### Teste da rota principal

```bash
curl http://localhost:3000/
```

### Teste de status

```bash
curl http://localhost:3000/api/status
```

## Docker

O Docker é utilizado para empacotar a aplicação e suas dependências em uma imagem, permitindo executar o backend em um ambiente isolado e reproduzível.

### Verificar containers ativos

```bash
docker ps
```

### Parar o container

```bash
docker stop backend-container
```

### Iniciar novamente

```bash
docker start backend-container
```

### Remover o container

```bash
docker rm backend-container
```

## Aprendizados

Durante o desenvolvimento, são explorados conceitos relacionados a:

- Estruturação de aplicações backend.
- Desenvolvimento de APIs HTTP.
- Utilização do Express.
- Criação de imagens Docker.
- Gerenciamento de containers.
- Portas e comunicação entre ambiente local e container.

## Autora

**Ana Carla Rio**

Estudante de Gestão da Tecnologia da Informação.

GitHub: [Ana-Carla-Rio](https://github.com/Ana-Carla-Rio)
