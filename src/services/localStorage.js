const LOCAL_STORAGE_KEYS = {
  TEAM: "pokemon-team",
  FAVORITES: "pokemon-favorites",
  COLLECTION: "pokedex-collection",
  TRAINER_NAME: "pokedex-trainer-name",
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

  // Collection methods: { [pokemonId]: { status: "seen" | "caught", at: ISO date } }
  getCollection: () => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_KEYS.COLLECTION);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  },

  saveCollection: (collection) => {
    localStorage.setItem(
      LOCAL_STORAGE_KEYS.COLLECTION,
      JSON.stringify(collection)
    );
    return collection;
  },

  getTrainerName: () => localStorage.getItem(LOCAL_STORAGE_KEYS.TRAINER_NAME) ?? "",

  saveTrainerName: (name) => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.TRAINER_NAME, name);
  },
};
