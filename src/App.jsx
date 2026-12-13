import React, { useState, useEffect, useRef } from "react";
import { searchPokemon } from "./services/PokemonApi";
import { storageService } from "./services/localStorage";
import SearchBar from "./components/common/SearchBar";
import PokemonList from "./components/Pokemon/PokemonList";
import PokemonDetails from "./components/Pokemon/PokemonDetails";
import PokemonSkeleton from "./components/Pokemon/PokemonSkeleton";
import Toast from "./components/ui/Toast";
import TeamRoster from "./components/Team/TeamRoster";
import ComparePanel from "./components/Compare/ComparePanel";
import FavoritesList from "./components/Favorites/FavoritesList";
import { debounce } from "lodash";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [pokemonList, setPokemonList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [team, setTeam] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [compare, setCompare] = useState([]);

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
  }, [currentPage, query]);

  const fetchPokemon = async () => {
    setIsLoading(true);
    try {
      const { results, count } = await searchPokemon(query, currentPage, limit);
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

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const handleViewDetails = (pokemon) => {
    setSelectedPokemon(pokemon);
  };

  const handleCloseDetails = () => {
    setSelectedPokemon(null);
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

  // Position of the open Pokemon in the current page (-1 when opened from Favorites)
  const selectedIndex = selectedPokemon
    ? pokemonList.findIndex((p) => p.id === selectedPokemon.id)
    : -1;

  return (
    <div className="app">
      <header className="app-header">
        <h1>Pokedex</h1>
      </header>

      <div className="app-main">
        <div className="app-search">
          <SearchBar
            query={query}
            setQuery={setQuery}
            onSearch={handleSearch}
            disabled={isLoading}
          />
          {isLoading ? (
            <PokemonSkeleton count={limit} />
          ) : (
            <PokemonList
              pokemonList={pokemonList}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={handlePageChange}
              onViewDetails={handleViewDetails}
              onAddToTeam={handleAddToTeam}
              onToggleFavorite={toggleFavorite}
              favorites={favorites}
              onCompare={toggleCompare}
              compareIds={compare.map((p) => p.id)}
            />
          )}
        </div>

        <div className="app-sidebar">
          <TeamRoster
            team={team}
            onRemove={handleRemoveFromTeam}
            onCompare={toggleCompare}
            compareIds={compare.map((p) => p.id)}
            onToggleFavorite={toggleFavorite}
            favorites={favorites}
          />

          <ComparePanel
            pokemon={compare}
            onRemove={toggleCompare}
            onClear={() => setCompare([])}
          />

          <FavoritesList
            favorites={favorites}
            onSelect={handleViewDetails}
            onToggleFavorite={toggleFavorite}
          />

        </div>
      </div>

      {selectedPokemon && (
        <PokemonDetails
          pokemon={selectedPokemon}
          onClose={handleCloseDetails}
          onPrev={
            selectedIndex > 0
              ? () => setSelectedPokemon(pokemonList[selectedIndex - 1])
              : undefined
          }
          onNext={
            selectedIndex >= 0 && selectedIndex < pokemonList.length - 1
              ? () => setSelectedPokemon(pokemonList[selectedIndex + 1])
              : undefined
          }
          onAddToTeam={handleAddToTeam}
          onToggleFavorite={toggleFavorite}
          onCompare={toggleCompare}
          isComparing={compare.some((p) => p.id === selectedPokemon.id)}
          isFavorite={favorites.some((fav) => fav.id === selectedPokemon.id)}
        />
      )}
      <Toast message={toast} />
    </div>
  );
}

export default App;
