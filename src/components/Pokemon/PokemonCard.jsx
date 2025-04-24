import React from "react";
import TypeBadge from "./TypeBadge";

const PokemonCard = ({
  pokemon,
  onViewDetails,
  onAddToTeam,
  onToggleFavorite,
  isFavorite,
}) => {
  return (
    <div className="pokemon-card">
      <div className="card-header">
        <button
          className={`favorite-btn ${isFavorite ? "active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(pokemon);
          }}
        >
          ♥
        </button>
      </div>
      <img
        src={pokemon.sprites.front_default}
        alt={pokemon.name}
        onClick={() => onViewDetails(pokemon)}
      />
      <h3>{pokemon.name}</h3>
      <div className="types">
        {pokemon.types.map((type) => (
          <TypeBadge key={type.slot} type={type.type.name} />
        ))}
      </div>
      <button onClick={() => onAddToTeam(pokemon)}>Add to Team</button>
    </div>
  );
};

export default PokemonCard;
