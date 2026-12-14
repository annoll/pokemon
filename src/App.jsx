import { useState, useEffect, useRef } from "react";
import { Link, NavLink, Outlet, ScrollRestoration } from "react-router";
import { searchPokemon } from "./services/PokemonApi";
import { storageService } from "./services/localStorage";
import Toast from "./components/ui/Toast";
import TeamRoster from "./components/Team/TeamRoster";
import ComparePanel from "./components/Compare/ComparePanel";
import FavoritesList from "./components/Favorites/FavoritesList";
import CollectionPanel from "./components/Collection/CollectionPanel";
import useCollection from "./hooks/useCollection";
import { getGeneration } from "./data/generations";
import { debounce } from "lodash";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [pokemonList, setPokemonList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [team, setTeam] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [compare, setCompare] = useState([]);
  const [generation, setGeneration] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const collection = useCollection();

  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const limit = 12;

  const showToast = (message) => {
    setToast(message);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 3000);
  };

  // Load initial data from localStorage
  useEffect(() => {
    const loadInitialData = () => {
      setIsLoading(true);
      try {
        setTeam(storageService.getTeam());
        setFavorites(storageService.getFavorites());
      } catch (error) {
        console.error("Failed to load initial data:", error);
      }
      setIsLoading(false);
    };

    loadInitialData();
  }, []);

  // Fetch Pokemon data
  useEffect(() => {
    fetchPokemon();
  }, [currentPage, query, generation]);

  const fetchPokemon = async () => {
    setIsLoading(true);
    try {
      const { results, count } = await searchPokemon(
        query,
        currentPage,
        limit,
        getGeneration(generation)
      );
      setPokemonList(results);
      setTotalPages(Math.ceil(count / limit));
    } catch (error) {
      console.error("Error fetching Pokemon:", error);
    }
    setIsLoading(false);
  };

  const handleSearch = debounce(() => {
    setCurrentPage(1);
    fetchPokemon();
  }, 300);

  const handleSelectGeneration = (id) => {
    setGeneration(id);
    setCurrentPage(1);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleAddToTeam = (pokemon) => {
    if (team.some((p) => p.id === pokemon.id)) {
      showToast(`${pokemon.name} is already in your team`);
      return;
    }
    if (team.length >= 6) {
      showToast("Your team is full (max 6). Remove someone first.");
      return;
    }
    if (collection.statusOf(pokemon.id) !== "caught") {
      showToast(
        `Catch ${pokemon.name} first. Try Explore, or mark it as caught on its page.`
      );
      return;
    }
    const newTeam = [...team, pokemon];
    setTeam(newTeam);
    storageService.saveTeam(newTeam);
    showToast(`${pokemon.name} added to your team`);
  };

  const handleRemoveFromTeam = (pokemon) => {
    const newTeam = team.filter((p) => p.id !== pokemon.id);
    setTeam(newTeam);
    storageService.saveTeam(newTeam);
  };

  const toggleCompare = (pokemon) => {
    if (compare.some((p) => p.id === pokemon.id)) {
      setCompare(compare.filter((p) => p.id !== pokemon.id));
      return;
    }
    if (compare.length >= 2) {
      showToast("Compare holds 2 Pokemon. Remove one first.");
      return;
    }
    setCompare([...compare, pokemon]);
  };

  const toggleFavorite = (pokemon) => {
    try {
      if (favorites.some((fav) => fav.id === pokemon.id)) {
        storageService.removeFavorite(pokemon.id);
        setFavorites(favorites.filter((fav) => fav.id !== pokemon.id));
      } else {
        const newFavorite = storageService.addFavorite(pokemon);
        setFavorites([...favorites, newFavorite]);
      }
    } catch (error) {
      console.error("Failed to update favorites:", error);
    }
  };

  const context = {
    showToast,
    query,
    setQuery,
    handleSearch,
    isLoading,
    limit,
    pokemonList,
    currentPage,
    totalPages,
    handlePageChange,
    generation,
    handleSelectGeneration,
    collection,
    team,
    favorites,
    compare,
    setCompare,
    handleAddToTeam,
    handleRemoveFromTeam,
    toggleCompare,
    toggleFavorite,
  };
  const compareIds = compare.map((p) => p.id);

  return (
    <div className="app">
      <header className="app-header">
        <Link to="/" viewTransition className="app-header__home">
          <h1>Pokedex</h1>
        </Link>
        <nav className="app-nav" aria-label="Main">
          <NavLink to="/" end viewTransition>
            Pokedex
          </NavLink>
          <NavLink to="/explore" viewTransition>
            Explore
          </NavLink>
          <NavLink to="/trainer" viewTransition>
            Trainer
          </NavLink>
          <button
            type="button"
            className="app-nav__panel"
            aria-expanded={sidebarOpen}
            aria-controls="sidebar"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            My collection
          </button>
        </nav>
      </header>

      <div className="app-shell">
        <aside
          id="sidebar"
          className={`app-sidebar ${sidebarOpen ? "is-open" : ""}`}
          aria-label="My collection"
        >
          <CollectionPanel stats={collection.stats} />
          <TeamRoster
            team={team}
            onRemove={handleRemoveFromTeam}
            onCompare={toggleCompare}
            compareIds={compareIds}
          />
          <ComparePanel
            pokemon={compare}
            onRemove={toggleCompare}
            onClear={() => setCompare([])}
          />
          <FavoritesList
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        </aside>

        <main className="app-content">
          <Outlet context={context} />
        </main>
      </div>

      <Toast message={toast} />
      <ScrollRestoration />
    </div>
  );
}

export default App;
