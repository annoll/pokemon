import Panel from "../ui/Panel";
import EmptyState from "../ui/EmptyState";
import "./BattleHistory.css";

const formatTime = (iso) =>
  new Date(iso).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const BattleHistory = ({ battles }) => {
  const groupedBattles = battles.reduce((acc, battle) => {
    const date = new Date(battle.date).toLocaleDateString();
    if (!acc[date]) acc[date] = [];
    acc[date].push(battle);
    return acc;
  }, {});
  const groups = Object.entries(groupedBattles);

  return (
    <Panel title="History">
      {groups.length > 0 ? (
        groups.map(([date, dailyBattles]) => (
          <div key={date} className="history-day">
            <div className="history-day__header">
              <span>{date}</span>
              <span>{dailyBattles.length} battles</span>
            </div>
            <ul className="history-day__list">
              {dailyBattles.map((battle, index) => (
                <li key={index} className="history-item">
                  <span className="history-item__match">
                    {battle.pokemon1} vs {battle.pokemon2}
                  </span>
                  <span className="history-item__result">
                    {battle.winner === "draw"
                      ? "Draw"
                      : `${battle.winner} won`}
                    <span className="history-item__time">
                      {formatTime(battle.date)}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))
      ) : (
        <EmptyState>No battles recorded yet.</EmptyState>
      )}
    </Panel>
  );
};

export default BattleHistory;
