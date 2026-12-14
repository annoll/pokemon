import { useMemo, useRef, useState } from "react";
import { Link, useOutletContext, useSearchParams } from "react-router";
import { storageService } from "../services/localStorage";
import { buildCollectionStats } from "../utils/collectionStats";
import { buildShareQuery, cleanName, parseShareParams } from "../utils/trainerCard";
import Button from "../components/ui/Button";
import Panel from "../components/ui/Panel";
import EmptyState from "../components/ui/EmptyState";
import TrainerCard from "../components/Trainer/TrainerCard";
import "./TrainerPage.css";

const SharedCard = ({ card, ownCaughtIds }) => {
  const stats = useMemo(
    () =>
      buildCollectionStats(
        Object.fromEntries(card.caughtIds.map((id) => [id, { status: "caught" }]))
      ),
    [card]
  );
  const inCommon = card.caughtIds.filter((id) => ownCaughtIds.includes(id)).length;

  return (
    <div className="trainer">
      <p className="trainer__banner">
        You are viewing a shared Pokedex card.
        {ownCaughtIds.length > 0 &&
          ` You both caught ${inCommon} of the same Pokemon.`}
      </p>
      <TrainerCard
        name={card.name}
        stats={stats}
        teamIds={card.teamIds}
        showSeen={false}
      />
      <Link to="/" viewTransition className="ui-button ui-button--primary trainer__cta">
        Start your own Pokedex
      </Link>
    </div>
  );
};

const OwnCard = () => {
  const { collection, team, showToast } = useOutletContext();
  const [name, setName] = useState(() => storageService.getTrainerName());
  const linkRef = useRef(null);
  const { stats } = collection;

  const teamIds = team.map((p) => p.id);
  const shareUrl = `${window.location.origin}/trainer?${buildShareQuery({
    name,
    caughtIds: stats.caughtIds,
    teamIds,
  })}`;

  const handleName = (event) => {
    const value = event.target.value.slice(0, 24);
    setName(value);
    storageService.saveTrainerName(value);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast("Share link copied");
    } catch {
      linkRef.current?.select();
      showToast("Could not copy. The link is selected, copy it manually.");
    }
  };

  return (
    <div className="trainer">
      <TrainerCard name={cleanName(name)} stats={stats} teamIds={teamIds} showSeen />
      <Panel title="Share your card">
        <label className="trainer__field" htmlFor="trainer-name">
          <span>Trainer name</span>
          <input
            id="trainer-name"
            type="text"
            className="trainer__input"
            value={name}
            maxLength={24}
            placeholder="Your name"
            onChange={handleName}
          />
        </label>
        <div className="trainer__share">
          <input
            ref={linkRef}
            className="trainer__input trainer__link"
            readOnly
            value={shareUrl}
            aria-label="Share link"
            onFocus={(event) => event.target.select()}
          />
          <Button variant="primary" onClick={copy}>
            Copy link
          </Button>
        </div>
        <p className="trainer__hint">
          The link holds your caught list and team. Share it again after you
          catch more.
        </p>
      </Panel>
    </div>
  );
};

const TrainerPage = () => {
  const [params] = useSearchParams();
  const { collection } = useOutletContext();

  if (params.has("d")) {
    const card = parseShareParams(params);
    if (!card) {
      return (
        <div className="trainer">
          <EmptyState>This trainer card link is not valid.</EmptyState>
          <Link to="/trainer" viewTransition>
            View your own card
          </Link>
        </div>
      );
    }
    return <SharedCard card={card} ownCaughtIds={collection.stats.caughtIds} />;
  }
  return <OwnCard />;
};

export default TrainerPage;
