
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { MarcaList } from "./pages/marcas/MarcaList";
import { CategoriaList } from "./pages/categorias/CategoriaList";
import { ModeloList } from "./pages/modelos/ModeloList";
import { VeiculoList } from "./pages/veiculos/VeiculoList";
import { ManutencaoList } from "./pages/manutencoes/ManutencaoList";
import { ClienteList } from "./pages/clientes/ClienteList";
import { LocacaoList } from "./pages/locacoes/LocacaoList";
import { LocacaoOperacoes } from "./pages/locacoes/LocacaoOperacoes";
import { PagamentoList } from "./pages/pagamentos/PagamentoList";
import { NotaFiscalList } from "./pages/notasFiscais/NotaFiscalList";
import { LocacaoDetalhe } from "./pages/locacoes/LocacaoDetalhe";
import { Home } from "./pages/Home";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/locacoes/:id"element={<LocacaoDetalhe />}/>
        <Route path="/notas-fiscais" element={<NotaFiscalList />} />
        <Route path="/pagamentos" element={<PagamentoList />} />
        <Route path="/vistorias" element={<LocacaoOperacoes />}/>
        <Route path="/locacoes" element={<LocacaoList />} />
        <Route path="/clientes" element={<ClienteList />} />
        <Route path="/manutencoes" element={<ManutencaoList />} />
        <Route path="/veiculos" element={<VeiculoList />} />
        <Route path="/modelos" element={<ModeloList />} />
        <Route path="/categorias" element={<CategoriaList />} />
        <Route path="/" element={<Home />} />
        <Route path="/marcas" element={<MarcaList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
