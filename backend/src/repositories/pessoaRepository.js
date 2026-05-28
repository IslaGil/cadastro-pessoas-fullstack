const db = require("../config/database");

const listar = () => {
  return new Promise((resolve, reject) => {
    db.all("SELECT * FROM pessoas", [], (error, rows) => {
      if (error) {
        reject(error);
      } else {
        resolve(rows);
      }
    });
  });
};

const inserir = (pessoa) => {
  return new Promise((resolve, reject) => {
    const sql = `
      INSERT INTO pessoas (
        id,
        cpfCnpj,
        nomeFantasia,
        razaoSocial,
        contato,
        telefone,
        email,
        endereco,
        bairro,
        cidade,
        uf,
        cep,
        ativo
      )
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(
      sql,
      [
        pessoa.id,
        pessoa.cpfCnpj,
        pessoa.nomeFantasia,
        pessoa.razaoSocial,
        pessoa.contato,
        pessoa.telefone,
        pessoa.email,
        pessoa.endereco,
        pessoa.bairro,
        pessoa.cidade,
        pessoa.uf,
        pessoa.cep,
        pessoa.ativo,
      ],
      function (error) {
        if (error) {
          reject(error);
        } else {
          resolve({ id: pessoa.id });
        }
      }
    );
  });
};

const buscarPorId = (id) => {
  return new Promise((resolve, reject) => {
    db.get("SELECT * FROM pessoas WHERE id = ?", [id], (error, row) => {
      if (error) {
        reject(error);
      } else {
        resolve(row);
      }
    });
  });
};

const atualizar = (id, pessoa) => {
  return new Promise((resolve, reject) => {
    const sql = `
      UPDATE pessoas
      SET
        nomeFantasia = ?,
        razaoSocial = ?,
        contato = ?,
        telefone = ?,
        email = ?,
        endereco = ?,
        bairro = ?,
        cidade = ?,
        uf = ?,
        cep = ?,
        ativo = ?
      WHERE id = ?
    `;

    db.run(
      sql,
      [
        pessoa.nomeFantasia,
        pessoa.razaoSocial,
        pessoa.contato,
        pessoa.telefone,
        pessoa.email,
        pessoa.endereco,
        pessoa.bairro,
        pessoa.cidade,
        pessoa.uf,
        pessoa.cep,
        pessoa.ativo,
        id,
      ],
      function (error) {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      }
    );
  });
};

const deletar = (id) => {
  return new Promise((resolve, reject) => {
    db.run(
      "DELETE FROM pessoas WHERE id = ?",
      [id],
      function (error) {
        if (error) {
          reject(error);
        } else {
          resolve();
        }
      }
    );
  });
};

module.exports = {
  listar,
  inserir,
  buscarPorId,
  atualizar,
  deletar,
};