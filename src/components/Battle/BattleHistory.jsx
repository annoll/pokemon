import React from "react";

const BattleHistory = ({ battles }) => {
  // Group battles by date
  const groupedBattles = battles.reduce((acc, battle) => {
    const date = new Date(battle.date).toLocaleDateString();
    if (!acc[date]) {
      acc[date] = [];
    }
    acc[date].push(battle);
    return acc;
  }, {});

  return (
    <div className="battle-history-container">
      <h3 className="battle-history-title">
        <span className="title-icon">⚔️</span>
        Battle History
        <span className="title-icon">⚔️</span>
      </h3>

      {Object.entries(groupedBattles).length > 0 ? (
        Object.entries(groupedBattles).map(([date, dailyBattles]) => (
          <div key={date} className="daily-battles">
            <div className="battle-date-header">
              {date}
              <span className="battle-count">
                {dailyBattles.length} battles
              </span>
            </div>
            <div className="battle-list">
              {dailyBattles.map((battle, index) => (
                <div key={index} className="battle-card">
                  <div className="battle-participants">
                    <span
                      className={`pokemon-name ${
                        battle.winner === battle.pokemon1 ? "winner" : ""
                      }`}
                    >
                      {battle.pokemon1}
                    </span>
                    <span className="vs">VS</span>
                    <span
                      className={`pokemon-name ${
                        battle.winner === battle.pokemon2 ? "winner" : ""
                      }`}
                    >
                      {battle.pokemon2}
                    </span>
                  </div>
                  <div className="battle-result">
                    <div
                      className={`outcome ${
                        battle.winner === "draw" ? "draw" : "victory"
                      }`}
                    >
                      {battle.winner === "draw"
                        ? "Draw"
                        : `Winner: ${battle.winner}`}
                    </div>
                    <div className="battle-time">
                      {new Date(battle.date).toLocaleTimeString([], {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      ) : (
        <div className="no-battles">
          <img src="/no-battles.png" alt="No battles yet" />
          <p>No battles recorded yet</p>
        </div>
      )}
    </div>
  );
};

export default BattleHistory;
