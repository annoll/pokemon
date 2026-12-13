import Panel from "../ui/Panel";
import Button from "../ui/Button";
import EmptyState from "../ui/EmptyState";
import TypeBadge from "../Pokemon/TypeBadge";
import "./ComparePanel.css";

const STATS = [
  { key: "hp", label: "HP" },
  { key: "attack", label: "Attack" },
  { key: "defense", label: "Defense" },
  { key: "special-attack", label: "Sp. Atk" },
  { key: "special-defense", label: "Sp. Def" },
  { key: "speed", label: "Speed" },
];
const MAX_BASE_STAT = 255;

const getStat = (pokemon, key) =>
  pokemon.stats.find((s) => s.stat.name === key)?.base_stat ?? 0;

// Rows for the table plus who leads in how many stats.
const buildComparison = (a, b) => {
  const rows = STATS.map(({ key, label }) => {
    const left = getStat(a, key);
    const right = getStat(b, key);
    return { key, label, left, right };
  });
  const totalLeft = rows.reduce((sum, r) => sum + r.left, 0);
  const totalRight = rows.reduce((sum, r) => sum + r.right, 0);
  const leftWins = rows.filter((r) => r.left > r.right).length;
  const rightWins = rows.filter((r) => r.right > r.left).length;
  return { rows, totalLeft, totalRight, leftWins, rightWins };
};

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1);

const summary = (a, b, c) => {
  if (c.leftWins === c.rightWins) {
    return `Even match: ${c.leftWins} stats each (totals ${c.totalLeft} vs ${c.totalRight}).`;
  }
  const leader = c.leftWins > c.rightWins ? a : b;
  const wins = Math.max(c.leftWins, c.rightWins);
  const total = c.leftWins > c.rightWins ? c.totalLeft : c.totalRight;
  const other = c.leftWins > c.rightWins ? c.totalRight : c.totalLeft;
  return `${capitalize(leader.name)} leads in ${wins} of 6 stats (total ${total} vs ${other}).`;
};

const Slot = ({ pokemon, onRemove }) => (
  <div className="compare-slot">
    <img
      className="compare-slot__sprite"
      src={pokemon.sprites.front_default}
      alt=""
    />
    <span className="compare-slot__name">{pokemon.name}</span>
    <div className="compare-slot__types">
      {pokemon.types.map((type) => (
        <TypeBadge key={type.slot} type={type.type.name} />
      ))}
    </div>
    <Button
      variant="ghost"
      className="compare-slot__remove"
      onClick={() => onRemove(pokemon)}
      aria-label={`Remove ${pokemon.name} from compare`}
    >
      Remove
    </Button>
  </div>
);

const EmptySlot = () => (
  <div className="compare-slot compare-slot--empty">Pick a Pokemon</div>
);

const Bar = ({ value, side, wins }) => (
  <span className={`compare-bar compare-bar--${side}`}>
    <span
      className={`compare-bar__fill ${wins ? "is-leading" : ""}`}
      style={{ width: `${(value / MAX_BASE_STAT) * 100}%` }}
    />
  </span>
);

const ComparePanel = ({ pokemon, onRemove, onClear }) => {
  const [a, b] = pokemon;
  const comparison = a && b ? buildComparison(a, b) : null;

  return (
    <Panel title="Compare">
      {pokemon.length === 0 ? (
        <EmptyState>
          Pick two Pokemon with the compare button to see their stats side by
          side.
        </EmptyState>
      ) : (
        <>
          <div className="compare-slots">
            {a ? <Slot pokemon={a} onRemove={onRemove} /> : <EmptySlot />}
            {b ? <Slot pokemon={b} onRemove={onRemove} /> : <EmptySlot />}
          </div>

          {comparison && (
            <>
              <ul className="compare-rows">
                {comparison.rows.map((row) => (
                  <li key={row.key} className="compare-row">
                    <span className="compare-row__label">{row.label}</span>
                    <span
                      className={`compare-row__value compare-row__value--left ${
                        row.left > row.right ? "is-leading" : ""
                      }`}
                    >
                      {row.left}
                    </span>
                    <Bar
                      value={row.left}
                      side="left"
                      wins={row.left > row.right}
                    />
                    <Bar
                      value={row.right}
                      side="right"
                      wins={row.right > row.left}
                    />
                    <span
                      className={`compare-row__value compare-row__value--right ${
                        row.right > row.left ? "is-leading" : ""
                      }`}
                    >
                      {row.right}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="compare-summary" role="status">
                {summary(a, b, comparison)}
              </p>
            </>
          )}

          <Button onClick={onClear}>Clear</Button>
        </>
      )}
    </Panel>
  );
};

export default ComparePanel;
