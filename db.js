const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: 'mysql-container',
    port: 3306,
    user: 'root',
    password: 'root',
    database: 'loja',
    ssl: false,
    allowPublicKeyRetrieval: true
});

connection.connect((err) => {
    if (err) {
        console.error('Erro ao conectar ao MySQL:', err.message);
        return;
    }

    console.log('Conectado ao MySQL com sucesso!');
});

module.exports = connection;