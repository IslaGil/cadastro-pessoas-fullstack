const pessoaService = require("../services/pessoaService");

const listar = async (req, res) => {
  try {
    const pessoas = await pessoaService.listarPessoas();

    res.json(pessoas);
  } catch (error) {
    res.status(500).json({
      erro: "Erro ao listar pessoas",
    });
  }
};



const criar = async (req, res) => {
  try {
    const pessoa = await pessoaService.criarPessoa(req.body);

    res.status(201).json(pessoa);
  } catch (error) {
    res.status(400).json({
      erro: error.message,
    });
  }
};

const buscarPorId = async (req, res) => {
  try {
    const pessoa = await pessoaService.buscarPessoaPorId(req.params.id);
    res.json(pessoa);
  } catch (error) {
    res.status(404).json({
      erro: error.message,
    });
  }
};

const atualizar = async (req, res) => {
  try {
    await pessoaService.atualizarPessoa(
      req.params.id,
      req.body
    );

    res.json({
      mensagem: "Pessoa atualizada com sucesso",
    });
  } catch (error) {
    res.status(400).json({
      erro: error.message,
    });
  }
};

const deletar = async (req, res) => {
  try {
    await pessoaService.deletarPessoa(req.params.id);

    res.json({
      mensagem: "Pessoa excluída com sucesso",
    });
  } catch (error) {
    res.status(400).json({
      erro: error.message,
    });
  }
};

module.exports = {
  listar,
  criar,
  buscarPorId,
  atualizar,
  deletar,
};