import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import StatCard from "../components/StatCard";
import {
  formatCompactCurrency,
  formatCurrency,
  formatNumber,
  formatPercent,
} from "../utils/formatters";
import { getAsset } from "../utils/api";
import { isFavorite, toggleFavorite } from "../utils/favorites";

function Coin() {
  const { id } = useParams();
  const [coin, setCoin] = useState(null);
  const [favorite, setFavorite] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadCoin = async () => {
      setIsLoading(true);
      setError("");

      try {
        const asset = await getAsset(id);
        setCoin(asset);
        setFavorite(isFavorite(asset.id));
      } catch (loadError) {
        setError(loadError.message);
      } finally {
        setIsLoading(false);
      }
    };

    loadCoin();
  }, [id]);

  const handleFavorite = () => {
    if (!coin) {
      return;
    }

    const updatedFavorites = toggleFavorite(coin.id);
    setFavorite(updatedFavorites.includes(coin.id));
  };

  if (isLoading) {
    return <p className="panel-message">Cargando detalle...</p>;
  }

  if (error) {
    return <p className="panel-message error">{error}</p>;
  }

  if (!coin) {
    return null;
  }

  const isPositive = Number(coin.changePercent24Hr) >= 0;

  return (
    <section className="page-section">
      <Link to="/" className="text-link">
        Volver al mercado
      </Link>

      <div className="coin-detail">
        <div className="coin-detail-header">
          <div>
            <p className="detail-symbol">{coin.symbol}</p>
            <h2>{coin.name}</h2>
            <p className={isPositive ? "trend-positive" : "trend-negative"}>
              {formatPercent(coin.changePercent24Hr)} en las últimas 24 horas
            </p>
          </div>

          <button type="button" className="primary-button" onClick={handleFavorite}>
            {favorite ? "Quitar de favoritas" : "Añadir a favoritas"}
          </button>
        </div>

        <div className="stats-grid">
          <StatCard label="Precio" value={formatCurrency(coin.priceUsd)} />
          <StatCard
            label="Capitalización"
            value={formatCompactCurrency(coin.marketCapUsd)}
          />
          <StatCard
            label="Volumen 24h"
            value={formatCompactCurrency(coin.volumeUsd24Hr)}
          />
          <StatCard label="Suministro" value={formatNumber(coin.supply)} />
          <StatCard
            label="Suministro máximo"
            value={coin.maxSupply ? formatNumber(coin.maxSupply) : "No disponible"}
          />
          <StatCard label="VWAP 24h" value={formatCurrency(coin.vwap24Hr)} />
        </div>

        <div className="coin-footer">
          <span>Ranking #{coin.rank || "-"}</span>
          {coin.explorer ? (
            <a href={coin.explorer} target="_blank" rel="noreferrer" className="text-link">
              Abrir explorer
            </a>
          ) : (
            <span>Explorer no disponible</span>
          )}
        </div>
      </div>
    </section>
  );
}

export default Coin;
