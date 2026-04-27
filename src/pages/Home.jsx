import { useEffect, useState } from "react";
import CoinTable from "../components/CoinTable";
import EmptyState from "../components/EmptyState";
import { getAssets, isUsingMockData } from "../utils/api";
import { getFavorites } from "../utils/favorites";

function Home() {
  const [coins, setCoins] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAssets = async () => {
      setIsLoading(true);
      setError("");

      try {
        const assets = await getAssets({ limit: 12 });
        setCoins(assets);
        setFavorites(getFavorites());
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadAssets();
  }, []);

  return (
    <section className="page-section">
      <div className="section-heading">
        <h2>Mercado principal</h2>
        <p>
          Un resumen rápido con las criptomonedas más relevantes y acceso a su
          ficha individual.
        </p>
        {isUsingMockData() && (
          <p className="subtle-note">
            Vista previa temporal con datos de ejemplo hasta conectar CoinCap.
          </p>
        )}
      </div>

      {isLoading ? (
        <p className="panel-message">Cargando criptomonedas...</p>
      ) : error ? (
        <p className="panel-message error">{error}</p>
      ) : coins.length === 0 ? (
        <EmptyState
          title="No hay datos disponibles"
          description="No se han encontrado criptomonedas para mostrar."
        />
      ) : (
        <CoinTable coins={coins} favorites={favorites} />
      )}
    </section>
  );
}

export default Home;
