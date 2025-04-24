import React from "react";
import TypeBadge from "./TypeBadge";

const PokemonDetails = ({ pokemon, onClose, onAddToTeam }) => {
  if (!pokemon) return null;

  // Calculate Pokemon height in feet/inches and weight in lbs
  const heightInMeters = pokemon.height / 10;
  const heightInFeet = Math.floor(heightInMeters * 3.28084);
  const heightInInches = Math.round(
    (heightInMeters * 3.28084 - heightInFeet) * 12
  );
  const weightInKg = pokemon.weight / 10;
  const weightInLbs = (weightInKg * 2.20462).toFixed(1);

  return (
    <div className="modal-overlay">
      <div className="pokemon-details-container">
        <div className="pokemon-details-card">
          {/* Header with Pokemon name and ID */}
          <div className="pokemon-header">
            <h2 className="pokemon-name">
              {pokemon.name}
              <span className="pokemon-id">
                #{pokemon.id.toString().padStart(3, "0")}
              </span>
            </h2>
            <button className="close-button" onClick={onClose}>
              &times;
            </button>
          </div>

          {/* Main content */}
          <div className="pokemon-content">
            {/* Left side - Image and basic info */}
            <div className="pokemon-image-section">
              <div className="pokemon-image-container">
                <img
                  src={
                    pokemon.sprites.other["official-artwork"].front_default ||
                    pokemon.sprites.front_default
                  }
                  alt={pokemon.name}
                  className="pokemon-image"
                />
              </div>

              <div className="pokemon-types">
                {pokemon.types.map((type) => (
                  <TypeBadge key={type.slot} type={type.type.name} />
                ))}
              </div>

              <div className="pokemon-physical">
                <div className="physical-stat">
                  <span className="stat-label">Height</span>
                  <span className="stat-value">
                    {heightInFeet}'{heightInInches}" ({heightInMeters}m)
                  </span>
                </div>
                <div className="physical-stat">
                  <span className="stat-label">Weight</span>
                  <span className="stat-value">
                    {weightInLbs} lbs ({weightInKg}kg)
                  </span>
                </div>
              </div>
            </div>

            {/* Right side - Stats and abilities */}
            <div className="pokemon-stats-section">
              {/* Stats */}
              <div className="stats-container">
                <h3 className="section-title">
                  <span className="title-icon">⚔️</span>
                  Base Stats
                </h3>
                <div className="stats-grid">
                  {pokemon.stats.map((stat) => (
                    <div key={stat.stat.name} className="stat-item">
                      <div className="stat-info">
                        <span className="stat-name">
                          {stat.stat.name.replace("-", " ")}
                        </span>
                        <span className="stat-value">{stat.base_stat}</span>
                      </div>
                      <div className="stat-bar-container">
                        <div
                          className="stat-bar"
                          style={{ width: `${(stat.base_stat / 255) * 100}%` }}
                          data-value={stat.base_stat}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Abilities */}
              <div className="abilities-container">
                <h3 className="section-title">
                  <span className="title-icon">✨</span>
                  Abilities
                </h3>
                <div className="abilities-grid">
                  {pokemon.abilities.map((ability) => (
                    <div key={ability.ability.name} className="ability-item">
                      {ability.ability.name.replace("-", " ")}
                      {ability.is_hidden && (
                        <span className="hidden-tag">Hidden</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Footer with add to team button */}
          <div className="pokemon-footer">
            <button
              className="add-to-team-button"
              onClick={() => {
                onAddToTeam(pokemon);
                onClose();
              }}
            >
              <span className="pokeball-icon"></span>
              Add to Team
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonDetails;
