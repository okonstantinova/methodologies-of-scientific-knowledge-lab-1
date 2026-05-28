import { useMemo } from 'react';
import type { FilterState, Recipe } from '../types';
import { getAllRecipes, filterRecipes } from '../services/recipeService';

// хук возвращает рецепты, отфильтрованные по текущему состоянию фильтров
export function useRecipes(filters: FilterState): Recipe[] {
  // полный список рецептов читается из json один раз
  const all = useMemo(() => getAllRecipes(), []);
  // фильтрация пересчитывается только при изменении фильтров
  return useMemo(() => filterRecipes(all, filters), [all, filters]);
}
