import "./Panel.css";

// A titled section container used in the sidebar (Team, Favorites, ...).
const Panel = ({ title, className = "", children }) => (
  <section className={`ui-panel ${className}`.trim()}>
    {title && <h2 className="ui-panel__title">{title}</h2>}
    {children}
  </section>
);

export default Panel;
