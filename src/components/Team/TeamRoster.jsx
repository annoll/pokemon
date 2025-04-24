import React from "react";
import TeamMember from "./TeamMember";

const TeamRoster = ({ team, onRemove, onSelectForBattle }) => {
  return (
    <div className="team-roster">
      <h3>Your Team ({team.length}/6)</h3>
      <div className="team-members">
        {team.map((pokemon) => (
          <TeamMember
            key={pokemon.id}
            pokemon={pokemon}
            onRemove={onRemove}
            onSelectForBattle={onSelectForBattle}
          />
        ))}
      </div>
    </div>
  );
};

export default TeamRoster;
