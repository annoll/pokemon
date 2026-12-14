import { useEffect, useRef, useState } from "react";
import { Link, useOutletContext, useSearchParams } from "react-router";
import {
  getHabitatSpeciesIds,
  getPokemonDetails,
  getSpecies,
} from "../services/PokemonApi";
import { HABITATS } from "../data/habitats";
import { TOTAL_POKEMON } from "../data/generations";
import {
  MAX_THROWS,
  catchChance,
  dailyPokemonId,
  pickEncounterId,
} from "../utils/explore";
import Panel from "../components/ui/Panel";
import ToggleChips from "../components/ui/ToggleChips";
import EncounterStage from "../components/Explore/EncounterStage";
import "./ExplorePage.css";

const ALL_IDS = Array.from({ length: TOTAL_POKEMON }, (_, i) => i + 1);
const THROW_MS = 1400;

const ExplorePage = () => {
  const { collection } = useOutletContext();
  const [params] = useSearchParams();
  const daily = params.get("daily") === "1";
  const { statusOf, markSeen, markCaught, stats } = collection;

  const [habitat, setHabitat] = useState("grassland");
  const [phase, setPhase] = useState("idle");
  const [encounter, setEncounter] = useState(null);
  const [throwsUsed, setThrowsUsed] = useState(0);
  const [broke, setBroke] = useState(false);
  const [wasNew, setWasNew] = useState(false);
  const [hasExplored, setHasExplored] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const habitatLabel = daily
    ? "Today's encounter"
    : HABITATS.find((h) => h.value === habitat).label;
  const busy = phase === "searching" || phase === "throwing";

  const explore = async () => {
    setPhase("searching");
    setEncounter(null);
    setThrowsUsed(0);
    setBroke(false);
    setHasExplored(true);
    try {
      let id;
      if (daily) {
        id = dailyPokemonId();
      } else {
        const ids =
          habitat === "anywhere" ? ALL_IDS : await getHabitatSpeciesIds(habitat);
        if (ids.length === 0) throw new Error("No Pokemon in this habitat");
        id = pickEncounterId(ids, (i) => statusOf(i) === "caught");
      }
      const [pokemon, species] = await Promise.all([
        getPokemonDetails(id),
        getSpecies(id),
      ]);
      setEncounter({ pokemon, species });
      setPhase("wild");
    } catch (error) {
      console.error("Explore failed:", error);
      setPhase("error");
    }
  };

  const throwBall = () => {
    setPhase("throwing");
    timer.current = setTimeout(() => {
      const { pokemon, species } = encounter;
      const used = throwsUsed + 1;
      setThrowsUsed(used);
      if (Math.random() < catchChance(species.capture_rate)) {
        setWasNew(statusOf(pokemon.id) !== "caught");
        markCaught(pokemon.id);
        setPhase("caught");
      } else if (used >= MAX_THROWS) {
        markSeen(pokemon.id);
        setPhase("fled");
      } else {
        setBroke(true);
        setPhase("wild");
      }
    }, THROW_MS);
  };

  const run = () => {
    markSeen(encounter.pokemon.id);
    setPhase("fled");
  };

  return (
    <div className="explore">
      <Panel title="Explore">
        {daily ? (
          <p className="explore__daily">
            Today's encounter is waiting. It can show up anywhere.{" "}
            <Link to="/explore" viewTransition>
              Explore freely instead
            </Link>
          </p>
        ) : (
          <ToggleChips
            options={HABITATS}
            selected={habitat}
            onSelect={(value) => !busy && phase !== "wild" && setHabitat(value)}
            label="Choose a habitat"
            wrap
          />
        )}
        <EncounterStage
          phase={phase}
          encounter={encounter}
          throwsLeft={MAX_THROWS - throwsUsed}
          broke={broke}
          wasNew={wasNew}
          habitatLabel={habitatLabel}
          hasExplored={hasExplored}
          onExplore={explore}
          onThrow={throwBall}
          onRun={run}
        />
        <p className="explore__progress">
          Caught {stats.caught} / {stats.total}
        </p>
      </Panel>
    </div>
  );
};

export default ExplorePage;
