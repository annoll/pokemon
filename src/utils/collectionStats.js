import { GENERATIONS, TOTAL_POKEMON } from "../data/generations";

// entries: { [id]: { status: "seen" | "caught" } }
export const buildCollectionStats = (entries) => {
  const ids = Object.keys(entries)
    .map(Number)
    .filter((id) => id >= 1 && id <= TOTAL_POKEMON);
  const caught = ids.filter((id) => entries[id].status === "caught");
  return {
    total: TOTAL_POKEMON,
    caught: caught.length,
    seen: ids.length,
    caughtIds: caught,
    byGeneration: GENERATIONS.map((gen) => {
      const inGen = (id) => id >= gen.start && id <= gen.end;
      return {
        ...gen,
        total: gen.end - gen.start + 1,
        caught: caught.filter(inGen).length,
        seen: ids.filter(inGen).length,
      };
    }),
  };
};
