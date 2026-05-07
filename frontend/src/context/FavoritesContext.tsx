"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type FavoritesContextType = {
  favoritesCount: number;
  setFavoritesCount: React.Dispatch<React.SetStateAction<number>>;
};

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favoritesCount, setFavoritesCount] = useState(0);

  return (
    <FavoritesContext.Provider value={{ favoritesCount, setFavoritesCount }}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavoritesContext() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavoritesContext must be used within FavoritesProvider");
  }

  return context;
}