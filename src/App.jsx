import { useState, useEffect, useRef } from "react";
import {
  Link,
  NavLink,
  Outlet,
  ScrollRestoration,
  useLocation,
} from "react-router";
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
  const { pathname } = useLocation();

  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const limit = 12;

  // The collection sheet closes when you go to another page
  useEffect(() => {
    setSidebarOpen(false);
  }, [pathname]);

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
        `Catch ${pokemon.name} first. You can find it in Explore.`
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
            Collection
            <svg
              className="app-nav__chevron"
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 9l6 6 6-6" />
            </svg>
          </button>
        </nav>
      </header>

      <div className="app-shell">
        <aside
          id="sidebar"
          className={`app-sidebar ${sidebarOpen ? "is-open" : ""}`}
          aria-label="My collection"
        >
          <button
            type="button"
            className="app-sidebar__close"
            onClick={() => setSidebarOpen(false)}
          >
            Close
          </button>
          {pathname !== "/trainer" && (
            <CollectionPanel stats={collection.stats} />
          )}
          <TeamRoster
            team={team}
            onRemove={handleRemoveFromTeam}
            onCompare={toggleCompare}
            compareIds={compareIds}
          />
          {compare.length > 0 && (
            <ComparePanel
              pokemon={compare}
              onRemove={toggleCompare}
              onClear={() => setCompare([])}
            />
          )}
          <FavoritesList
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
          />
        </aside>

        <main className="app-content">
          <Outlet context={context} />
        </main>
      </div>

      <nav className="tabbar" aria-label="Main">
        <NavLink to="/" end viewTransition>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="4" y="4" width="6.5" height="6.5" rx="1.5" />
            <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5" />
            <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5" />
            <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5" />
          </svg>
          <span>Pokedex</span>
        </NavLink>
        <NavLink to="/explore" viewTransition>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="8.5" />
            <path d="M15.5 8.5l-2 5-5 2 2-5z" />
          </svg>
          <span>Explore</span>
        </NavLink>
        <NavLink to="/trainer" viewTransition>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="8.5" r="3.5" />
            <path d="M5 20c.8-3.6 3.5-5.5 7-5.5s6.2 1.9 7 5.5" />
          </svg>
          <span>Trainer</span>
        </NavLink>
        <button
          type="button"
          className={sidebarOpen ? "is-active" : ""}
          aria-expanded={sidebarOpen}
          aria-controls="sidebar"
          onClick={() => setSidebarOpen(!sidebarOpen)}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M5 5h14v14H5z" />
            <path d="M9 5v14M5 10h4M5 15h4" />
          </svg>
          <span>Collection</span>
        </button>
      </nav>

      <Toast message={toast} />
      <ScrollRestoration />
    </div>
  );
}

export default App;
