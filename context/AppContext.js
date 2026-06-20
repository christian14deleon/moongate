// context/AppContext.js
// A single, small context that holds the cross-screen state:
//   1. theme  -> isDark + toggle, and the resolved `colors` object
//   2. library -> favorite ids + recently-played ids, with helpers
//
// State is kept in memory (resets on reload). The README explains how to
// add AsyncStorage if you want it to persist between launches.

import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { darkColors, lightColors } from '../theme/colors';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [isDark, setIsDark] = useState(true); // dark by default for a night app
  const [favorites, setFavorites] = useState([]); // array of session ids
  const [recent, setRecent] = useState([]); // array of session ids, newest first

  const colors = isDark ? darkColors : lightColors;

  const toggleTheme = useCallback(() => setIsDark((v) => !v), []);

  const toggleFavorite = useCallback((id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }, []);

  const isFavorite = useCallback((id) => favorites.includes(id), [favorites]);

  // Record a play: move the id to the front, cap the list at 10 entries.
  const addRecent = useCallback((id) => {
    setRecent((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 10));
  }, []);

  // useMemo so consumers don't re-render unless something they use changes.
  const value = useMemo(
    () => ({
      isDark,
      colors,
      toggleTheme,
      favorites,
      toggleFavorite,
      isFavorite,
      recent,
      addRecent,
    }),
    [isDark, colors, toggleTheme, favorites, toggleFavorite, isFavorite, recent, addRecent]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Convenience hook so screens just call useApp().
export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
