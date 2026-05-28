// идентификатор счётчика яндекс.метрики
const COUNTER_ID = 109042107;

// безопасный вызов метода метрики - проверяет наличие глобального ym
function ym(method: string, ...args: unknown[]) {
  if (typeof window !== 'undefined' && typeof window.ym === 'function') {
    window.ym(COUNTER_ID, method, ...args);
  }
}

// фиксация просмотра страницы при смене маршрута в spa
export function trackPageHit(url: string) {
  ym('hit', url, { title: document.title });
}

// источник клика по карточке рецепта - основная сетка или баннер на главной
export type RecipeCardSource = 'grid' | 'hero';

// клик по карточке рецепта в каталоге
export function trackRecipeCardClick(
  recipeId: string | number,
  recipeName: string,
  source: RecipeCardSource = 'grid',
) {
  ym('reachGoal', 'recipe_card_click', {
    recipe_id: recipeId,
    recipe_name: recipeName,
    source,
  });
}

// просмотр детальной страницы рецепта
export function trackRecipeView(recipeId: string | number, recipeName: string) {
  ym('reachGoal', 'recipe_view', { recipe_id: recipeId, recipe_name: recipeName });
}

// глубина прокрутки на странице рецепта - срабатывает на 25 / 50 / 75 / 100 %
export function trackRecipeScroll(recipeId: string | number, recipeName: string, depthPct: number) {
  ym('reachGoal', 'recipe_scroll', { recipe_id: recipeId, recipe_name: recipeName, depth_pct: depthPct });
}

// время, проведённое на странице рецепта, в секундах - отправляется при уходе
export function trackRecipeTimeSpent(recipeId: string | number, recipeName: string, seconds: number) {
  ym('reachGoal', 'recipe_time_spent', { recipe_id: recipeId, recipe_name: recipeName, seconds });
}

// клик по чипу популярного сценария фильтрации
export function trackScenarioClick(scenarioId: string, scenarioLabel: string) {
  ym('reachGoal', 'scenario_click', { scenario_id: scenarioId, scenario_label: scenarioLabel });
}

// применение одного фильтра
export function trackFilterApplied(filterType: string, value: string | number | boolean) {
  ym('reachGoal', 'filter_applied', { filter_type: filterType, value });
}

// сброс всех фильтров
export function trackFilterReset() {
  ym('reachGoal', 'filter_reset');
}

// ввод поискового запроса
export function trackSearchPerformed(query: string) {
  ym('reachGoal', 'search_performed', { query });
}

// поиск не дал результатов
export function trackSearchZeroResults(query: string) {
  ym('reachGoal', 'search_zero_results', { query });
}

// клик по карточке результата поиска - с позицией в выдаче
export function trackSearchResultClicked(query: string, recipeId: string | number, recipeName: string, position: number) {
  ym('reachGoal', 'search_result_clicked', {
    query,
    recipe_id: recipeId,
    recipe_name: recipeName,
    position,
  });
}

// полная комбинация фильтров в момент применения
export function trackFilterComboApplied(combo: Record<string, string | number | boolean>) {
  ym('reachGoal', 'filter_combo_applied', combo);
}

// добавление рецепта в избранное
export function trackFavoriteAdded(recipeId: string | number, recipeName: string) {
  ym('reachGoal', 'favorite_added', { recipe_id: recipeId, recipe_name: recipeName });
}

// удаление рецепта из избранного
export function trackFavoriteRemoved(recipeId: string | number, recipeName: string) {
  ym('reachGoal', 'favorite_removed', { recipe_id: recipeId, recipe_name: recipeName });
}

// признак вовлечённой сессии - срабатывает один раз за визит
export function trackEngagedSession() {
  ym('reachGoal', 'engaged_session');
}

// рецепт дочитан до конца - 100% прокрутки и минимальное время чтения
export function trackRecipeReadComplete(recipeId: string | number, recipeName: string, seconds: number) {
  ym('reachGoal', 'recipe_read_complete', {
    recipe_id: recipeId,
    recipe_name: recipeName,
    seconds,
  });
}

// отправка метрики core web vitals в виде пользовательского параметра
export function trackWebVital(name: string, value: number, rating: string) {
  ym('params', { web_vitals: { [name]: { value: Math.round(value), rating } } });
}
