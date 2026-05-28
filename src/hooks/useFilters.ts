import { useState } from 'react';
import type { FilterState } from '../types';

// дефолтные верхние границы слайдеров фильтра
export const DEFAULT_MAX_COOKING_TIME = 180;
export const DEFAULT_MAX_CALORIES = 2000;

// исходное состояние фильтров - всё пусто, ограничения по максимуму
const initialFilters: FilterState = {
  search: '',
  mealType: '',
  cookingMethod: '',
  meatType: '',
  maxCookingTime: DEFAULT_MAX_COOKING_TIME,
  maxCalories: DEFAULT_MAX_CALORIES,
  isVegetarian: false,
  isVegan: false,
  difficulty: '',
};

// хук состояния фильтров каталога - значения и операции над ними
export function useFilters() {
  // текущее состояние всех фильтров одной формы
  const [filters, setFilters] = useState<FilterState>(initialFilters);

  // обновить одно поле фильтра по ключу
  function updateFilter<K extends keyof FilterState>(key: K, value: FilterState[K]) {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }

  // сбросить все фильтры к исходному состоянию
  function resetFilters() {
    setFilters(initialFilters);
  }

  // применить готовый набор фильтров - используется для быстрых сценариев
  function applyScenario(overrides: Partial<FilterState>) {
    setFilters({ ...initialFilters, ...overrides });
  }

  return { filters, updateFilter, resetFilters, applyScenario };
}
