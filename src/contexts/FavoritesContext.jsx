import React, { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('petpal-favorites');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('petpal-favorites', JSON.stringify(favorites));
  }, [favorites]);

  const addToFavorites = (pet) => {
    setFavorites(prev => {
      if (prev.find(fav => fav.id === pet.id)) {
        return prev;
      }
      return [...prev, pet];
    });
  };

  const removeFromFavorites = (petId) => {
    setFavorites(prev => prev.filter(fav => fav.id !== petId));
  };

  const isFavorite = (petId) => {
    return favorites.some(fav => fav.id === petId);
  };

  const toggleFavorite = (pet) => {
    if (isFavorite(pet.id)) {
      removeFromFavorites(pet.id);
    } else {
      addToFavorites(pet);
    }
  };

  return (
    <FavoritesContext.Provider value={{
      favorites,
      addToFavorites,
      removeFromFavorites,
      isFavorite,
      toggleFavorite
    }}>
      {children}
    </FavoritesContext.Provider>
  );
};
