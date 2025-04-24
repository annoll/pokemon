import React, { useState, useEffect } from "react";
import { searchPokemon } from "./services/pokemonApi";
import { storageService } from "./services/localStorage";
import SearchBar from "./components/common/SearchBar";
import PokemonList from "./components/Pokemon/PokemonList";
import PokemonDetails from "./components/Pokemon/PokemonDetails";
import TeamRoster from "./components/Team/TeamRoster";
import BattleControls from "./components/Battle/BattleControls";
import BattleLog from "./components/Battle/BattleLog";
import FavoritesList from "./components/Favorites/FavoritesList";
import BattleHistory from "./components/Battle/BattleHistory";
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
  const [selectedPokemon1, setSelectedPokemon1] = useState(null);
  const [selectedPokemon2, setSelectedPokemon2] = useState(null);
  const [battleLog, setBattleLog] = useState([]);
  const [winner, setWinner] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [battleHistory, setBattleHistory] = useState([]);

  const limit = 12;

  // Load initial data from localStorage
  useEffect(() => {
    const loadInitialData = () => {
      setIsLoading(true);
      try {
        setTeam(storageService.getTeam());
        setFavorites(storageService.getFavorites());
        setBattleHistory(storageService.getBattleHistory());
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
    if (team.length >= 6) {
      alert("Your team is already full (max 6 Pokemon)");
      return;
    }
    if (!team.some((p) => p.id === pokemon.id)) {
      const newTeam = [...team, pokemon];
      setTeam(newTeam);
      storageService.saveTeam(newTeam);
    }
  };

  const handleRemoveFromTeam = (pokemon) => {
    const newTeam = team.filter((p) => p.id !== pokemon.id);
    setTeam(newTeam);
    storageService.saveTeam(newTeam);

    if (selectedPokemon1?.id === pokemon.id) setSelectedPokemon1(null);
    if (selectedPokemon2?.id === pokemon.id) setSelectedPokemon2(null);
  };

  const handleSelectForBattle = (pokemon) => {
    if (!selectedPokemon1) {
      setSelectedPokemon1(pokemon);
    } else if (!selectedPokemon2 && pokemon.id !== selectedPokemon1.id) {
      setSelectedPokemon2(pokemon);
    }
  };

  const handleResetSelection = () => {
    setSelectedPokemon1(null);
    setSelectedPokemon2(null);
    setBattleLog([]);
    setWinner(null);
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

  const handleStartBattle = () => {
    if (!selectedPokemon1 || !selectedPokemon2) return;

    setIsLoading(true);

    const newBattleLog = [];
    let roundsWon1 = 0;
    let roundsWon2 = 0;

    // Get HP, Attack, and Speed stats
    const getStat = (pokemon, statName) => {
      return (
        pokemon.stats.find((s) => s.stat.name === statName)?.base_stat || 0
      );
    };

    const hp1 = getStat(selectedPokemon1, "hp");
    const hp2 = getStat(selectedPokemon2, "hp");
    const attack1 = getStat(selectedPokemon1, "attack");
    const attack2 = getStat(selectedPokemon2, "attack");
    const speed1 = getStat(selectedPokemon1, "speed");
    const speed2 = getStat(selectedPokemon2, "speed");

    // HP Round
    newBattleLog.push(
      `HP Round: ${selectedPokemon1.name} (${hp1}) vs ${selectedPokemon2.name} (${hp2})`
    );
    if (hp1 > hp2) {
      roundsWon1++;
      newBattleLog.push(`${selectedPokemon1.name} wins the HP round!`);
    } else if (hp2 > hp1) {
      roundsWon2++;
      newBattleLog.push(`${selectedPokemon2.name} wins the HP round!`);
    } else {
      newBattleLog.push(`HP round is a tie!`);
    }

    // Attack Round
    newBattleLog.push(
      `Attack Round: ${selectedPokemon1.name} (${attack1}) vs ${selectedPokemon2.name} (${attack2})`
    );
    if (attack1 > attack2) {
      roundsWon1++;
      newBattleLog.push(`${selectedPokemon1.name} wins the Attack round!`);
    } else if (attack2 > attack1) {
      roundsWon2++;
      newBattleLog.push(`${selectedPokemon2.name} wins the Attack round!`);
    } else {
      newBattleLog.push(`Attack round is a tie!`);
    }

    // Speed Round
    newBattleLog.push(
      `Speed Round: ${selectedPokemon1.name} (${speed1}) vs ${selectedPokemon2.name} (${speed2})`
    );
    if (speed1 > speed2) {
      roundsWon1++;
      newBattleLog.push(`${selectedPokemon1.name} wins the Speed round!`);
    } else if (speed2 > speed1) {
      roundsWon2++;
      newBattleLog.push(`${selectedPokemon2.name} wins the Speed round!`);
    } else {
      newBattleLog.push(`Speed round is a tie!`);
    }

    // Determine winner
    let battleWinner = null;
    if (roundsWon1 > roundsWon2) {
      battleWinner = selectedPokemon1.name;
      newBattleLog.push(`${selectedPokemon1.name} wins the battle!`);
    } else if (roundsWon2 > roundsWon1) {
      battleWinner = selectedPokemon2.name;
      newBattleLog.push(`${selectedPokemon2.name} wins the battle!`);
    } else {
      newBattleLog.push(`The battle is a draw!`);
    }

    setBattleLog(newBattleLog);
    setWinner(battleWinner);

    // Save battle result
    try {
      const battleResult = {
        pokemon1: selectedPokemon1.name,
        pokemon2: selectedPokemon2.name,
        pokemon1Id: selectedPokemon1.id,
        pokemon2Id: selectedPokemon2.id,
        log: newBattleLog,
        winner: battleWinner,
        date: new Date().toISOString(),
      };

      const savedResult = storageService.saveBattleResult(battleResult);
      setBattleHistory([...battleHistory, savedResult]);
    } catch (error) {
      console.error("Failed to save battle result:", error);
    }

    setIsLoading(false);
  };

  return (
    <div className="app">
      <header>
        <h1>Pokemon Simulator</h1>
      </header>

      <div className="main-content">
        <div className="search-section">
          <SearchBar
            query={query}
            setQuery={setQuery}
            onSearch={handleSearch}
            disabled={isLoading}
          />
          {isLoading ? (
            <div className="loading-indicator">
              <div className="pokeball-loading"></div>
              <p>Loading Pokemon...</p>
            </div>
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
            />
          )}
        </div>

        <div className="team-section">
          <TeamRoster
            team={team}
            onRemove={handleRemoveFromTeam}
            onSelectForBattle={handleSelectForBattle}
            onToggleFavorite={toggleFavorite}
            favorites={favorites}
          />

          <FavoritesList
            favorites={favorites}
            onSelect={handleViewDetails}
            onToggleFavorite={toggleFavorite}
          />

          <div className="battle-section">
            <h3>Battle Arena</h3>
            <div className="selected-pokemon">
              <div className="pokemon-selection">
                {selectedPokemon1 && (
                  <div>
                    <img
                      src={selectedPokemon1.sprites.front_default}
                      alt={selectedPokemon1.name}
                    />
                    <p>{selectedPokemon1.name}</p>
                  </div>
                )}
              </div>
              <div className="vs">VS</div>
              <div className="pokemon-selection">
                {selectedPokemon2 && (
                  <div>
                    <img
                      src={selectedPokemon2.sprites.front_default}
                      alt={selectedPokemon2.name}
                    />
                    <p>{selectedPokemon2.name}</p>
                  </div>
                )}
              </div>
            </div>

            <BattleControls
              selectedPokemon1={selectedPokemon1}
              selectedPokemon2={selectedPokemon2}
              onStartBattle={handleStartBattle}
              onResetSelection={handleResetSelection}
              isLoading={isLoading}
            />

            <BattleLog battleLog={battleLog} winner={winner} />
          </div>

          <BattleHistory battles={battleHistory} />
        </div>
      </div>

      {selectedPokemon && (
        <PokemonDetails
          pokemon={selectedPokemon}
          onClose={handleCloseDetails}
          onAddToTeam={handleAddToTeam}
          onToggleFavorite={toggleFavorite}
          isFavorite={favorites.some((fav) => fav.id === selectedPokemon.id)}
        />
      )}
    </div>
  );
}

export default App;
