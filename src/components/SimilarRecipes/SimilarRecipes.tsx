import { useMemo } from 'react';
import type { Recipe } from '../../types';
import { getSimilarRecipes } from '../../services/recipeService';
import RecipeCard from '../RecipeCard/RecipeCard';
import './SimilarRecipes.css';

// пропсы блока - текущий рецепт и количество похожих
interface SimilarRecipesProps {
  recipe: Recipe;
  limit?: number;
}

// блок "похожие рецепты" под детальной карточкой
export default function SimilarRecipes({ recipe, limit = 4 }: SimilarRecipesProps) {
  // список похожих рецептов - пересчитывается при смене текущего
  const similar = useMemo(() => getSimilarRecipes(recipe, limit), [recipe, limit]);

  if (similar.length === 0) return null;

  return (
    <section
      className="similar-recipes"
      aria-labelledby="similar-recipes-heading"
    >
      <header className="similar-recipes-header">
        <h2 id="similar-recipes-heading" className="similar-recipes-title">
          Похожие рецепты
        </h2>
        <p className="similar-recipes-subtitle">Возможно, вам тоже понравится</p>
      </header>
      <div className="similar-recipes-grid">
        {similar.map((r) => (
          <RecipeCard key={r.id} recipe={r} />
        ))}
      </div>
    </section>
  );
}
