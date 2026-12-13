import Button from "../ui/Button";
import "./BattleControls.css";

const BattleControls = ({
  selectedPokemon1,
  selectedPokemon2,
  onStartBattle,
  onResetSelection,
}) => (
  <div className="battle-actions">
    <Button
      variant="primary"
      className="battle-actions__start"
      onClick={onStartBattle}
      disabled={!selectedPokemon1 || !selectedPokemon2}
    >
      Start battle
    </Button>
    <Button onClick={onResetSelection}>Reset</Button>
  </div>
);

export default BattleControls;
