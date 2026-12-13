import Panel from "../ui/Panel";
import "./CollectionPanel.css";

const RADIUS = 34;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const CollectionPanel = ({ stats, showSeen = true }) => {
  const ratio = stats.total ? stats.caught / stats.total : 0;
  const rounded = Math.round(ratio * 100);
  const percent = stats.caught > 0 && rounded === 0 ? "<1" : rounded;

  return (
    <Panel title="Collection">
      <div className="collection-summary">
        <div
          className="collection-ring"
          role="img"
          aria-label={`${stats.caught} of ${stats.total} caught`}
        >
          <svg width="88" height="88" viewBox="0 0 88 88" aria-hidden="true">
            <circle className="collection-ring__track" cx="44" cy="44" r={RADIUS} />
            <circle
              className="collection-ring__value"
              cx="44"
              cy="44"
              r={RADIUS}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={CIRCUMFERENCE * (1 - ratio)}
            />
          </svg>
          <span className="collection-ring__label">{percent}%</span>
        </div>
        <dl className="collection-figures">
          <div>
            <dt>Caught</dt>
            <dd>
              {stats.caught} <span>/ {stats.total}</span>
            </dd>
          </div>
          {showSeen && (
            <div>
              <dt>Seen</dt>
              <dd>{stats.seen}</dd>
            </div>
          )}
        </dl>
      </div>

      <ul className="collection-gens">
        {stats.byGeneration.map((gen) => (
          <li key={gen.id} className="collection-gen">
            <span className="collection-gen__name">{gen.region}</span>
            <span className="collection-gen__count">
              {gen.caught} / {gen.total}
            </span>
            <span className="collection-gen__track">
              <span
                className="collection-gen__bar"
                style={{ width: `${(gen.caught / gen.total) * 100}%` }}
              />
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
};

export default CollectionPanel;
