import { GENERATIONS } from "../../data/generations";
import "./GenerationTabs.css";

// Filter the list by generation. Buttons act as toggles: null means "All".
const GenerationTabs = ({ selected, onSelect }) => (
  <div className="gen-tabs" role="group" aria-label="Filter by generation">
    <button
      type="button"
      className="gen-tabs__tab"
      aria-pressed={selected === null}
      onClick={() => onSelect(null)}
    >
      All
    </button>
    {GENERATIONS.map((gen) => (
      <button
        key={gen.id}
        type="button"
        className="gen-tabs__tab"
        aria-pressed={selected === gen.id}
        title={`Generation ${gen.id}: #${gen.start} to #${gen.end}`}
        onClick={() => onSelect(gen.id)}
      >
        {gen.region}
      </button>
    ))}
  </div>
);

export default GenerationTabs;
