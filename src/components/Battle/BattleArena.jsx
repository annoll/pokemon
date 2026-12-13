import Panel from "../ui/Panel";
import BattleControls from "./BattleControls";
import BattleLog from "./BattleLog";
import "./BattleArena.css";

const Slot = ({ pokemon, emptyLabel }) =>
  pokemon ? (
    <div className="arena-slot">
      <img
        className="arena-slot__sprite"
        src={pokemon.sprites.front_default}
        alt=""
      />
      <span className="arena-slot__name">{pokemon.name}</span>
    </div>
  ) : (
    <div className="arena-slot arena-slot--empty">{emptyLabel}</div>
  );

const BattleArena = ({
  selectedPokemon1,
  selectedPokemon2,
  onStartBattle,
  onResetSelection,
  battleLog,
  winner,
}) => (
  <Panel title="Battle">
    <div className="arena-versus">
      <Slot pokemon={selectedPokemon1} emptyLabel="Pick a fighter" />
      <span className="arena-versus__label">VS</span>
      <Slot pokemon={selectedPokemon2} emptyLabel="Pick a second" />
    </div>
    <BattleControls
      selectedPokemon1={selectedPokemon1}
      selectedPokemon2={selectedPokemon2}
      onStartBattle={onStartBattle}
      onResetSelection={onResetSelection}
    />
    <BattleLog battleLog={battleLog} winner={winner} />
  </Panel>
);

export default BattleArena;
