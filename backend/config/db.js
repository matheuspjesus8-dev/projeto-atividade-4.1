const mysql2 = require("mysql2");

const conexao = mysql2.createConnection({
    host: "localhost",
    user: "root",
    password: "1234",
    database: "empresa_db"
});

conexao.connect((erro) => {
    if (erro) {
        console.log("Erro ao conectar ao banco.");
        return;
    }

    console.log("Banco de dados conectado com sucesso!");
});

module.exports = conexao;