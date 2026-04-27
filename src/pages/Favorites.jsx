import { useEffect, useState } from "react";
import CoinTable from "../components/CoinTable";
import EmptyState from "../components/EmptyState";
import { getAssets, isUsingMockData } from "../utils/api";
import { getFavorites } from "../utils/favorites";

function Favorites() {
  const [coins, setCoins] = useState([]);
  const [favoriteIds, setFavoriteIds] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadFavorites = async () => {
      const storedFavorites = getFavorites();
      setFavoriteIds(storedFavorites);

      if (storedFavorites.length === 0) {
        setCoins([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError("");

      try {
        const assets = await getAssets({ ids: storedFavorites });
        setCoins(assets);
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadFavorites();
  }, []);

  return (
    <section className="page-section">
      <div className="section-heading">
        <h2>Favoritas</h2>
        <p>
          Guarda las criptomonedas que quieras vigilar y vuelve a ellas cuando
          necesites consultar sus datos.
        </p>
        {isUsingMockData() && (
          <p className="subtle-note">
            Vista previa temporal con datos de ejemplo hasta conectar CoinCap.
          </p>
        )}
      </div>

      {isLoading ? (
        <p className="panel-message">Cargando favoritas...</p>
      ) : error ? (
        <p className="panel-message error">{error}</p>
      ) : favoriteIds.length === 0 ? (
        <EmptyState
          title="Todavía no tienes favoritas"
          description="Añade una moneda desde su detalle para verla aquí."
        />
      ) : (
        <CoinTable coins={coins} favorites={favoriteIds} />
      )}
    </section>
  );
}

export default Favorites;
