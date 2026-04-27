const API_KEY = import.meta.env.VITE_COINCAP_API_KEY;
const API_BASE = import.meta.env.VITE_COINCAP_API_BASE || "https://rest.coincap.io/v3";

const SAMPLE_ASSETS = [
  {
    id: "bitcoin",
    rank: "1",
    symbol: "BTC",
    name: "Bitcoin",
    supply: "19847259",
    maxSupply: "21000000",
    marketCapUsd: "1905816000000",
    volumeUsd24Hr: "28761500000",
    priceUsd: "96014.41",
    changePercent24Hr: "2.38",
    vwap24Hr: "94803.11",
    explorer: "https://blockchain.info/",
  },
  {
    id: "ethereum",
    rank: "2",
    symbol: "ETH",
    name: "Ethereum",
    supply: "120117724",
    maxSupply: null,
    marketCapUsd: "394318000000",
    volumeUsd24Hr: "14521300000",
    priceUsd: "3283.22",
    changePercent24Hr: "-0.84",
    vwap24Hr: "3301.02",
    explorer: "https://etherscan.io/",
  },
  {
    id: "solana",
    rank: "3",
    symbol: "SOL",
    name: "Solana",
    supply: "465193811",
    maxSupply: null,
    marketCapUsd: "81692300000",
    volumeUsd24Hr: "3202110000",
    priceUsd: "175.61",
    changePercent24Hr: "4.12",
    vwap24Hr: "171.94",
    explorer: "https://explorer.solana.com/",
  },
  {
    id: "ripple",
    rank: "4",
    symbol: "XRP",
    name: "XRP",
    supply: "55423912456",
    maxSupply: "100000000000",
    marketCapUsd: "34650100000",
    volumeUsd24Hr: "1561200000",
    priceUsd: "0.62",
    changePercent24Hr: "1.15",
    vwap24Hr: "0.61",
    explorer: "https://livenet.xrpl.org/",
  },
  {
    id: "cardano",
    rank: "5",
    symbol: "ADA",
    name: "Cardano",
    supply: "35144891219",
    maxSupply: "45000000000",
    marketCapUsd: "23411800000",
    volumeUsd24Hr: "821600000",
    priceUsd: "0.67",
    changePercent24Hr: "-1.21",
    vwap24Hr: "0.68",
    explorer: "https://cardanoscan.io/",
  },
  {
    id: "dogecoin",
    rank: "6",
    symbol: "DOGE",
    name: "Dogecoin",
    supply: "143827346384",
    maxSupply: null,
    marketCapUsd: "22481000000",
    volumeUsd24Hr: "1023300000",
    priceUsd: "0.16",
    changePercent24Hr: "3.09",
    vwap24Hr: "0.15",
    explorer: "https://dogechain.info/",
  },
];

function hasApiKey() {
  return Boolean(API_KEY);
}

async function fetchFromApi(path) {
  const response = await fetch(`${API_BASE}${path}`, {
    headers: {
      Authorization: `Bearer ${API_KEY}`,
    },
  });

  if (!response.ok) {
    throw new Error("No se pudieron cargar los datos de CoinCap");
  }

  const result = await response.json();
  return result.data;
}

function filterSampleAssets({ ids, limit } = {}) {
  let assets = SAMPLE_ASSETS;

  if (ids?.length) {
    assets = assets.filter((asset) => ids.includes(asset.id));
  }

  if (limit) {
    assets = assets.slice(0, limit);
  }

  return assets;
}

export function isUsingMockData() {
  return !hasApiKey();
}

export async function getAssets({ limit = 20, ids = [] } = {}) {
  if (!hasApiKey()) {
    return filterSampleAssets({ ids, limit });
  }

  const query = new URLSearchParams();

  if (limit) {
    query.set("limit", String(limit));
  }

  if (ids.length) {
    query.set("ids", ids.join(","));
  }

  return fetchFromApi(`/assets?${query.toString()}`);
}

export async function getAsset(id) {
  if (!hasApiKey()) {
    const asset = SAMPLE_ASSETS.find((coin) => coin.id === id);

    if (!asset) {
      throw new Error("Criptomoneda no encontrada");
    }

    return asset;
  }

  return fetchFromApi(`/assets/${id}`);
}
