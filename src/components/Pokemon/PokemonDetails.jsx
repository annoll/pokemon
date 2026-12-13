import { useEffect, useRef } from "react";
import Button from "../ui/Button";
import Chip from "../ui/Chip";
import TypeBadge from "./TypeBadge";
import "./PokemonDetails.css";

const MAX_BASE_STAT = 255;

const PokemonDetails = ({
  pokemon,
  onClose,
  onAddToTeam,
  onPrev,
  onNext,
  onCompare,
  isComparing,
}) => {
  const closeRef = useRef(null);

  // Esc closes, arrow keys move between Pokemon, focus starts on Close.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  if (!pokemon) return null;

  // Height in feet/inches and weight in lbs, alongside the metric values
  const heightInMeters = pokemon.height / 10;
  const heightInFeet = Math.floor(heightInMeters * 3.28084);
  const heightInInches = Math.round(
    (heightInMeters * 3.28084 - heightInFeet) * 12
  );
  const weightInKg = pokemon.weight / 10;
  const weightInLbs = (weightInKg * 2.20462).toFixed(1);

  return (
    <div
      className="details-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="details"
        role="dialog"
        aria-modal="true"
        aria-labelledby="details-title"
      >
        <header className="details__header">
          <h2 id="details-title" className="details__title">
            {pokemon.name}
            <span className="details__id">
              #{pokemon.id.toString().padStart(3, "0")}
            </span>
          </h2>
          <button
            type="button"
            className="details__close"
            ref={closeRef}
            onClick={onClose}
            aria-label="Close"
          >
            &times;
          </button>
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
                      {stat.stat.name.replace("-", " ")}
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
          <div className="details__nav">
            <Button onClick={onPrev} disabled={!onPrev}>
              Previous
            </Button>
            <Button onClick={onNext} disabled={!onNext}>
              Next
            </Button>
          </div>
          <Button onClick={() => onCompare(pokemon)} aria-pressed={isComparing}>
            {isComparing ? "Comparing" : "Compare"}
          </Button>
          <Button
            variant="primary"
            onClick={() => {
              onAddToTeam(pokemon);
              onClose();
            }}
          >
            Add to Team
          </Button>
        </footer>
      </div>
    </div>
  );
};

export default PokemonDetails;
