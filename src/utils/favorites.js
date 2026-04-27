const FAVORITES_KEY = "favorites";

export function getFavorites() {
  const favorites = localStorage.getItem(FAVORITES_KEY);

  if (!favorites) {
    return [];
  }

  try {
    const parsedFavorites = JSON.parse(favorites);
    return Array.isArray(parsedFavorites) ? parsedFavorites : [];
  } catch {
    return [];
  }
}

export function isFavorite(id) {
  return getFavorites().includes(id);
}

export function toggleFavorite(id) {
  const favorites = getFavorites();

  if (favorites.includes(id)) {
    const nextFavorites = favorites.filter((favoriteId) => favoriteId !== id);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(nextFavorites));
    return nextFavorites;
  }

  const nextFavorites = [...favorites, id];
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(nextFavorites));
  return nextFavorites;
}
