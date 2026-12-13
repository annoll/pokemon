import { useOutletContext } from "react-router";
import SearchBar from "../components/common/SearchBar";
import PokemonList from "../components/Pokemon/PokemonList";
import PokemonSkeleton from "../components/Pokemon/PokemonSkeleton";
import TeamRoster from "../components/Team/TeamRoster";
import ComparePanel from "../components/Compare/ComparePanel";
import FavoritesList from "../components/Favorites/FavoritesList";
import GenerationTabs from "../components/common/GenerationTabs";
import CollectionPanel from "../components/Collection/CollectionPanel";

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
    team,
    favorites,
    compare,
    setCompare,
    handleAddToTeam,
    handleRemoveFromTeam,
    toggleCompare,
    toggleFavorite,
  } = useOutletContext();

  const compareIds = compare.map((p) => p.id);

  return (
    <div className="app-main">
      <div className="app-search">
        <SearchBar
          query={query}
          setQuery={setQuery}
          onSearch={handleSearch}
          disabled={isLoading}
        />
        <GenerationTabs
          selected={generation}
          onSelect={handleSelectGeneration}
        />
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
            compareIds={compareIds}
            statusOf={collection.statusOf}
          />
        )}
      </div>

      <div className="app-sidebar">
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
      </div>
    </div>
  );
};

export default HomePage;
