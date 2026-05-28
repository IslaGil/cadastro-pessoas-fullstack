import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";

function VisualizarPessoa() {
  const navigate = useNavigate();

  const { id } = useParams();

  const [cpfCnpj, setCpfCnpj] = useState("");
  const [nomeFantasia, setNomeFantasia] =
    useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");
  const [ativo, setAtivo] = useState(true);

  async function carregarPessoa() {
    try {
      const response = await api.get(
        `/pessoas/${id}`
      );

      const pessoa = response.data;

      setCpfCnpj(pessoa.cpfCnpj);
      setNomeFantasia(pessoa.nomeFantasia);
      setCidade(pessoa.cidade);
      setUf(pessoa.uf);
      setAtivo(pessoa.ativo === 1);
    } catch (error) {
      console.error(error);

      alert("Erro ao carregar pessoa");
    }
  }

  useEffect(() => {
    carregarPessoa();
  }, []);

  return (
    <div>
      <h1>Visualizar Pessoa</h1>

      <div>
        <label>CPF/CNPJ</label>

        <input
          type="text"
          value={cpfCnpj}
          disabled
        />
      </div>

      <div>
        <label>Nome Fantasia</label>

        <input
          type="text"
          value={nomeFantasia}
          disabled
        />
      </div>

      <div>
        <label>Cidade</label>

        <input
          type="text"
          value={cidade}
          disabled
        />
      </div>

      <div>
        <label>UF</label>

        <input
          type="text"
          value={uf}
          disabled
        />
      </div>

      <div>
        <label>Ativo</label>

        <input
          type="checkbox"
          checked={ativo}
          disabled
        />
      </div>

      <button
        type="button"
        onClick={() => navigate("/")}
      >
        Voltar
      </button>
    </div>
  );
}

export default VisualizarPessoa;