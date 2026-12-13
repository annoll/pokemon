import { useEffect, useState } from "react";
import { useNavigate, useOutletContext, useParams } from "react-router";
import { getPokemonDetails } from "../services/PokemonApi";
import PokemonDetails from "../components/Pokemon/PokemonDetails";
import PokemonSkeleton from "../components/Pokemon/PokemonSkeleton";
import NotFound from "./NotFound";

const PokemonPage = () => {
  const { id } = useParams();
  const pokemonId = Number(id);
  const navigate = useNavigate();
  const {
    pokemonList,
    favorites,
    compare,
    collection,
    handleAddToTeam,
    toggleFavorite,
    toggleCompare,
  } = useOutletContext();

  const fromList = pokemonList.find((p) => p.id === pokemonId) ?? null;
  const [loaded, setLoaded] = useState(null);
  const [failed, setFailed] = useState(false);
  const pokemon = fromList ?? (loaded?.id === pokemonId ? loaded : null);

  // Fetch only when the Pokemon is not already in the current list.
  useEffect(() => {
    if (fromList || !Number.isInteger(pokemonId) || pokemonId < 1) return;
    let cancelled = false;
    setFailed(false);
    getPokemonDetails(pokemonId)
      .then((data) => !cancelled && setLoaded(data))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [pokemonId, fromList]);

  // Opening a Pokemon counts as seeing it.
  const { markSeen } = collection;
  const shownId = pokemon?.id;
  useEffect(() => {
    if (shownId) markSeen(shownId);
  }, [shownId, markSeen]);

  const prevId = pokemonId > 1 ? pokemonId - 1 : null;
  const nextId = pokemonId + 1;

  // Arrow keys step through the Pokedex (ignored while typing in a field).
  useEffect(() => {
    const onKeyDown = (e) => {
      if (["INPUT", "TEXTAREA"].includes(e.target.tagName)) return;
      if (e.key === "ArrowLeft" && prevId) {
        navigate(`/pokemon/${prevId}`, { viewTransition: true });
      }
      if (e.key === "ArrowRight") {
        navigate(`/pokemon/${nextId}`, { viewTransition: true });
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [navigate, prevId, nextId]);

  if (!Number.isInteger(pokemonId) || pokemonId < 1 || failed) {
    return <NotFound />;
  }
  if (!pokemon) return <PokemonSkeleton count={1} />;

  return (
    <PokemonDetails
      pokemon={pokemon}
      prevId={prevId}
      nextId={nextId}
      onAddToTeam={handleAddToTeam}
      onToggleFavorite={toggleFavorite}
      isFavorite={favorites.some((f) => f.id === pokemon.id)}
      onCompare={toggleCompare}
      isComparing={compare.some((p) => p.id === pokemon.id)}
      status={collection.statusOf(pokemon.id)}
      onToggleCaught={() => collection.toggleCaught(pokemon.id)}
    />
  );
};

export default PokemonPage;
