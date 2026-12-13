import "./BattleLog.css";

// Group raw log lines into rounds. A line containing "Round:" starts a round.
const groupRounds = (battleLog) => {
  const rounds = [];
  let current = [];
  battleLog.forEach((line) => {
    if (line.includes("Round:") && current.length > 0) {
      rounds.push(current);
      current = [];
    }
    current.push(line);
  });
  if (current.length > 0) rounds.push(current);
  return rounds;
};

const BattleLog = ({ battleLog, winner }) => {
  const rounds = groupRounds(battleLog);

  return (
    <div className="log" role="log" aria-live="polite">
      {rounds.length > 0 ? (
        rounds.map((round, roundIndex) => (
          <div key={roundIndex} className="log__round">
            <div className="log__round-title">
              {round[0].replace("Round:", "Round").replace("vs", "vs.")}
            </div>
            {round.slice(1).map((line, lineIndex) => (
              <div
                key={`${roundIndex}-${lineIndex}`}
                className={`log__line ${
                  line.includes("wins") ? "log__line--win" : ""
                }`}
              >
                {line}
              </div>
            ))}
          </div>
        ))
      ) : (
        <div className="log__empty">No battle yet. Pick two team members.</div>
      )}

      {winner && (
        <div className="log__winner">Winner: {winner}</div>
      )}
    </div>
  );
};

export default BattleLog;
