import { useCallback, useEffect, useMemo, useState } from "react";
import { storageService } from "../services/localStorage";
import { buildCollectionStats } from "../utils/collectionStats";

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

  const stats = useMemo(() => buildCollectionStats(entries), [entries]);

  return { statusOf, markSeen, markCaught, toggleCaught, stats };
};

export default useCollection;
