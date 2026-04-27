import { Outlet } from "react-router-dom";
import NavBar from "../components/NavBar";

function Root() {
  return (
    <div className="app-shell">
      <header className="hero">
        <div className="hero-copy">
          <h1>Seguimiento de criptomonedas</h1>
          <p>
            Consulta precios, cambios diarios y detalle individual de las
            principales monedas del mercado.
          </p>
        </div>

        <NavBar />
      </header>

      <main className="page-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Root;
