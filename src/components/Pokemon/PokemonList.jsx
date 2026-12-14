import "./PokemonList.css";
import PokemonCard from "./PokemonCard";
import Pagination from "../common/Pagination";

const PokemonList = ({
  pokemonList,
  currentPage,
  totalPages,
  onPageChange,
  onToggleFavorite,
  favorites,
  statusOf,
}) => {
  return (
    <div className="pokemon-list">
      <div className="pokemon-grid">
        {pokemonList.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            onToggleFavorite={onToggleFavorite}
            isFavorite={favorites.some((fav) => fav.id === pokemon.id)}
            isCaught={statusOf(pokemon.id) === "caught"}
          />
        ))}
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />
    </div>
  );
};

export default PokemonList;
