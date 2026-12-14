export const typeColors = {
  normal: "#A8A878",
  fire: "#E2692F",
  water: "#3F7FD9",
  electric: "#E0B81F",
  grass: "#4C9A5B",
  ice: "#6FC3C3",
  fighting: "#C03028",
  poison: "#8E5BB5",
  ground: "#C9A24A",
  flying: "#6F8BD6",
  psychic: "#E8517E",
  bug: "#8A9A1E",
  rock: "#A38C2E",
  ghost: "#705898",
  dragon: "#7038F8",
  dark: "#705848",
  steel: "#9A9AB8",
  fairy: "#D9788F",
};

// Color for a Pokemon's primary type, used to tint tiles and bars.
export const primaryTypeColor = (pokemon) =>
  typeColors[pokemon.types[0]?.type.name] || "#777";
