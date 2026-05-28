import { useEffect, useState } from "react";

import api from "../services/api";

import type { Pessoa } from "../types/Pessoa";

import { useNavigate } from "react-router-dom";

function ListagemPessoas() {
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const navigate = useNavigate();
  
  const [filtroNome, setFiltroNome] =
  useState("");

const [filtroCidade, setFiltroCidade] =
  useState("");

  const [selecionados, setSelecionados] =
  useState<string[]>([]);

async function carregarPessoas() {
  try {
    const response = await api.get("/pessoas");

    console.log("Dados da API:", response.data);

    setPessoas(response.data);
  } catch (error) {
    console.error("Erro ao carregar pessoas:", error);
  }
}

  useEffect(() => {
    carregarPessoas();
  }, []);

  async function excluirPessoa(id: string) {
  const confirmar = window.confirm(
    "Deseja realmente excluir esta pessoa?"
  );

  if (!confirmar) {
    return;
  }

  try {
    await api.delete(`/pessoas/${id}`);

    alert("Pessoa excluída com sucesso!");

    carregarPessoas();
  } catch (error) {
    console.error(error);

    alert("Erro ao excluir pessoa");
  }
}

const pessoasFiltradas = pessoas.filter(
  (pessoa) => {
    return (
      pessoa.nomeFantasia
        .toLowerCase()
        .includes(filtroNome.toLowerCase()) &&
      pessoa.cidade
        .toLowerCase()
        .includes(filtroCidade.toLowerCase())
    );
  }
);

function toggleSelecionado(id: string) {
  if (selecionados.includes(id)) {
    setSelecionados(
      selecionados.filter((item) => item !== id)
    );
  } else {
    setSelecionados([
      ...selecionados,
      id,
    ]);
  }
}

async function excluirSelecionados() {
  if (selecionados.length === 0) {
    alert("Nenhum registro selecionado");

    return;
  }

  const confirmar = window.confirm(
    `${selecionados.length} registros serão excluídos. Deseja continuar?`
  );

  if (!confirmar) {
    return;
  }

  try {
    await Promise.all(
      selecionados.map((id) =>
        api.delete(`/pessoas/${id}`)
      )
    );

    alert("Registros excluídos com sucesso!");

    setSelecionados([]);

    carregarPessoas();
  } catch (error) {
    console.error(error);

    alert("Erro ao excluir registros");
  }
}

  return (
    <div>
      <h1>Listagem de Pessoas</h1>

      <button onClick={() => navigate("/incluir")}>
          Incluir
      </button>

      <div>
  <input
    type="text"
    placeholder="Filtrar por nome"
    value={filtroNome}
    onChange={(e) =>
      setFiltroNome(e.target.value)
    }
  />

  <input
    type="text"
    placeholder="Filtrar por cidade"
    value={filtroCidade}
    onChange={(e) =>
      setFiltroCidade(e.target.value)
    }
  />
</div>

<button onClick={excluirSelecionados}>
  Excluir Selecionados
</button>

      <table border={1}>
        <thead>
          <tr>
            <th></th>
            <th>CPF/CNPJ</th>
            <th>Nome Fantasia</th>
            <th>Cidade</th>
            <th>UF</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {pessoasFiltradas.map((pessoa) => (
            <tr key={pessoa.id}>
              <td>
  <input
    type="checkbox"
    checked={selecionados.includes(
      pessoa.id
    )}
    onChange={() =>
      toggleSelecionado(pessoa.id)
    }
  />
</td>
              <td>{pessoa.cpfCnpj}</td>
              <td>{pessoa.nomeFantasia}</td>
              <td>{pessoa.cidade}</td>
              <td>{pessoa.uf}</td>
<td>
  <button
    onClick={() =>
      navigate(`/visualizar/${pessoa.id}`)
    }
  >
    Visualizar
  </button>

  <button
    onClick={() =>
      navigate(`/editar/${pessoa.id}`)
    }
  >
    Editar
  </button>

  <button
    onClick={() =>
      excluirPessoa(pessoa.id)
    }
  >
    Excluir
  </button>
</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListagemPessoas;