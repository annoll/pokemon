import "./ToggleChips.css";

// A row of toggle buttons (aria-pressed). options: [{ value, label, title? }]
const ToggleChips = ({ options, selected, onSelect, label }) => (
  <div className="toggle-chips" role="group" aria-label={label}>
    {options.map((option) => (
      <button
        key={option.value ?? "all"}
        type="button"
        className="toggle-chips__chip"
        aria-pressed={selected === option.value}
        title={option.title}
        onClick={() => onSelect(option.value)}
      >
        {option.label}
      </button>
    ))}
  </div>
);

export default ToggleChips;
