import { useOutletContext } from "react-router";
import SearchBar from "../components/common/SearchBar";
import PokemonList from "../components/Pokemon/PokemonList";
import PokemonSkeleton from "../components/Pokemon/PokemonSkeleton";
import GenerationTabs from "../components/common/GenerationTabs";
import DailyEncounter from "../components/Daily/DailyEncounter";

const HomePage = () => {
  const {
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
    favorites,
    compare,
    handleAddToTeam,
    toggleCompare,
    toggleFavorite,
  } = useOutletContext();

  return (
    <div className="app-search">
      <DailyEncounter statusOf={collection.statusOf} />
      <SearchBar
        query={query}
        setQuery={setQuery}
        onSearch={handleSearch}
        disabled={isLoading}
      />
      <GenerationTabs selected={generation} onSelect={handleSelectGeneration} />
      {isLoading ? (
        <PokemonSkeleton count={limit} />
      ) : (
        <PokemonList
          pokemonList={pokemonList}
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
          onAddToTeam={handleAddToTeam}
          onToggleFavorite={toggleFavorite}
          favorites={favorites}
          onCompare={toggleCompare}
          compareIds={compare.map((p) => p.id)}
          statusOf={collection.statusOf}
        />
      )}
    </div>
  );
};

export default HomePage;
