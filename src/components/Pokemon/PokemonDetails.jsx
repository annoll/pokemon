import { Link } from "react-router";
import Button from "../ui/Button";
import Chip from "../ui/Chip";
import TypeBadge from "./TypeBadge";
import { primaryTypeColor } from "../../utils/typeColors";
import "./PokemonDetails.css";

const MAX_BASE_STAT = 255;

const STAT_LABELS = {
  hp: "HP",
  attack: "Attack",
  defense: "Defense",
  "special-attack": "Sp. Atk",
  "special-defense": "Sp. Def",
  speed: "Speed",
};

const PokemonDetails = ({
  pokemon,
  prevId,
  nextId,
  onAddToTeam,
  onToggleFavorite,
  isFavorite,
  onCompare,
  isComparing,
  status,
}) => {
  // Height in feet/inches and weight in lbs, alongside the metric values
  const heightInMeters = pokemon.height / 10;
  const heightInFeet = Math.floor(heightInMeters * 3.28084);
  const heightInInches = Math.round(
    (heightInMeters * 3.28084 - heightInFeet) * 12
  );
  const weightInKg = pokemon.weight / 10;
  const weightInLbs = (weightInKg * 2.20462).toFixed(1);

  return (
    <article
      className="details"
      style={{ "--tint": primaryTypeColor(pokemon) }}
    >
      <nav className="details__top" aria-label="Pokemon navigation">
        <Link to="/" viewTransition className="details__back">
          <span aria-hidden="true">←</span> All
        </Link>
        <div className="details__nav">
          {prevId ? (
            <Link
              to={`/pokemon/${prevId}`}
              viewTransition
              className="details__step"
            >
              <span aria-hidden="true">‹</span> Prev
            </Link>
          ) : (
            <span className="details__step is-disabled">
              <span aria-hidden="true">‹</span> Prev
            </span>
          )}
          <Link
            to={`/pokemon/${nextId}`}
            viewTransition
            className="details__step"
          >
            Next <span aria-hidden="true">›</span>
          </Link>
        </div>
      </nav>

      <div className="details__card">
        <header className="details__header">
          <h2 className="details__title">
            {pokemon.name}
            <span className="details__id">
              #{pokemon.id.toString().padStart(3, "0")}
            </span>
          </h2>
          {status !== "unseen" && (
            <span className={`details__status details__status--${status}`}>
              {status === "caught" ? "Caught" : "Seen"}
            </span>
          )}
        </header>

        <div className="details__body">
          <div className="details__summary">
            <div className="details__art">
              <img
                src={
                  pokemon.sprites.other["official-artwork"].front_default ||
                  pokemon.sprites.front_default
                }
                alt={pokemon.name}
                style={{ viewTransitionName: `pokemon-${pokemon.id}` }}
              />
            </div>

            <div className="details__types">
              {pokemon.types.map((type) => (
                <TypeBadge key={type.slot} type={type.type.name} />
              ))}
            </div>

            <dl className="details__facts">
              <div className="details__fact">
                <dt>Height</dt>
                <dd>
                  {heightInFeet}'{heightInInches}" ({heightInMeters}m)
                </dd>
              </div>
              <div className="details__fact">
                <dt>Weight</dt>
                <dd>
                  {weightInLbs} lbs ({weightInKg}kg)
                </dd>
              </div>
            </dl>
          </div>

          <div className="details__info">
            <section>
              <h3 className="details__section-title">Base stats</h3>
              <ul className="stats">
                {pokemon.stats.map((stat) => (
                  <li key={stat.stat.name} className="stats__row">
                    <span className="stats__name">
                      {STAT_LABELS[stat.stat.name] || stat.stat.name.replace("-", " ")}
                    </span>
                    <span className="stats__value">{stat.base_stat}</span>
                    <span className="stats__track">
                      <span
                        className="stats__bar"
                        style={{
                          width: `${(stat.base_stat / MAX_BASE_STAT) * 100}%`,
                        }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h3 className="details__section-title">Abilities</h3>
              <div className="details__abilities">
                {pokemon.abilities.map((ability) => (
                  <Chip key={ability.ability.name}>
                    {ability.ability.name.replace("-", " ")}
                    {ability.is_hidden && " (hidden)"}
                  </Chip>
                ))}
              </div>
            </section>
          </div>
        </div>

        <footer className="details__footer">
          <Button
            variant="ghost"
            onClick={() => onToggleFavorite(pokemon)}
            aria-pressed={isFavorite}
          >
            {isFavorite ? "Favorited" : "Favorite"}
          </Button>
          <Button
            variant="ghost"
            onClick={() => onCompare(pokemon)}
            aria-pressed={isComparing}
          >
            {isComparing ? "Comparing" : "Compare"}
          </Button>
          {status === "caught" ? (
            <Button variant="primary" onClick={() => onAddToTeam(pokemon)}>
              Add to Team
            </Button>
          ) : (
            <Link
              to="/explore"
              viewTransition
              className="ui-button ui-button--primary"
            >
              Catch it in Explore
            </Link>
          )}
        </footer>
      </div>
    </article>
  );
};

export default PokemonDetails;
