import React from "react";

const TeamMember = ({ pokemon, onRemove, onSelectForBattle }) => {
  return (
    <div className="team-member">
      <img src={pokemon.sprites.front_default} alt={pokemon.name} />
      <h4>{pokemon.name}</h4>
      <div className="team-member-actions">
        <button onClick={() => onSelectForBattle(pokemon)}>Select</button>
        <button onClick={() => onRemove(pokemon)}>Remove</button>
      </div>
    </div>
  );
};

export default TeamMember;
