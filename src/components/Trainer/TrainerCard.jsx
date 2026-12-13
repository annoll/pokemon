import Panel from "../ui/Panel";
import CollectionPanel from "../Collection/CollectionPanel";
import TeamShowcase from "./TeamShowcase";
import "./TrainerCard.css";

// A trainer's Pokedex summary. Used for the user's own card and shared ones.
const TrainerCard = ({ name, stats, teamIds, showSeen }) => (
  <article className="trainer-card">
    <header className="trainer-card__header">
      <span className="trainer-card__eyebrow">Pokedex card</span>
      <h2 className="trainer-card__name">{name || "Trainer"}</h2>
    </header>
    <CollectionPanel stats={stats} showSeen={showSeen} />
    <Panel title="Team">
      <TeamShowcase ids={teamIds} />
    </Panel>
  </article>
);

export default TrainerCard;
