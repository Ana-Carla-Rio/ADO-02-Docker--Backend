const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Rota inicial
app.get('/', (req, res) => {
    res.send('Backend da Loja funcionando!');
});

// Cadastrar produto
app.post('/cadprod', (req, res) => {
    const { nome, preco } = req.body;

    if (!nome || preco === undefined || preco === null) {
        return res.status(400).json({
            erro: 'Nome e preço são obrigatórios.'
        });
    }

    const sql = 'INSERT INTO Produto (nome, preco) VALUES (?, ?)';

    db.query(sql, [nome, preco], (err, result) => {
        if (err) {
            console.error('Erro ao cadastrar produto:', err.message);

            return res.status(500).json({
                erro: 'Erro ao cadastrar produto.'
            });
        }

        res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso!',
            id: result.insertId,
            nome,
            preco
        });
    });
});

// Listar produtos
app.get('/listprod', (req, res) => {
    const sql = 'SELECT * FROM Produto';

    db.query(sql, (err, results) => {
        if (err) {
            console.error('Erro ao listar produtos:', err.message);

            return res.status(500).json({
                erro: 'Erro ao listar produtos.'
            });
        }

        res.status(200).json(results);
    });
});

// Verificar status do backend
app.get('/status', (req, res) => {
    res.json({
        status: 'online',
        servidor: 'Node.js + Express',
        banco: 'MySQL'
    });
});

// Inicializar servidor
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend rodando na porta ${PORT}`);
});