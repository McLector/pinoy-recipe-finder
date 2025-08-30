// src/components/RecipeCard.jsx
import { Link } from "react-router-dom";
import { useFavorites } from "../contexts/FavoritesContext.jsx";
import "./RecipeCard.css";

export default function RecipeCard({ recipe }) {
  const { isFavorite, toggle } = useFavorites();

  if (!recipe) return null;

  const fav = isFavorite(recipe.id);

  // Support both "/images/..." and just "adobo.jpg" in your JSON
  const imageSrc =
    typeof recipe.image === "string" && recipe.image.startsWith("/")
      ? recipe.image
      : `/images/${recipe.image || ""}`;

  const handleImgError = (e) => {
    // If local placeholder isn't present, this external fallback ensures no broken image icons
    e.currentTarget.onerror = null;
    e.currentTarget.src = "https://placehold.co/800x500?text=No+Image";
  };

  return (
    <article className="card recipe-card">
      <Link to={`/recipe/${recipe.id}`} className="card-link" aria-label={`Open ${recipe.name}`}>
        <div className="card-media">
          <img
            src={imageSrc}
            alt={recipe.name}
            className="card-img recipe-image"
            onError={handleImgError}
          />
        </div>
      </Link>

      <div className="card-body">
        <div>
          <h3 className="card-title">{recipe.name}</h3>
          <p className="card-desc">{recipe.description}</p>
        </div>

        <div className="card-actions">
          <Link to={`/recipe/${recipe.id}`} className="btn view-btn">
            🍲 View Recipe
          </Link>

          <button
            className={`btn fav-btn ${fav ? "remove" : "add"}`}
            onClick={() => toggle(recipe.id)}
            aria-pressed={fav}
            title={fav ? "Remove from favorites" : "Add to favorites"}
          >
            {fav ? "♥ Remove" : "♡ Favorite"}
          </button>
        </div>
      </div>
    </article>
  );
}
