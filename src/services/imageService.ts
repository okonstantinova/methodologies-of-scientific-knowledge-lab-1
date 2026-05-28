import type { Recipe } from '../types';

// базовый url до папки с изображениями блюд
const BASE = import.meta.env.BASE_URL + 'dishes/';

// собрать ссылку на изображение рецепта по его id
export function getRecipeImage(recipe: Recipe): string {
  return BASE + recipe.id + '.jpg';
}

// экспорт базового url - используется при подстановке плейсхолдеров
export const DISH_IMAGE_BASE = BASE;
