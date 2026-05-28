import { Routes, Route } from "react-router-dom";

import ListagemPessoas from "./pages/ListagemPessoas";
import CadastroPessoa from "./pages/CadastroPessoa";

import EditarPessoa from "./pages/EditarPessoa"; 
import VisualizarPessoa from "./pages/VisualizarPessoa";

function App() {
  return (
    <Routes>
      <Route path="/" element={<ListagemPessoas />} />
      <Route path="/editar/:id" element={<EditarPessoa />} />
      <Route path="/incluir" element={<CadastroPessoa />} />
      <Route path="/visualizar/:id" element={<VisualizarPessoa />} />
    </Routes>    
  );
}

export default App;