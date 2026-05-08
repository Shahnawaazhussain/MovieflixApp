import { createContext, useEffect, useMemo, useState } from 'react';

export const WatchlistContext = createContext(null);

const WATCHLIST_STORAGE_KEY = 'movieflix-watchlist';

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState([]);

  useEffect(() => {
    const saved = localStorage.getItem(WATCHLIST_STORAGE_KEY);
    if (saved) {
      try {
        setWatchlist(JSON.parse(saved));
      } catch {
        setWatchlist([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(WATCHLIST_STORAGE_KEY, JSON.stringify(watchlist));
  }, [watchlist]);

  const addToWatchlist = (item) => {
    setWatchlist((current) => {
      if (current.some((entry) => entry.id === item.id && entry.type === item.type)) {
        return current;
      }
      return [...current, item];
    });
  };

  const removeFromWatchlist = (id, type) => {
    setWatchlist((current) => current.filter((item) => item.id !== id || item.type !== type));
  };

  const isInWatchlist = (id, type) => watchlist.some((item) => item.id === id && item.type === type);

  const value = useMemo(
    () => ({ watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist }),
    [watchlist]
  );

  return <WatchlistContext.Provider value={value}>{children}</WatchlistContext.Provider>;
}
