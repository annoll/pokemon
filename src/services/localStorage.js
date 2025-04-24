const LOCAL_STORAGE_KEYS = {
  TEAM: "pokemon-team",
  FAVORITES: "pokemon-favorites",
  BATTLES: "pokemon-battles",
};

export const storageService = {
  // Team methods
  getTeam: () => {
    const team = localStorage.getItem(LOCAL_STORAGE_KEYS.TEAM);
    return team ? JSON.parse(team) : [];
  },

  saveTeam: (team) => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.TEAM, JSON.stringify(team));
    return team;
  },

  // Favorites methods
  getFavorites: () => {
    const favorites = localStorage.getItem(LOCAL_STORAGE_KEYS.FAVORITES);
    return favorites ? JSON.parse(favorites) : [];
  },

  addFavorite: (pokemon) => {
    const favorites = storageService.getFavorites();
    if (!favorites.some((f) => f.id === pokemon.id)) {
      const newFavorites = [...favorites, pokemon];
      localStorage.setItem(
        LOCAL_STORAGE_KEYS.FAVORITES,
        JSON.stringify(newFavorites)
      );
      return pokemon;
    }
    return pokemon;
  },

  removeFavorite: (id) => {
    const favorites = storageService.getFavorites();
    const newFavorites = favorites.filter((f) => f.id !== id);
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.FAVORITES,
      JSON.stringify(newFavorites)
    );
  },

  // Battle methods
  getBattleHistory: () => {
    const battles = localStorage.getItem(LOCAL_STORAGE_KEYS.BATTLES);
    return battles ? JSON.parse(battles) : [];
  },

  saveBattleResult: (result) => {
    const battles = storageService.getBattleHistory();
    const newBattles = [...battles, result];
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.BATTLES,
      JSON.stringify(newBattles)
    );
    return result;
  },
};
