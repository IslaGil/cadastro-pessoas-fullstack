import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";

import api from "../services/api";

function EditarPessoa() {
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

  async function atualizarPessoa(
    e: React.FormEvent
  ) {
    e.preventDefault();

    try {
      await api.put(`/pessoas/${id}`, {
        nomeFantasia,
        cidade,
        uf,
        ativo,
      });

      alert("Pessoa atualizada!");

      navigate("/");
    } catch (error) {
      console.error(error);

      alert("Erro ao atualizar");
    }
  }

  return (
    <div>
      <h1>Editar Pessoa</h1>

      <form onSubmit={atualizarPessoa}>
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
            onChange={(e) =>
              setNomeFantasia(e.target.value)
            }
            required
          />
        </div>

        <div>
          <label>Cidade</label>

          <input
            type="text"
            value={cidade}
            onChange={(e) =>
              setCidade(e.target.value)
            }
            required
          />
        </div>

        <div>
          <label>UF</label>

          <input
            type="text"
            value={uf}
            onChange={(e) => setUf(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Ativo</label>

          <input
            type="checkbox"
            checked={ativo}
            onChange={(e) =>
              setAtivo(e.target.checked)
            }
          />
        </div>

        <button type="submit">
          Salvar
        </button>

        <button
          type="button"
          onClick={() => navigate("/")}
        >
          Cancelar
        </button>
      </form>
    </div>
  );
}

export default EditarPessoa;