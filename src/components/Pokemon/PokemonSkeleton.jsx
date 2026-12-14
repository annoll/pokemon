import "./PokemonSkeleton.css";

// Placeholder grid shown while a page of Pokemon loads. Matches the card layout.
const PokemonSkeleton = ({ count = 12 }) => (
  <div className="pokemon-grid" aria-busy="true" aria-label="Loading Pokemon">
    {Array.from({ length: count }, (_, i) => (
      <div key={i} className="skeleton-card">
        <div className="skeleton skeleton-card__media" />
        <div className="skeleton-card__body">
          <div className="skeleton skeleton-card__line skeleton-card__line--short" />
          <div className="skeleton skeleton-card__line" />
        </div>
        <div className="skeleton skeleton-card__button" />
      </div>
    ))}
  </div>
);

export default PokemonSkeleton;
