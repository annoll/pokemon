import Button from "../ui/Button";
import "./TeamMember.css";

const TeamMember = ({ pokemon, onRemove, onSelectForBattle }) => (
  <li className="roster-item">
    <img
      className="roster-item__sprite"
      src={pokemon.sprites.front_default}
      alt=""
    />
    <span className="roster-item__name">{pokemon.name}</span>
    <Button
      className="roster-item__action"
      onClick={() => onSelectForBattle(pokemon)}
    >
      Select
    </Button>
    <Button
      variant="ghost"
      className="roster-item__action"
      onClick={() => onRemove(pokemon)}
      aria-label={`Remove ${pokemon.name} from team`}
    >
      Remove
    </Button>
  </li>
);

export default TeamMember;
