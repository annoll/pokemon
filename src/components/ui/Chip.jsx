import "./Chip.css";

// color: optional CSS color for the small leading dot (e.g. a type color)
const Chip = ({ color, className = "", children }) => (
  <span className={`ui-chip ${className}`.trim()}>
    {color && (
      <span
        className="ui-chip__dot"
        style={{ background: color }}
        aria-hidden="true"
      />
    )}
    {children}
  </span>
);

export default Chip;
