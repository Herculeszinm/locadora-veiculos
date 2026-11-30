
import { Link } from "react-router-dom";
import { Card } from "../components/Card";

export function Home() {
  return (
    <div className="container mt-4">
      <div className="text-center mb-5">
        <h1>Sistema de Locação de Veículos</h1>
        <p className="text-muted">
          Bem-vindo ao sistema de gerenciamento da locadora.
        </p>
        <p>
          Utilize o menu de navegação ou os atalhos abaixo
          para acessar as funcionalidades.
        </p>
      </div>

      <div className="row">
        <div className="col-md-4">
          <Card title="Cadastros">
            <p>Gerencie marcas, modelos, categorias e veículos.</p>
            <Link to="/veiculos" className="btn btn-primary">
              Ver veículos
            </Link>
          </Card>
        </div>

        <div className="col-md-4">
          <Card title="Clientes">
            <p>Cadastre e consulte os clientes da locadora.</p>
            <Link to="/clientes" className="btn btn-primary">
              Ver clientes
            </Link>
          </Card>
        </div>

        <div className="col-md-4">
          <Card title="Locações">
            <p>Gerencie as locações e consulte seus detalhes.</p>
            <Link to="/locacoes" className="btn btn-primary">
              Ver locações
            </Link>
          </Card>
        </div>

        <div className="col-md-4">
          <Card title="Manutenções">
            <p>Consulte e registre manutenções dos veículos.</p>
            <Link to="/manutencoes" className="btn btn-primary">
              Ver manutenções
            </Link>
          </Card>
        </div>

        <div className="col-md-4">
          <Card title="Vistorias">
            <p>Gerencie retiradas e devoluções de veículos.</p>
            <Link to="/vistorias" className="btn btn-primary">
              Ver vistorias
            </Link>
          </Card>
        </div>

        <div className="col-md-4">
          <Card title="Pagamentos">
            <p>Consulte e registre pagamentos das locações.</p>
            <Link to="/pagamentos" className="btn btn-primary">
              Ver pagamentos
            </Link>
          </Card>
        </div>
      </div>
    </div>
  );
}
