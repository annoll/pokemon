import React from "react";

const BattleControls = ({
  selectedPokemon1,
  selectedPokemon2,
  onStartBattle,
  onResetSelection,
}) => {
  return (
    <div className="battle-controls">
      <button
        onClick={onStartBattle}
        disabled={!selectedPokemon1 || !selectedPokemon2}
      >
        Start Battle!
      </button>
      <button onClick={onResetSelection}>Reset Selection</button>
    </div>
  );
};

export default BattleControls;
