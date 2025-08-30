// src/pages/Favorites.jsx
import { useEffect, useMemo, useState } from 'react'
import { useFavorites } from '../contexts/FavoritesContext.jsx'
import RecipeCard from '../components/RecipeCard.jsx'

export default function Favorites() {
  const { favorites } = useFavorites()
  const [recipes, setRecipes] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        setLoading(true)
        const res = await fetch('/data/recipes.json')
        if (!res.ok) throw new Error('Failed to load recipes.json')
        const data = await res.json()
        if (!cancelled) setRecipes(data)
      } catch (err) {
        if (!cancelled) setError(err.message)
      } finally {
        if (!cancelled) setLoading(false)
      }
    }
    load()
    return () => { cancelled = true }
  }, [])

  const favRecipes = useMemo(
    () => recipes.filter((r) => favorites.includes(r.id)),
    [recipes, favorites]
  )

  if (loading) return <p className="status">Loading…</p>
  if (error) return <p className="status error">Error: {error}</p>

  return (
    <section>
      <h1>Your Favorites</h1>
      {favRecipes.length === 0 ? (
        <p className="status">No favorites yet. Add some from a recipe page!</p>
      ) : (
        <div className="grid">
          {favRecipes.map((r) => <RecipeCard key={r.id} recipe={r} />)}
        </div>
      )}
    </section>
  )
}
