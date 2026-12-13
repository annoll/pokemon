const API_BASE = "https://pokeapi.co/api/v2";

// Cache for storing already fetched Pokemon details
const pokemonCache = new Map();

const idFromUrl = (url) => Number(url.match(/\/pokemon\/(\d+)\//)?.[1]);

// range: optional { start, end } of National Dex ids (a generation).
export const searchPokemon = async (query, page = 1, limit = 20, range = null) => {
  const inRange = (id) => !range || (id >= range.start && id <= range.end);

  try {
    // If empty query, return paginated results
    if (!query) {
      const offset = (range ? range.start - 1 : 0) + (page - 1) * limit;
      const pageLimit = range
        ? Math.max(0, Math.min(limit, range.end - offset))
        : limit;
      const cacheKey = `page-${offset}-limit-${pageLimit}`;

      // Check cache first
      if (pokemonCache.has(cacheKey)) {
        return pokemonCache.get(cacheKey);
      }

      const response = await fetch(
        `${API_BASE}/pokemon?offset=${offset}&limit=${pageLimit}`
      );
      const data = await response.json();

      // Fetch details only for new Pokemon not in cache
      const detailedPokemon = await Promise.all(
        data.results.map(async (pokemon) => {
          const cachedPokemon = pokemonCache.get(pokemon.url);
          if (cachedPokemon) return cachedPokemon;

          const res = await fetch(pokemon.url);
          const pokemonData = await res.json();
          pokemonCache.set(pokemon.url, pokemonData); // Cache individual Pokemon
          return pokemonData;
        })
      );

      const result = {
        results: detailedPokemon,
        count: range ? range.end - range.start + 1 : data.count,
      };
      pokemonCache.set(cacheKey, result); // Cache entire page
      return result;
    }

    // For partial name search
    // First try exact match (for better performance)
    try {
      const exactResponse = await fetch(
        `${API_BASE}/pokemon/${query.toLowerCase()}`
      );
      if (exactResponse.ok) {
        const exactData = await exactResponse.json();
        if (inRange(exactData.id)) return { results: [exactData], count: 1 };
      }
    } catch (e) {
      // If exact match fails, proceed with partial search
    }

    // If no exact match, fetch all and filter
    const allResponse = await fetch(`${API_BASE}/pokemon?limit=1000`);
    const allData = await allResponse.json();

    const filtered = allData.results.filter((pokemon) =>
      pokemon.name.includes(query.toLowerCase()) &&
      inRange(idFromUrl(pokemon.url))
    );

    // Get details for the filtered results (using cache where possible)
    const detailedPokemon = await Promise.all(
      filtered.slice(0, limit).map(async (pokemon) => {
        const cachedPokemon = pokemonCache.get(pokemon.url);
        if (cachedPokemon) return cachedPokemon;

        const res = await fetch(pokemon.url);
        const pokemonData = await res.json();
        pokemonCache.set(pokemon.url, pokemonData);
        return pokemonData;
      })
    );

    return { results: detailedPokemon, count: filtered.length };
  } catch (error) {
    console.error("Error fetching Pokemon:", error);
    return { results: [], count: 0 };
  }
};

export const getPokemonDetails = async (id) => {
  try {
    const cacheKey = `pokemon-${id}`;
    const cachedPokemon = pokemonCache.get(cacheKey);
    if (cachedPokemon) return cachedPokemon;

    const response = await fetch(`${API_BASE}/pokemon/${id}`);
    const data = await response.json();
    pokemonCache.set(cacheKey, data);
    return data;
  } catch (error) {
    console.error("Error fetching Pokemon details:", error);
    throw error;
  }
};
