import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getRecipeById } from '../../services/recipeService';
import {
  trackRecipeView,
  trackRecipeScroll,
  trackRecipeTimeSpent,
} from '../../services/analyticsService';
import RecipeDetail from '../../components/RecipeDetail/RecipeDetail';
import SimilarRecipes from '../../components/SimilarRecipes/SimilarRecipes';
import './RecipePage.css';

// страница рецепта - детальная карточка и блок похожих рецептов
export default function RecipePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  // рецепт по id из url - undefined, если не найден
  const recipe = id ? getRecipeById(id) : undefined;

  // отправка просмотра и прокрутка наверх при переходе между рецептами -
  // нужно, чтобы клик по похожему рецепту открывал страницу с верха
  useEffect(() => {
    if (recipe) {
      trackRecipeView(recipe.id, recipe.name);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else if (id) {
      navigate('/', { replace: true });
    }
  }, [recipe, id, navigate]);

  // время на странице рецепта - отправляется при размонтировании
  useEffect(() => {
    if (!recipe) return;
    const start = Date.now();
    return () => {
      const seconds = Math.round((Date.now() - start) / 1000);
      trackRecipeTimeSpent(recipe.id, recipe.name, seconds);
    };
  }, [recipe]);

  // глубина прокрутки страницы рецепта - срабатывает на 25 / 50 / 75 / 100 %
  useEffect(() => {
    if (!recipe) return;
    const reached = new Set<number>();
    const thresholds = [25, 50, 75, 100];

    function onScroll() {
      const el = document.documentElement;
      const scrolled = el.scrollTop + window.innerHeight;
      const total = el.scrollHeight;
      const pct = Math.round((scrolled / total) * 100);

      for (const t of thresholds) {
        if (pct >= t && !reached.has(t)) {
          reached.add(t);
          trackRecipeScroll(recipe!.id, recipe!.name, t);
        }
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [recipe]);

  if (!recipe) return null;

  return (
    <div className="recipe-page">
      <RecipeDetail recipe={recipe} />
      <SimilarRecipes recipe={recipe} />
    </div>
  );
}
