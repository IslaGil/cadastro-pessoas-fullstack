const db = require("./database");

db.serialize(() => {
  db.run(`
    CREATE TABLE IF NOT EXISTS pessoas (
      id TEXT PRIMARY KEY,
      cpfCnpj TEXT UNIQUE NOT NULL,
      nomeFantasia TEXT NOT NULL,
      razaoSocial TEXT,
      contato TEXT,
      telefone TEXT,
      email TEXT,
      endereco TEXT,
      bairro TEXT,
      cidade TEXT NOT NULL,
      uf TEXT NOT NULL,
      cep TEXT,
      ativo INTEGER DEFAULT 1
    )
  `);

  console.log("Tabela pessoas criada.");
});