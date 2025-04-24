import React from "react";

const BattleLog = ({ battleLog, winner }) => {
  // Categorize log entries by round for better organization
  const rounds = [];
  let currentRound = [];

  battleLog.forEach((log, index) => {
    if (log.includes("Round:")) {
      if (currentRound.length > 0) {
        rounds.push(currentRound);
        currentRound = [];
      }
    }
    currentRound.push(log);
  });

  if (currentRound.length > 0) {
    rounds.push(currentRound);
  }

  return (
    <div className="battle-log-container">
      <div className="battle-log-header">
        <h3 className="battle-log-title">
          <span className="pokeball-icon"></span>
          BATTLE LOG
          <span className="pokeball-icon"></span>
        </h3>
      </div>

      <div className="battle-log-content">
        {rounds.length > 0 ? (
          rounds.map((round, roundIndex) => (
            <div key={roundIndex} className="battle-round">
              <div className="round-header">
                {round[0].replace("Round:", "ROUND").replace("vs", "VS")}
              </div>
              <div className="round-messages">
                {round.slice(1).map((log, logIndex) => (
                  <div
                    key={`${roundIndex}-${logIndex}`}
                    className={`log-entry ${
                      log.includes("wins") ? "winner-entry" : ""
                    }`}
                  >
                    {log}
                  </div>
                ))}
              </div>
            </div>
          ))
        ) : (
          <div className="empty-log">No battle has occurred yet</div>
        )}
      </div>

      {winner && (
        <div className="battle-winner">
          <div className="winner-ribbon"></div>
          <div className="winner-content">
            <span className="trophy-icon">🏆</span>
            <h4>VICTORY GOES TO: {winner.toUpperCase()}</h4>
            <span className="trophy-icon">🏆</span>
          </div>
          <div className="winner-ribbon"></div>
        </div>
      )}
    </div>
  );
};

export default BattleLog;
