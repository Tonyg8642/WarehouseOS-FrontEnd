import { createContext, useContext, useEffect, useState } from "react";

import { HISTORY_KEY } from "../utils/constants";
const SearchHistoryContext = createContext(null);

export function SearchHistoryProvider({ children }) {
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const stored = window.localStorage.getItem(HISTORY_KEY);
    if (stored) {
      try {
        setHistory(JSON.parse(stored));
      } catch {
        setHistory([]);
      }
    }
  }, []);

  function saveSearchHistory(term, matchedItems) {
    const matchedSlice = matchedItems.slice(0, 3);
    const newEntry = {
      id: Date.now(),
      term,
      timestamp: new Date().toISOString(),
      matched: matchedSlice.map((item) => item.name),
      matchedDetails: matchedSlice.map((item) => ({
        id: item.id,
        name: item.name,
        itemNumber: item.itemNumber,
        image: item.image,
        price: item.price,
        arrival: item.arrival,
        quantity: item.quantity,
      })),
    };

    setHistory((currentHistory) => {
      const nextHistory = [
        newEntry,
        ...currentHistory.filter((entry) => entry.term !== term),
      ].slice(0, 10);
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(nextHistory));
      return nextHistory;
    });
  }

  function clearHistory() {
    setHistory([]);
    try {
      window.localStorage.removeItem(HISTORY_KEY);
    } catch {}
  }

  return (
    <SearchHistoryContext.Provider
      value={{ history, saveSearchHistory, clearHistory }}
    >
      {children}
    </SearchHistoryContext.Provider>
  );
}

export function useSearchHistory() {
  const context = useContext(SearchHistoryContext);
  if (!context) {
    throw new Error(
      "useSearchHistory must be used within SearchHistoryProvider",
    );
  }
  return context;
}
