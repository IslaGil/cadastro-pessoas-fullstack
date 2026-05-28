import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";


function CadastroPessoa() {
  const navigate = useNavigate();

  const [cpfCnpj, setCpfCnpj] = useState("");
  const [nomeFantasia, setNomeFantasia] = useState("");
  const [cidade, setCidade] = useState("");
  const [uf, setUf] = useState("");
  const [ativo, setAtivo] = useState(true);

  async function salvarPessoa(e: React.FormEvent) {
    e.preventDefault();

    try {
      await api.post("/pessoas", {
        cpfCnpj,
        nomeFantasia,
        cidade,
        uf,
        ativo,
      });

      alert("Pessoa cadastrada com sucesso!");

      navigate("/");
} catch (error: any) {
  console.error("Erro ao cadastrar:", error.response?.data || error);

  alert(error.response?.data?.erro || "Erro ao cadastrar pessoa");
}
  }

  return (
    <div>
      <h1>Cadastro de Pessoa</h1>

      <form onSubmit={salvarPessoa}>
        <div>
          <label>CPF/CNPJ</label>

          <input
            type="text"
            value={cpfCnpj}
            onChange={(e) =>
              setCpfCnpj(e.target.value)
            }
            required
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

export default CadastroPessoa;