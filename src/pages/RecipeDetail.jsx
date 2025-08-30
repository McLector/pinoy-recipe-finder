// src/pages/RecipeDetail.jsx
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { useFavorites } from '../contexts/FavoritesContext.jsx'
import "./RecipeDetail.css";


export default function RecipeDetail() {
  const { id } = useParams()
  const recipeId = Number(id)
  const [recipe, setRecipe] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const { isFavorite, add, remove, toggle } = useFavorites()

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        setLoading(true)
        const res = await fetch('/data/recipes.json')
        if (!res.ok) throw new Error('Failed to load recipes.json')
        const data = await res.json()
        const found = data.find((r) => r.id === recipeId)
        if (!found) throw new Error('Recipe not found')
        if (!cancelled) setRecipe(found)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [recipeId])

  if (loading) return <p className="status">Loading…</p>
  if (error) return <p className="status error">Error: {error}</p>

  const handleImgError = (e) => {
    e.currentTarget.src = 'https://placehold.co/800x500?text=No+Image'
  }

  const fav = isFavorite(recipe.id)

  return (
    <section className="detail">
      <img src={recipe.image} alt={recipe.name} className="detail-img" onError={handleImgError} />
      <div className="detail-body">
        <h1>{recipe.name}</h1>
        <p className="detail-desc">{recipe.description}</p>

        <button
          className={`fav-btn ${fav ? 'remove' : 'add'}`}
          onClick={() => toggle(recipe.id)}
        >
          {fav ? 'Remove from Favorites' : 'Add to Favorites'}
        </button>

        <h2>Ingredients</h2>
        <ul className="list">
          {recipe.ingredients.map((it, idx) => <li key={idx}>{it}</li>)}
        </ul>

        <h2>Instructions</h2>
        <ol className="list">
          {recipe.instructions.map((step, idx) => <li key={idx}>{step}</li>)}
        </ol>
      </div>
    </section>
  )
}
