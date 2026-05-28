const { v4: uuidv4 } = require("uuid");
const pessoaRepository = require("../repositories/pessoaRepository");

const listarPessoas = async () => {
  return await pessoaRepository.listar();
};



const criarPessoa = async (dados) => {
  if (
    !dados.cpfCnpj ||
    !dados.nomeFantasia ||
    !dados.cidade ||
    !dados.uf
  ) {
    throw new Error("Campos obrigatórios não preenchidos");
  }

  const novaPessoa = {
    id: uuidv4(),
    cpfCnpj: dados.cpfCnpj,
    nomeFantasia: dados.nomeFantasia,
    razaoSocial: dados.razaoSocial || "",
    contato: dados.contato || "",
    telefone: dados.telefone || "",
    email: dados.email || "",
    endereco: dados.endereco || "",
    bairro: dados.bairro || "",
    cidade: dados.cidade,
    uf: dados.uf,
    cep: dados.cep || "",
    ativo: dados.ativo ? 1 : 0,
  };

  try {
  return await pessoaRepository.inserir(novaPessoa);
} catch (error) {
  if (error.message.includes("UNIQUE constraint failed")) {
    throw new Error("CPF/CNPJ já cadastrado.");
  }

  throw new Error("Erro ao cadastrar pessoa.");
}
};

const buscarPessoaPorId = async (id) => {
  const pessoa = await pessoaRepository.buscarPorId(id);

  if (!pessoa) {
    throw new Error("Pessoa não encontrada");
  }

  return pessoa;
};

const atualizarPessoa = async (id, dados) => {
  const pessoaExistente = await pessoaRepository.buscarPorId(id);

  if (!pessoaExistente) {
    throw new Error("Pessoa não encontrada");
  }

  if (!dados.nomeFantasia || !dados.cidade || !dados.uf) {
    throw new Error("Campos obrigatórios não preenchidos");
  }

  await pessoaRepository.atualizar(id, {
    ...pessoaExistente,
    ...dados,
    ativo: dados.ativo ? 1 : 0,
  });
};

const deletarPessoa = async (id) => {
  const pessoaExistente = await pessoaRepository.buscarPorId(id);

  if (!pessoaExistente) {
    throw new Error("Pessoa não encontrada");
  }

  await pessoaRepository.deletar(id);
};

module.exports = {
  listarPessoas,
  criarPessoa,
  buscarPessoaPorId,
  atualizarPessoa,
  deletarPessoa,
};