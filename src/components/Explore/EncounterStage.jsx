import { Link } from "react-router";
import Button from "../ui/Button";
import TypeBadge from "../Pokemon/TypeBadge";
import { difficultyLabel } from "../../utils/explore";
import "./EncounterStage.css";

const ART_PHASES = ["wild", "throwing", "caught", "fled"];

const Ball = ({ throwing }) => (
  <svg
    className={`stage__ball ${throwing ? "is-throwing" : ""}`}
    width="64"
    height="64"
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    aria-hidden="true"
  >
    <circle cx="32" cy="32" r="26" />
    <path d="M6 32h52" />
    <circle cx="32" cy="32" r="8" fill="var(--surface)" />
  </svg>
);

const message = ({ phase, encounter, throwsLeft, broke, wasNew, habitatLabel }) => {
  const name = encounter?.pokemon.name;
  switch (phase) {
    case "searching":
      return `Searching ${habitatLabel.toLowerCase()}...`;
    case "wild":
      return broke
        ? `It broke free! ${throwsLeft} ${throwsLeft === 1 ? "throw" : "throws"} left.`
        : "A wild Pokemon appeared! Who is it?";
    case "throwing":
      return "Throwing the ball...";
    case "caught":
      return `Gotcha! ${name} was caught. ${
        wasNew ? "New entry added to your collection." : "Already in your collection."
      }`;
    case "fled":
      return `It got away! It was ${name}.`;
    case "error":
      return "Could not reach PokeAPI. Try again.";
    default:
      return "Pick a habitat and head out.";
  }
};

const EncounterStage = ({
  phase,
  encounter,
  throwsLeft,
  broke,
  wasNew,
  habitatLabel,
  hasExplored,
  onExplore,
  onThrow,
  onRun,
}) => {
  const revealed = phase === "caught" || phase === "fled";
  const showArt = encounter && ART_PHASES.includes(phase);
  const busy = phase === "searching" || phase === "throwing";
  const pokemon = encounter?.pokemon;
  const artwork =
    pokemon?.sprites.other["official-artwork"].front_default ||
    pokemon?.sprites.front_default;

  return (
    <div className="stage">
      <div
        className={`stage__art ${revealed ? "is-revealed" : ""} ${
          phase === "wild" ? "is-wild" : ""
        } ${phase === "throwing" ? "is-throwing" : ""}`}
      >
        {showArt ? (
          <img
            src={artwork}
            alt={revealed ? pokemon.name : "Silhouette of an unknown Pokemon"}
          />
        ) : (
          <span className="stage__placeholder" aria-hidden="true">
            ?
          </span>
        )}
        {phase === "throwing" && <Ball throwing />}
      </div>

      <p className="stage__message" role="status" aria-live="polite">
        {message({ phase, encounter, throwsLeft, broke, wasNew, habitatLabel })}
      </p>

      {revealed && (
        <div className="stage__result">
          <div className="stage__identity">
            <span className="stage__name">{pokemon.name}</span>
            <span className="stage__number">
              #{pokemon.id.toString().padStart(3, "0")}
            </span>
          </div>
          <div className="stage__types">
            {pokemon.types.map((type) => (
              <TypeBadge key={type.slot} type={type.type.name} />
            ))}
          </div>
          <p className="stage__difficulty">
            Catch difficulty: {difficultyLabel(encounter.species.capture_rate)}
          </p>
          <Link to={`/pokemon/${pokemon.id}`} viewTransition>
            View entry
          </Link>
        </div>
      )}

      <div className="stage__actions">
        {phase === "wild" ? (
          <>
            <Button variant="primary" onClick={onThrow}>
              Throw ball ({throwsLeft} left)
            </Button>
            <Button onClick={onRun}>Run</Button>
          </>
        ) : (
          <Button variant="primary" onClick={onExplore} disabled={busy}>
            {hasExplored ? "Explore again" : `Explore ${habitatLabel}`}
          </Button>
        )}
      </div>
    </div>
  );
};

export default EncounterStage;
