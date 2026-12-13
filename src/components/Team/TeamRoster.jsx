import Panel from "../ui/Panel";
import EmptyState from "../ui/EmptyState";
import TeamMember from "./TeamMember";
import "./TeamRoster.css";

const MAX_TEAM = 6;

const TeamRoster = ({ team, onRemove, onCompare, compareIds })  => (
  <Panel title={`Team (${team.length}/${MAX_TEAM})`}>
    {team.length > 0 ? (
      <ul className="roster">
        {team.map((pokemon) => (
          <TeamMember
            key={pokemon.id}
            pokemon={pokemon}
            onRemove={onRemove}
            onCompare={onCompare}
            isComparing={compareIds.includes(pokemon.id)}
          />
        ))}
      </ul>
    ) : (
      <EmptyState>Your team is empty. Catch some Pokemon, then add them here.</EmptyState>
    )}
  </Panel>
);

export default TeamRoster;
