import { useCallback, useEffect, useMemo, useState } from "react";
import { storageService } from "../services/localStorage";
import { GENERATIONS, TOTAL_POKEMON } from "../data/generations";

// Collection state: which Pokemon the user has seen or caught.
const useCollection = () => {
  const [entries, setEntries] = useState(() => storageService.getCollection());

  useEffect(() => {
    try {
      storageService.saveCollection(entries);
    } catch (error) {
      console.error("Failed to save collection:", error);
    }
  }, [entries]);

  // Viewing a Pokemon marks it as seen, but never downgrades a caught one.
  const markSeen = useCallback((id) => {
    setEntries((prev) =>
      prev[id]
        ? prev
        : { ...prev, [id]: { status: "seen", at: new Date().toISOString() } }
    );
  }, []);

  const markCaught = useCallback((id) => {
    setEntries((prev) =>
      prev[id]?.status === "caught"
        ? prev
        : { ...prev, [id]: { status: "caught", at: new Date().toISOString() } }
    );
  }, []);

  const toggleCaught = useCallback((id) => {
    setEntries((prev) => ({
      ...prev,
      [id]:
        prev[id]?.status === "caught"
          ? { status: "seen", at: prev[id].at }
          : { status: "caught", at: new Date().toISOString() },
    }));
  }, []);

  const statusOf = useCallback(
    (id) => entries[id]?.status ?? "unseen",
    [entries]
  );

  const stats = useMemo(() => {
    const ids = Object.keys(entries)
      .map(Number)
      .filter((id) => id >= 1 && id <= TOTAL_POKEMON);
    const caught = ids.filter((id) => entries[id].status === "caught");
    return {
      total: TOTAL_POKEMON,
      caught: caught.length,
      seen: ids.length,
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
  }, [entries]);

  return { statusOf, markSeen, markCaught, toggleCaught, stats };
};

export default useCollection;
