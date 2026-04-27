import { Link } from "react-router-dom";
import {
  formatCompactCurrency,
  formatCurrency,
  formatPercent,
} from "../utils/formatters";

function CoinTable({ coins, favorites = [] }) {
  return (
    <div className="table-shell">
      <table className="coin-table">
        <thead>
          <tr>
            <th>Moneda</th>
            <th>Precio</th>
            <th>Variación 24h</th>
            <th>Capitalización</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin) => {
            const changeValue = Number(coin.changePercent24Hr);
            const isPositive = Number.isFinite(changeValue) && changeValue >= 0;
            const isMarked = favorites.includes(coin.id);

            return (
              <tr key={coin.id}>
                <td>
                  <div className="coin-main">
                    <div className="coin-badge">{coin.symbol}</div>
                    <div>
                      <strong>{coin.name}</strong>
                      <span>{coin.id}</span>
                    </div>
                  </div>
                </td>
                <td>{formatCurrency(coin.priceUsd)}</td>
                <td className={isPositive ? "trend-positive" : "trend-negative"}>
                  {formatPercent(coin.changePercent24Hr)}
                </td>
                <td>{formatCompactCurrency(coin.marketCapUsd)}</td>
                <td className="table-link-cell">
                  {isMarked && <span className="favorite-pill">Favorita</span>}
                  <Link to={`/coin/${coin.id}`} className="ghost-button">
                    Ver detalle
                  </Link>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default CoinTable;
