import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getPokemonDetails } from "../../services/PokemonApi";
import "./TeamShowcase.css";

const SLOTS = 6;

// Shows up to six team members by id, fetching names and sprites.
const TeamShowcase = ({ ids }) => {
  const [members, setMembers] = useState({});
  const key = ids.join(",");

  useEffect(() => {
    let cancelled = false;
    Promise.all(ids.map((id) => getPokemonDetails(id).catch(() => null))).then(
      (list) => {
        if (cancelled) return;
        setMembers(Object.fromEntries(list.filter(Boolean).map((p) => [p.id, p])));
      }
    );
    return () => {
      cancelled = true;
    };
    // ids is represented by key
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return (
    <ul className="showcase">
      {Array.from({ length: SLOTS }, (_, i) => {
        const id = ids[i];
        const pokemon = id ? members[id] : null;
        return (
          <li key={i} className={`showcase__slot ${id ? "" : "is-empty"}`}>
            {pokemon ? (
              <Link to={`/pokemon/${pokemon.id}`} viewTransition className="showcase__link">
                <img src={pokemon.sprites.front_default} alt="" />
                <span>{pokemon.name}</span>
              </Link>
            ) : (
              <span className="showcase__empty">{id ? "..." : "Empty"}</span>
            )}
          </li>
        );
      })}
    </ul>
  );
};

export default TeamShowcase;
