import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getPokemonDetails } from "../../services/PokemonApi";
import { dailyPokemonId } from "../../utils/explore";
import "./DailyEncounter.css";

// One mystery Pokemon per day, the same for everyone. Revealed once seen.
const DailyEncounter = ({ statusOf }) => {
  const id = dailyPokemonId();
  const [pokemon, setPokemon] = useState(null);

  useEffect(() => {
    let cancelled = false;
    getPokemonDetails(id)
      .then((data) => !cancelled && setPokemon(data))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [id]);

  const status = statusOf(id);
  const revealed = status !== "unseen";
  const caught = status === "caught";
  const artwork =
    pokemon?.sprites.other["official-artwork"].front_default ||
    pokemon?.sprites.front_default;

  let text = "A mystery Pokemon is out there today. Can you catch it?";
  if (caught) text = "Already in your collection. Come back tomorrow for a new one.";
  else if (revealed) text = "You saw it, but it got away. Try again?";

  return (
    <section className="daily" aria-label="Today's encounter">
      <div className={`daily__art ${revealed ? "is-revealed" : ""}`}>
        {artwork ? (
          <img
            src={artwork}
            alt={revealed ? pokemon.name : "Silhouette of today's Pokemon"}
          />
        ) : (
          <span className="daily__placeholder" aria-hidden="true">
            ?
          </span>
        )}
      </div>
      <div className="daily__body">
        <span className="daily__eyebrow">Today's encounter</span>
        <h2 className="daily__title">
          {revealed && pokemon ? pokemon.name : "Who's that Pokemon?"}
        </h2>
        <p className="daily__text">{text}</p>
        <Link
          to="/explore?daily=1"
          viewTransition
          className="ui-button ui-button--primary daily__cta"
        >
          {caught ? "Encounter again" : "Find it"}
        </Link>
      </div>
    </section>
  );
};

export default DailyEncounter;
