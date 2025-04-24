import React from "react";

const FavoritesList = ({ favorites, onSelect, onToggleFavorite }) => {
  return (
    <div className="favorites-list">
      <h3>Your Favorites</h3>
      {favorites.length > 0 ? (
        <div className="favorites-grid">
          {favorites.map((pokemon) => (
            <div key={pokemon.id} className="favorite-item">
              <img
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
                onClick={() => onSelect(pokemon)}
              />
              <span>{pokemon.name}</span>
              <button onClick={() => onToggleFavorite(pokemon)}>Remove</button>
            </div>
          ))}
        </div>
      ) : (
        <p>No favorites yet</p>
      )}
    </div>
  );
};

export default FavoritesList;
