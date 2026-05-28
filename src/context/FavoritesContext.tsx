import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { getRecipeById } from '../services/recipeService';
import { trackFavoriteAdded, trackFavoriteRemoved } from '../services/analyticsService';

// форма данных контекста избранного - список id и операции над ним
interface FavoritesContextType {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
}

// контекст избранного со значениями по умолчанию
const FavoritesContext = createContext<FavoritesContextType>({
  favorites: [],
  toggleFavorite: () => {},
  isFavorite: () => false,
});

// ключ хранения списка избранного в localStorage
const STORAGE_KEY = 'khrum_favorites';

// провайдер контекста избранного - оборачивает приложение и хранит список id
export function FavoritesProvider({ children }: { children: ReactNode }) {
  // список id избранных рецептов - инициализируется из localStorage
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? (JSON.parse(stored) as string[]) : [];
    } catch {
      return [];
    }
  });

  // синхронизация состояния с localStorage при каждом изменении
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  // добавить или удалить рецепт из избранного и отправить событие в аналитику
  function toggleFavorite(id: string) {
    setFavorites(prev => {
      const wasFavorite = prev.includes(id);
      const name = getRecipeById(id)?.name ?? '';
      if (wasFavorite) {
        trackFavoriteRemoved(id, name);
        return prev.filter(f => f !== id);
      }
      trackFavoriteAdded(id, name);
      return [...prev, id];
    });
  }

  // проверить, находится ли рецепт в избранном
  function isFavorite(id: string) {
    return favorites.includes(id);
  }

  return (
    <FavoritesContext.Provider value={{ favorites, toggleFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
}

// хук-обёртка для доступа к контексту избранного из компонентов
export function useFavorites() {
  return useContext(FavoritesContext);
}
