import "./PokemonList.css";
import PokemonCard from "./PokemonCard";
import Pagination from "../common/Pagination";

const PokemonList = ({
  pokemonList,
  currentPage,
  totalPages,
  onPageChange,
  onAddToTeam,
  onToggleFavorite,
  favorites,
  onCompare,
  compareIds,
}) => {
  return (
    <div className="pokemon-list">
      <div className="pokemon-grid">
        {pokemonList.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            pokemon={pokemon}
            onAddToTeam={onAddToTeam}
            onToggleFavorite={onToggleFavorite}
            isFavorite={favorites.some((fav) => fav.id === pokemon.id)}
            onCompare={onCompare}
            isComparing={compareIds.includes(pokemon.id)}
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
