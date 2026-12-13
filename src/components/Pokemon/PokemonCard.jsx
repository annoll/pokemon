import { Link } from "react-router";
import Card from "../ui/Card";
import Button from "../ui/Button";
import TypeBadge from "./TypeBadge";
import "./PokemonCard.css";

const PokemonCard = ({
  pokemon,
  onAddToTeam,
  onToggleFavorite,
  isFavorite,
  onCompare,
  isComparing,
  isCaught,
}) => {
  const number = `#${String(pokemon.id).padStart(3, "0")}`;

  return (
    <Card as="article" className="pokemon-card">
      <div className="pokemon-card__media">
        {isCaught && <span className="pokemon-card__caught">Caught</span>}
        <Link
          to={`/pokemon/${pokemon.id}`}
          viewTransition
          className="pokemon-card__view"
          aria-label={`View details for ${pokemon.name}`}
        >
          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
            style={{ viewTransitionName: `pokemon-${pokemon.id}` }}
          />
        </Link>
        <button
          type="button"
          className={`pokemon-card__favorite ${isFavorite ? "is-active" : ""}`}
          onClick={() => onToggleFavorite(pokemon)}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={isFavorite ? "currentColor" : "none"}
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z" />
          </svg>
        </button>
      </div>

      <div className="pokemon-card__body">
        <span className="pokemon-card__number">{number}</span>
        <h3 className="pokemon-card__name">{pokemon.name}</h3>
        <div className="pokemon-card__types">
          {pokemon.types.map((type) => (
            <TypeBadge key={type.slot} type={type.type.name} />
          ))}
        </div>
      </div>

      <div className="pokemon-card__actions">
        <Button
          className="pokemon-card__add"
          onClick={() => onAddToTeam(pokemon)}
        >
          Add to Team
        </Button>
        <Button
          className="pokemon-card__compare"
          onClick={() => onCompare(pokemon)}
          aria-pressed={isComparing}
          aria-label={
            isComparing
              ? `Remove ${pokemon.name} from compare`
              : `Compare ${pokemon.name}`
          }
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M8 4v16M16 4v16M4 9h8M12 15h8" />
          </svg>
        </Button>
      </div>
    </Card>
  );
};

export default PokemonCard;
