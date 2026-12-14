import { Link } from "react-router";
import Card from "../ui/Card";
import TypeBadge from "./TypeBadge";
import { primaryTypeColor } from "../../utils/typeColors";
import "./PokemonCard.css";

// A card is a door to the detail page. Team and compare actions live there.
const PokemonCard = ({ pokemon, onToggleFavorite, isFavorite, isCaught }) => {
  const number = `#${String(pokemon.id).padStart(3, "0")}`;

  return (
    <Card
      as="article"
      className={`pokemon-card ${isCaught ? "is-caught" : ""}`}
    >
      <div
        className="pokemon-card__media"
        style={{ "--tint": primaryTypeColor(pokemon) }}
      >
        {isCaught && (
          <span className="pokemon-card__caught" role="img" aria-label="Caught">
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          </span>
        )}
        <Link
          to={`/pokemon/${pokemon.id}`}
          viewTransition
          className="pokemon-card__view"
          aria-label={`View details for ${pokemon.name}`}
        >
          <img
            src={pokemon.sprites.front_default}
            alt={pokemon.name}
            loading="lazy"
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
    </Card>
  );
};

export default PokemonCard;
