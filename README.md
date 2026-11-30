# ADO#02 — Tutorial Docker: Gerar o Backend

## 1. Objetivo

Desenvolver e containerizar uma aplicação backend utilizando Node.js, Express e Docker, permitindo que a aplicação seja executada em um contêiner isolado, garantindo maior portabilidade e padronização do ambiente.

## 2. Tecnologias utilizadas

- Node.js
- Express
- JavaScript
- Docker
- Git e GitHub

## 3. Estrutura do projeto

```text
ADO-02-Docker-Backend/
├── .dockerignore
├── .gitignore
├── Dockerfile
├── index.js
├── package.json
├── package-lock.json
└── README.md
```

## 4. Desenvolvimento do Backend

O backend foi desenvolvido utilizando Node.js e o framework Express. A aplicação disponibiliza uma rota principal e um endpoint de status para verificar o funcionamento da API.

### Endpoint principal

`GET /`

Retorna uma mensagem indicando que o backend está funcionando.

### Endpoint de status

`GET /api/status`

Retorna informações em formato JSON, indicando o estado de funcionamento da API.

## 5. Containerização

A aplicação foi containerizada utilizando Docker, por meio de um Dockerfile responsável por definir a imagem base, o diretório de trabalho, a instalação das dependências, a cópia dos arquivos e a inicialização do servidor.

## 6. Construção da imagem

A imagem Docker foi construída utilizando o comando:

```bash
docker build -t backend-docker .
```

## 7. Execução do contêiner

O contêiner foi iniciado com o comando:

```bash
docker run -d -p 3000:3000 --name backend-container backend-docker
```

O mapeamento de portas permite acessar a aplicação pela porta 3000 do ambiente.

## 8. Verificação da execução

A execução do contêiner foi verificada por meio do comando:

```bash
docker ps
```

A imagem criada foi verificada com:

```bash
docker images
```

Os logs da aplicação foram consultados com:

```bash
docker logs backend-container
```

## 9. Teste da API

O endpoint de status foi testado com:

```bash
curl http://localhost:3000/api/status
```

Resultado esperado:

```json
{
  "status": "online",
  "mensagem": "API funcionando corretamente"
}
```

## 10. Resultado

O backend foi desenvolvido, teve sua imagem Docker construída e foi executado em um contêiner. Os testes confirmaram que a aplicação estava ativa, acessível e retornando as informações esperadas.

## 11. Repositório

Projeto desenvolvido e versionado utilizando GitHub.


