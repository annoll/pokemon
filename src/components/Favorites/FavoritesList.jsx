import Panel from "../ui/Panel";
import Button from "../ui/Button";
import EmptyState from "../ui/EmptyState";
import "./FavoritesList.css";

const FavoritesList = ({ favorites, onSelect, onToggleFavorite }) => (
  <Panel title="Favorites">
    {favorites.length > 0 ? (
      <ul className="fav-list">
        {favorites.map((pokemon) => (
          <li key={pokemon.id} className="fav-list__item">
            <button
              type="button"
              className="fav-list__open"
              onClick={() => onSelect(pokemon)}
              aria-label={`View details for ${pokemon.name}`}
            >
              <img
                className="fav-list__sprite"
                src={pokemon.sprites.front_default}
                alt=""
              />
              <span className="fav-list__name">{pokemon.name}</span>
            </button>
            <Button
              variant="ghost"
              onClick={() => onToggleFavorite(pokemon)}
              aria-label={`Remove ${pokemon.name} from favorites`}
            >
              Remove
            </Button>
          </li>
        ))}
      </ul>
    ) : (
      <EmptyState>No favorites yet. Tap the heart on a card.</EmptyState>
    )}
  </Panel>
);

export default FavoritesList;
